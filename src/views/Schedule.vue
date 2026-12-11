<script lang="ts" setup>
// embedded: rendered as a section on the Portfolio page (no page heading)
withDefaults(defineProps<{ embedded?: boolean }>(), { embedded: false });
import { computed, onMounted, ref } from "vue";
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

type Status = "loading" | "ready" | "not-configured" | "error" | "booked";
const status = ref<Status>("loading");
const busy = ref<{ start: string; end: string }[]>([]);
const selectedDay = ref<string>("");
const selectedSlot = ref<string>("");
const form = ref({ name: "", email: "", reason: "" });
const formError = ref("");
const submitting = ref(false);

const days = computed(() => {
	const result: { key: string; label: string }[] = [];
	const now = new Date();
	for (let i = 0; i < 7; i++) {
		const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
		result.push({
			key: date.toISOString().slice(0, 10),
			label: date.toLocaleDateString("en-CA", {
				weekday: "short",
				month: "short",
				day: "numeric",
				timeZone: TIME_ZONE,
			}),
		});
	}
	return result;
});

const slotsFor = (dayKey: string): { start: string; label: string; available: boolean }[] => {
	const slots = [];
	for (let hour = DAY_START_HOUR; hour < DAY_END_HOUR; hour++) {
		const start = new Date(`${dayKey}T${String(hour).padStart(2, "0")}:00:00`);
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

const loadAvailability = async () => {
	status.value = "loading";
	try {
		const from = new Date();
		const to = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
		const response = await axios.get(`${backendURL}/api/schedule/availability`, {
			params: { from: from.toISOString(), to: to.toISOString() },
			timeout: 15000,
		});
		busy.value = response.data?.busy || [];
		selectedDay.value = days.value[0]?.key || "";
		status.value = "ready";
	} catch (error: any) {
		status.value = error?.response?.status === 503 ? "not-configured" : "error";
	}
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
		status.value = "booked";
	} catch (error: any) {
		formError.value =
			error?.response?.data?.message ||
			"Booking failed — that slot may have just been taken. Refresh and try another.";
		if (error?.response?.status === 409) await loadAvailability();
	} finally {
		submitting.value = false;
	}
};

onMounted(loadAvailability);
</script>

<template>
	<div class="showcaseContainer">
		<div class="pageTitle">
			<h1 v-if="!embedded">Schedule</h1>
			<p class="showcaseIntro">
				Book a one-hour call with me. Availability comes live from my Google Calendar through
				my Express API — busy blocks only, never event details. Times shown in
				America/Toronto.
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

			<div v-else-if="status === 'booked'" class="stateCard">
				<h2>You're booked</h2>
				<p>
					The calendar invite is on its way to {{ form.email }}. Looking forward to it,
					{{ form.name }}.
				</p>
			</div>

			<template v-else>
				<div class="dayPicker" role="tablist" aria-label="Choose a day">
					<button
						v-for="day in days"
						:key="day.key"
						class="dayButton"
						:class="{ daySelected: selectedDay === day.key }"
						@click="
							selectedDay = day.key;
							selectedSlot = '';
						"
					>
						{{ day.label }}
					</button>
				</div>

				<div class="slotGrid">
					<button
						v-for="slot in slotsFor(selectedDay)"
						:key="slot.start"
						class="slotButton"
						:class="{ slotSelected: selectedSlot === slot.start }"
						:disabled="!slot.available"
						@click="selectedSlot = slot.start"
					>
						{{ slot.label }}
					</button>
				</div>
				<p v-if="slotsFor(selectedDay).every((slot) => !slot.available)" class="noSlots">
					No open slots this day — try another.
				</p>

				<form class="bookForm" @submit.prevent="book">
					<label>
						Your name
						<input v-model="form.name" class="textInput" type="text" autocomplete="name" />
					</label>
					<label>
						Email (invite goes here)
						<input v-model="form.email" class="textInput" type="email" autocomplete="email" />
					</label>
					<label>
						What's it about?
						<textarea v-model="form.reason" class="textInput" rows="3" />
					</label>
					<p v-if="formError" class="formError">{{ formError }}</p>
					<button class="actionButton" type="submit" :disabled="submitting">
						{{ submitting ? "Booking…" : "Book this slot" }}
					</button>
				</form>
			</template>
		</div>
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
.dayPicker {
	display: flex;
	gap: calc(var(--padding) / 2);
	flex-wrap: wrap;
	margin-bottom: calc(var(--padding) * 2);
}
.dayButton,
.slotButton {
	background-color: var(--body-bg-section);
	color: var(--body-text);
	border: 1px solid var(--section-accent);
	border-radius: var(--radius);
	padding: calc(var(--padding) / 2) var(--padding);
	cursor: pointer;
	transition: all var(--duration) var(--function);
}
.daySelected,
.slotSelected {
	background-color: var(--secondary);
	color: var(--secondary-text);
	border-color: var(--secondary-accent);
	font-weight: bold;
}
.slotGrid {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
	gap: calc(var(--padding) / 2);
	max-width: 42rem;
}
.slotButton:disabled {
	opacity: 0.35;
	cursor: not-allowed;
	text-decoration: line-through;
}
.noSlots {
	color: var(--body-text-sub);
	font-style: italic;
	margin-top: var(--padding);
}
.bookForm {
	display: flex;
	flex-direction: column;
	gap: var(--padding);
	max-width: 42rem;
	margin-top: calc(var(--padding) * 2);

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
.formError {
	color: #e2543e;
	font-weight: bold;
}
</style>
