<script lang="ts" setup>
// embedded: rendered as a section on the Portfolio page (no page heading)
withDefaults(defineProps<{ embedded?: boolean }>(), { embedded: false });
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from "vue";
import axios from "axios";

// Same backend-URL construction as src/classes/API.ts, but raw axios so we
// can see the HTTP status (503 = scheduling not configured yet).
let backendURL = "";
if (process.env.VUE_APP_BACKEND_PROTOCOL) backendURL = process.env.VUE_APP_BACKEND_PROTOCOL + "://";
if (process.env.VUE_APP_BACKEND_HOST) backendURL += process.env.VUE_APP_BACKEND_HOST;
if (process.env.VUE_APP_BACKEND_PORT) backendURL += ":" + process.env.VUE_APP_BACKEND_PORT;

const TIME_ZONE = "America/Toronto";
const DAY_START_HOUR = 9;
const DAY_END_HOUR = 17; // last slot starts 16:00, one-hour meetings
const WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

type Status = "loading" | "ready" | "not-configured" | "error" | "booked";
const status = ref<Status>("loading");
const busy = ref<{ start: string; end: string }[]>([]);
const selectedDay = ref<string>("");
const selectedSlot = ref<string>("");
const modalOpen = ref(false);
const form = ref({ name: "", email: "", reason: "" });
const formError = ref("");
const submitting = ref(false);
const nameInput = ref<HTMLInputElement | null>(null);

// --- America/Toronto date helpers (visitor may be in any timezone) ---
const torontoKey = (date: Date): string => {
	const parts = new Intl.DateTimeFormat("en-CA", {
		timeZone: TIME_ZONE,
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
	}).formatToParts(date);
	const get = (type: string) => parts.find((part) => part.type === type)?.value || "";
	return `${get("year")}-${get("month")}-${get("day")}`;
};

const addDaysToKey = (key: string, days: number): string => {
	const [year, month, day] = key.split("-").map(Number);
	return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10);
};

const weekdayOfKey = (key: string): number => {
	const [year, month, day] = key.split("-").map(Number);
	return new Date(Date.UTC(year, month - 1, day)).getUTCDay();
};

// Convert a Toronto wall-clock time (date key + hour) to the real instant.
const torontoTimeToDate = (key: string, hour: number): Date => {
	const [year, month, day] = key.split("-").map(Number);
	let guess = Date.UTC(year, month - 1, day, hour);
	for (let i = 0; i < 2; i++) {
		const parts = new Intl.DateTimeFormat("en-CA", {
			timeZone: TIME_ZONE,
			year: "numeric",
			month: "2-digit",
			day: "2-digit",
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit",
			hourCycle: "h23",
		}).formatToParts(new Date(guess));
		const get = (type: string) => Number(parts.find((part) => part.type === type)?.value || 0);
		const asUtc = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"), get("second"));
		guess += Date.UTC(year, month - 1, day, hour) - asUtc;
	}
	return new Date(guess);
};

const todayKey = computed(() => torontoKey(new Date()));
// Sunday of the current Toronto week; calendar shows this week + next (14 days,
// which is also the API's maximum availability range).
const calendarStartKey = computed(() => addDaysToKey(todayKey.value, -weekdayOfKey(todayKey.value)));

const slotsFor = (dayKey: string): { start: string; label: string; available: boolean }[] => {
	const slots = [];
	for (let hour = DAY_START_HOUR; hour < DAY_END_HOUR; hour++) {
		const start = torontoTimeToDate(dayKey, hour);
		const end = new Date(start.getTime() + 60 * 60 * 1000);
		const overlaps = busy.value.some(
			(block) => new Date(block.start) < end && new Date(block.end) > start,
		);
		slots.push({
			start: start.toISOString(),
			label: start.toLocaleTimeString("en-CA", {
				hour: "numeric",
				minute: "2-digit",
				timeZone: TIME_ZONE,
			}),
			available: !overlaps && start.getTime() > Date.now(),
		});
	}
	return slots;
};

interface CalendarDay {
	key: string;
	dayNumber: number;
	monthLabel: string;
	isToday: boolean;
	isPast: boolean;
	openCount: number;
	fullLabel: string;
}

const calendarWeeks = computed<{ label: string; rangeLabel: string; days: CalendarDay[] }[]>(() => {
	const weeks = [];
	for (let week = 0; week < 2; week++) {
		const days: CalendarDay[] = [];
		for (let offset = 0; offset < 7; offset++) {
			const key = addDaysToKey(calendarStartKey.value, week * 7 + offset);
			const noon = torontoTimeToDate(key, 12);
			days.push({
				key,
				dayNumber: Number(key.slice(8, 10)),
				monthLabel: noon.toLocaleDateString("en-CA", { month: "short", timeZone: TIME_ZONE }),
				isToday: key === todayKey.value,
				isPast: key < todayKey.value,
				openCount: slotsFor(key).filter((slot) => slot.available).length,
				fullLabel: noon.toLocaleDateString("en-CA", {
					weekday: "long",
					month: "long",
					day: "numeric",
					timeZone: TIME_ZONE,
				}),
			});
		}
		weeks.push({
			label: week === 0 ? "This week" : "Next week",
			rangeLabel: `${days[0].monthLabel} ${days[0].dayNumber} – ${days[6].monthLabel} ${days[6].dayNumber}`,
			days,
		});
	}
	return weeks;
});

const selectedDayLabel = computed(() => {
	if (!selectedDay.value) return "";
	return torontoTimeToDate(selectedDay.value, 12).toLocaleDateString("en-CA", {
		weekday: "long",
		month: "long",
		day: "numeric",
		timeZone: TIME_ZONE,
	});
});

const selectedSlotLabel = computed(() => {
	if (!selectedSlot.value) return "";
	const start = new Date(selectedSlot.value);
	const end = new Date(start.getTime() + 60 * 60 * 1000);
	const time = (date: Date) =>
		date.toLocaleTimeString("en-CA", { hour: "numeric", minute: "2-digit", timeZone: TIME_ZONE });
	return `${selectedDayLabel.value}, ${time(start)} – ${time(end)} (${TIME_ZONE})`;
});

const loadAvailability = async () => {
	status.value = "loading";
	try {
		const from = torontoTimeToDate(calendarStartKey.value, 0);
		const to = torontoTimeToDate(addDaysToKey(calendarStartKey.value, 14), 0);
		const response = await axios.get(`${backendURL}/api/schedule/availability`, {
			params: { from: from.toISOString(), to: to.toISOString() },
			timeout: 15000,
		});
		busy.value = response.data?.busy || [];
		// Default to today if it still has open slots, else the next open day.
		const firstOpen = calendarWeeks.value
			.flatMap((week) => week.days)
			.find((day) => !day.isPast && day.openCount > 0);
		selectedDay.value = firstOpen?.key || todayKey.value;
		status.value = "ready";
	} catch (error: any) {
		status.value = error?.response?.status === 503 ? "not-configured" : "error";
	}
};

const pickDay = (day: CalendarDay) => {
	if (day.isPast || day.openCount === 0) return;
	selectedDay.value = day.key;
	selectedSlot.value = "";
};

const pickSlot = async (slotStart: string) => {
	selectedSlot.value = slotStart;
	formError.value = "";
	modalOpen.value = true;
	await nextTick();
	nameInput.value?.focus();
};

const closeModal = () => {
	if (submitting.value) return;
	modalOpen.value = false;
};

const onKeydown = (event: KeyboardEvent) => {
	if (event.key === "Escape" && modalOpen.value) closeModal();
};

const book = async () => {
	formError.value = "";
	if (!selectedSlot.value) formError.value = "Pick a time slot first.";
	else if (!form.value.name.trim()) formError.value = "Your name is required.";
	else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email))
		formError.value = "A valid email is required — the invite goes there.";
	if (formError.value) return;
	submitting.value = true;
	try {
		await axios.post(
			`${backendURL}/api/schedule/book`,
			{
				start: selectedSlot.value,
				name: form.value.name.trim(),
				email: form.value.email.trim(),
				reason: form.value.reason.trim(),
			},
			{ timeout: 20000 },
		);
		status.value = "booked"; // modal switches to the confirmation view
	} catch (error: any) {
		formError.value =
			error?.response?.data?.message ||
			"Booking failed — that slot may have just been taken. Refresh and try another.";
		if (error?.response?.status === 409) {
			modalOpen.value = false;
			selectedSlot.value = "";
			await loadAvailability();
		}
	} finally {
		submitting.value = false;
	}
};

onMounted(() => {
	loadAvailability();
	window.addEventListener("keydown", onKeydown);
});
onBeforeUnmount(() => window.removeEventListener("keydown", onKeydown));
</script>

<template>
	<div class="showcaseContainer">
		<div class="pageTitle">
			<h1 v-if="!embedded">Schedule</h1>
			<p class="showcaseIntro">
				Book a one-hour call with me. Pick a day, then a time — availability comes live from
				my Google Calendar through my Express API, busy blocks only, never event details.
				Times shown in America/Toronto.
			</p>
		</div>

		<div class="pageContent">
			<div v-if="status === 'loading'" class="stateCard">
				<p>Checking my calendar…</p>
			</div>

			<div v-else-if="status === 'not-configured'" class="stateCard">
				<h2>Scheduling isn't switched on yet</h2>
				<p>
					The booking page is built and wired to the API, but the Google Calendar credentials
					haven't been configured on the server yet, so there's no live availability to show.
					In the meantime, email me at
					<a href="mailto:coded.cortex@gmail.com">coded.cortex@gmail.com</a> and we'll find a
					time the old-fashioned way.
				</p>
			</div>

			<div v-else-if="status === 'error'" class="stateCard">
				<h2>Couldn't reach the scheduling API</h2>
				<p>
					The calendar service didn't answer. Try again in a moment, or email me at
					<a href="mailto:coded.cortex@gmail.com">coded.cortex@gmail.com</a>.
				</p>
				<button class="actionButton" @click="loadAvailability">Retry</button>
			</div>

			<div v-else-if="status === 'booked' && !modalOpen" class="stateCard">
				<h2>You're booked</h2>
				<p>
					{{ selectedSlotLabel }}. The calendar invite is on its way to {{ form.email }}.
					Looking forward to it, {{ form.name }}.
				</p>
			</div>

			<template v-else-if="status === 'ready' || status === 'booked'">
				<div class="calendarCard">
					<div class="calendarHead">
						<span class="calendarTitle">Availability</span>
						<span class="legend">
							<span class="legendDot legendOpen"></span> open
							<span class="legendDot legendFull"></span> full / past
						</span>
					</div>
					<div class="weekdayRow" aria-hidden="true">
						<span v-for="label in WEEKDAY_LABELS" :key="label">{{ label }}</span>
					</div>
					<div v-for="week in calendarWeeks" :key="week.label" class="weekBlock">
						<div class="weekLabel">
							<strong>{{ week.label }}</strong>
							<span>{{ week.rangeLabel }}</span>
						</div>
						<div class="weekGrid" role="group" :aria-label="`${week.label}, ${week.rangeLabel}`">
							<button
								v-for="day in week.days"
								:key="day.key"
								type="button"
								class="dayCell"
								:class="{
									daySelected: selectedDay === day.key,
									dayToday: day.isToday,
									dayUnavailable: day.isPast || day.openCount === 0,
								}"
								:disabled="day.isPast || day.openCount === 0"
								:aria-pressed="selectedDay === day.key"
								:aria-label="`${day.fullLabel}${day.isToday ? ' (today)' : ''}: ${
									day.isPast ? 'past' : day.openCount ? day.openCount + ' open slots' : 'fully booked'
								}`"
								@click="pickDay(day)"
							>
								<span class="dayMonth">{{ day.monthLabel }}</span>
								<span class="dayNumber">{{ day.dayNumber }}</span>
								<span class="dayMeta">
									<template v-if="day.isPast">—</template>
									<template v-else-if="day.openCount === 0">full</template>
									<template v-else>
										<span class="openDot"></span>{{ day.openCount }} open
									</template>
								</span>
							</button>
						</div>
					</div>
				</div>

				<div class="slotPanel">
					<h2 class="slotHeading">{{ selectedDayLabel }}</h2>
					<div class="slotGrid">
						<button
							v-for="slot in slotsFor(selectedDay)"
							:key="slot.start"
							type="button"
							class="slotButton"
							:class="{ slotSelected: selectedSlot === slot.start }"
							:disabled="!slot.available"
							@click="pickSlot(slot.start)"
						>
							{{ slot.label }}
						</button>
					</div>
					<p v-if="slotsFor(selectedDay).every((slot) => !slot.available)" class="noSlots">
						No open slots this day — try another.
					</p>
					<p v-else class="slotHint">Pick a time and the booking form pops up.</p>
				</div>
			</template>
		</div>

		<Teleport to=".webApp">
			<div v-if="modalOpen" class="modalBackdrop" @click.self="closeModal">
				<div class="modalCard" role="dialog" aria-modal="true" aria-labelledby="bookTitle">
					<button type="button" class="modalClose" aria-label="Close" @click="closeModal">
						&times;
					</button>
					<template v-if="status === 'booked'">
						<h2 id="bookTitle">You're booked</h2>
						<p class="modalSlot">{{ selectedSlotLabel }}</p>
						<p>
							The calendar invite is on its way to {{ form.email }}. Looking forward to it,
							{{ form.name }}.
						</p>
						<button type="button" class="actionButton" @click="closeModal">Done</button>
					</template>
					<template v-else>
						<h2 id="bookTitle">Book this call</h2>
						<p class="modalSlot">{{ selectedSlotLabel }}</p>
						<form class="bookForm" @submit.prevent="book">
							<label>
								Your name
								<input
									ref="nameInput"
									v-model="form.name"
									class="textInput"
									type="text"
									autocomplete="name"
								/>
							</label>
							<label>
								Email (invite goes here)
								<input
									v-model="form.email"
									class="textInput"
									type="email"
									autocomplete="email"
								/>
							</label>
							<label>
								What's it about?
								<textarea v-model="form.reason" class="textInput" rows="3" />
							</label>
							<p v-if="formError" class="formError">{{ formError }}</p>
							<div class="modalActions">
								<button type="button" class="cancelButton" @click="closeModal">Cancel</button>
								<button class="actionButton" type="submit" :disabled="submitting">
									{{ submitting ? "Booking…" : "Book this slot" }}
								</button>
							</div>
						</form>
					</template>
				</div>
			</div>
		</Teleport>
	</div>
</template>

<style lang="scss" scoped>
.showcaseIntro {
	max-width: 52rem;
	line-height: 1.6;
}
.stateCard {
	background-color: var(--body-bg-section);
	border: 1px solid var(--section-accent);
	border-radius: var(--radius);
	box-shadow: var(--body-drop-shadow);
	padding: calc(var(--padding) * 2);
	max-width: 42rem;
	line-height: 1.6;

	h2 {
		margin-bottom: var(--padding);
	}
}
.calendarCard {
	background-color: var(--body-bg-section);
	border: 1px solid var(--section-accent);
	border-radius: var(--radius);
	box-shadow: var(--body-drop-shadow);
	padding: calc(var(--padding) * 2);
	max-width: 52rem;
}
.calendarHead {
	display: flex;
	justify-content: space-between;
	align-items: baseline;
	flex-wrap: wrap;
	gap: var(--padding);
	margin-bottom: calc(var(--padding) * 1.5);
}
.calendarTitle {
	font-family: var(--heading-font-family);
	font-size: 1.25rem;
	font-weight: bold;
}
.legend {
	display: inline-flex;
	align-items: center;
	gap: calc(var(--padding) / 2);
	color: var(--body-text-sub);
	font-size: 0.85rem;
}
.legendDot {
	width: 0.6rem;
	height: 0.6rem;
	border-radius: 50%;
	display: inline-block;
}
.legendOpen {
	background-color: var(--primary-green);
}
.legendFull {
	background-color: var(--body-bg-disabled);
}
.weekdayRow,
.weekGrid {
	display: grid;
	grid-template-columns: repeat(7, 1fr);
	gap: calc(var(--padding) / 2);
}
.weekdayRow {
	color: var(--body-text-sub);
	font-size: 0.8rem;
	font-weight: bold;
	text-align: center;
	text-transform: uppercase;
	letter-spacing: 0.05em;
	margin-bottom: calc(var(--padding) / 2);
}
.weekBlock + .weekBlock {
	margin-top: calc(var(--padding) * 1.5);
}
.weekLabel {
	display: flex;
	gap: var(--padding);
	align-items: baseline;
	margin-bottom: calc(var(--padding) / 2);

	span {
		color: var(--body-text-sub);
		font-size: 0.9rem;
	}
}
.dayCell {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 0.15rem;
	background-color: var(--body-bg);
	color: var(--body-text);
	border: 1px solid var(--section-accent);
	border-radius: var(--radius);
	padding: var(--padding) calc(var(--padding) / 2);
	cursor: pointer;
	transition: all var(--duration) var(--function);

	&:hover:not(:disabled) {
		border-color: var(--primary);
		transform: translateY(-2px);
	}
}
.dayMonth {
	color: var(--body-text-sub);
	font-size: 0.7rem;
	font-weight: bold;
	text-transform: uppercase;
	letter-spacing: 0.08em;
}
.dayNumber {
	font-family: var(--heading-font-family);
	font-size: 1.5rem;
	font-weight: bold;
	line-height: 1.1;
}
.dayMeta {
	display: inline-flex;
	align-items: center;
	gap: 0.3rem;
	color: var(--body-text-sub);
	font-size: 0.75rem;
	white-space: nowrap;
}
.openDot {
	width: 0.5rem;
	height: 0.5rem;
	border-radius: 50%;
	background-color: var(--primary-green);
	display: inline-block;
}
.dayToday {
	border-color: var(--primary);
	box-shadow: inset 0 0 0 1px var(--primary);
}
.daySelected {
	background-color: var(--secondary);
	color: var(--secondary-text);
	border-color: var(--secondary-accent);

	.dayMonth,
	.dayMeta {
		color: var(--secondary-text);
	}
}
.dayUnavailable {
	opacity: 0.4;
	cursor: not-allowed;
}
.slotPanel {
	max-width: 52rem;
	margin-top: calc(var(--padding) * 2);
}
.slotHeading {
	margin-bottom: var(--padding);
}
.slotGrid {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
	gap: calc(var(--padding) / 2);
	max-width: 42rem;
}
.slotButton {
	background-color: var(--body-bg-section);
	color: var(--body-text);
	border: 1px solid var(--section-accent);
	border-radius: var(--radius);
	padding: calc(var(--padding) / 2) var(--padding);
	cursor: pointer;
	transition: all var(--duration) var(--function);

	&:hover:not(:disabled) {
		border-color: var(--primary);
		transform: translateY(-2px);
	}
}
.slotSelected {
	background-color: var(--secondary);
	color: var(--secondary-text);
	border-color: var(--secondary-accent);
	font-weight: bold;
}
.slotButton:disabled {
	opacity: 0.35;
	cursor: not-allowed;
	text-decoration: line-through;
}
.noSlots,
.slotHint {
	color: var(--body-text-sub);
	font-style: italic;
	margin-top: var(--padding);
}
.modalBackdrop {
	position: fixed;
	inset: 0;
	z-index: 1000;
	display: flex;
	align-items: center;
	justify-content: center;
	padding: var(--padding);
	background-color: rgba(0, 0, 0, 0.55);
	backdrop-filter: blur(3px);
}
.modalCard {
	position: relative;
	width: 100%;
	max-width: 28rem;
	max-height: calc(100vh - calc(var(--padding) * 4));
	overflow-y: auto;
	background-color: var(--body-bg-section);
	color: var(--body-text);
	border: 1px solid var(--section-accent);
	border-radius: var(--radius);
	box-shadow: var(--dialog-drop-shadow);
	padding: calc(var(--padding) * 2.5);
	line-height: 1.6;
	animation: modalIn var(--duration) var(--function);

	h2 {
		margin-bottom: calc(var(--padding) / 2);
	}
}
@keyframes modalIn {
	from {
		opacity: 0;
		transform: translateY(12px) scale(0.98);
	}
	to {
		opacity: 1;
		transform: none;
	}
}
.modalClose {
	position: absolute;
	top: calc(var(--padding) / 2);
	right: var(--padding);
	background: none;
	border: none;
	color: var(--body-text-sub);
	font-size: 1.75rem;
	line-height: 1;
	cursor: pointer;

	&:hover {
		color: var(--body-text);
	}
}
.modalSlot {
	color: var(--body-text-sub);
	font-weight: bold;
	margin-bottom: calc(var(--padding) * 1.5);
}
.bookForm {
	display: flex;
	flex-direction: column;
	gap: var(--padding);

	label {
		display: flex;
		flex-direction: column;
		gap: calc(var(--padding) / 2);
		font-weight: bold;
	}
}
.textInput {
	background-color: var(--body-bg-readonly);
	color: var(--body-text);
	border: 1px solid var(--section-accent);
	border-radius: var(--radius);
	padding: calc(var(--padding) / 2) var(--padding);
	font-weight: normal;
}
textarea.textInput {
	height: auto;
	min-height: 5rem;
	resize: vertical;
}
.modalActions {
	display: flex;
	justify-content: flex-end;
	gap: var(--padding);
	margin-top: calc(var(--padding) / 2);
}
.actionButton {
	background-color: var(--secondary);
	color: var(--secondary-text);
	border: 1px solid var(--secondary-accent);
	border-radius: var(--radius);
	padding: calc(var(--padding) / 2) calc(var(--padding) * 1.5);
	cursor: pointer;
	font-weight: bold;
	align-self: flex-start;
	transition: all var(--duration) var(--function);
}
.cancelButton {
	background-color: var(--body-bg-section);
	color: var(--body-text);
	border: 1px solid var(--section-accent);
	border-radius: var(--radius);
	padding: calc(var(--padding) / 2) calc(var(--padding) * 1.5);
	cursor: pointer;
	transition: all var(--duration) var(--function);
}
.formError {
	color: #e2543e;
	font-weight: bold;
}
@media (max-width: 640px) {
	.calendarCard {
		padding: var(--padding);
	}
	.dayCell {
		padding: calc(var(--padding) / 2) 0.15rem;
	}
	.dayNumber {
		font-size: 1.15rem;
	}
	.dayMeta {
		font-size: 0.62rem;
	}
	.weekdayRow {
		font-size: 0.65rem;
	}
}
</style>
