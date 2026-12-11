<script lang="ts" setup>
// embedded: rendered as a section on the Portfolio page (no page heading)
withDefaults(defineProps<{ embedded?: boolean }>(), { embedded: false });
import { onMounted, ref, watch } from "vue";
import { VueDraggable } from "vue-draggable-plus";

interface ListItem {
	id: string;
	text: string;
	priority: "low" | "normal" | "high";
	created: number;
	done: boolean;
}
interface BoardList {
	id: string;
	title: string;
	items: ListItem[];
}

const STORAGE_KEY = "showcase-lists-v1";
const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

const seed = (): BoardList[] => [
	{
		id: uid(),
		title: "To do",
		items: [
			{ id: uid(), text: "Drag me to another list", priority: "high", created: Date.now() - 86400000 * 2, done: false },
			{ id: uid(), text: "Rename a list by clicking its title", priority: "normal", created: Date.now() - 86400000, done: false },
			{ id: uid(), text: "Try the sort buttons", priority: "low", created: Date.now(), done: false },
		],
	},
	{
		id: uid(),
		title: "In progress",
		items: [
			{ id: uid(), text: "Build a drag-and-drop showcase", priority: "high", created: Date.now() - 3600000, done: false },
			{ id: uid(), text: "Persist everything to localStorage", priority: "normal", created: Date.now() - 1800000, done: true },
		],
	},
	{
		id: uid(),
		title: "Done",
		items: [
			{ id: uid(), text: "Ship the portfolio", priority: "normal", created: Date.now() - 86400000 * 7, done: true },
		],
	},
];

const lists = ref<BoardList[]>(seed());
const newListTitle = ref("");
const drafts = ref<Record<string, string>>({});
const editingListId = ref<string | null>(null);
const editingTitle = ref("");
const editingItemId = ref<string | null>(null);
const editingText = ref("");

onMounted(() => {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (raw) {
			const parsed = JSON.parse(raw);
			if (Array.isArray(parsed)) lists.value = parsed;
		}
	} catch {
		// Corrupt storage falls back to the seed board.
	}
});

watch(
	lists,
	(value) => {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
		} catch {
			// Storage full/unavailable: the board still works in-memory.
		}
	},
	{ deep: true },
);

const addList = () => {
	const title = newListTitle.value.trim() || "Untitled list";
	lists.value.push({ id: uid(), title, items: [] });
	newListTitle.value = "";
};
const deleteList = (id: string) => {
	lists.value = lists.value.filter((list) => list.id !== id);
};
const startRename = (list: BoardList) => {
	editingListId.value = list.id;
	editingTitle.value = list.title;
};
const commitRename = (list: BoardList) => {
	if (editingTitle.value.trim()) list.title = editingTitle.value.trim();
	editingListId.value = null;
};

const addItem = (list: BoardList) => {
	const text = (drafts.value[list.id] || "").trim();
	if (!text) return;
	list.items.push({ id: uid(), text, priority: "normal", created: Date.now(), done: false });
	drafts.value[list.id] = "";
};
const deleteItem = (list: BoardList, id: string) => {
	list.items = list.items.filter((item) => item.id !== id);
};
const startEditItem = (item: ListItem) => {
	editingItemId.value = item.id;
	editingText.value = item.text;
};
const commitEditItem = (item: ListItem) => {
	if (editingText.value.trim()) item.text = editingText.value.trim();
	editingItemId.value = null;
};
const cyclePriority = (item: ListItem) => {
	item.priority = item.priority === "low" ? "normal" : item.priority === "normal" ? "high" : "low";
};

const priorityRank = { high: 0, normal: 1, low: 2 } as const;
const sortItems = (list: BoardList, by: "name" | "date" | "priority") => {
	const sorted = [...list.items];
	if (by === "name") sorted.sort((a, b) => a.text.localeCompare(b.text));
	if (by === "date") sorted.sort((a, b) => a.created - b.created);
	if (by === "priority") sorted.sort((a, b) => priorityRank[a.priority] - priorityRank[b.priority]);
	list.items = sorted;
};
const resetBoard = () => {
	lists.value = seed();
};
</script>

<template>
	<div class="showcaseContainer">
		<div class="pageTitle">
			<h1 v-if="!embedded">Dynamic Lists</h1>
			<p class="showcaseIntro">
				A drag-and-drop board built with vue-draggable-plus. Create, rename, and delete lists;
				add, edit, and prioritize items; drag items within and between lists, or drag whole
				lists to reorder them. Everything persists to your browser's localStorage — refresh
				and it's still here.
			</p>
			<div class="boardControls">
				<input
					v-model="newListTitle"
					class="textInput"
					type="text"
					placeholder="New list title…"
					@keyup.enter="addList"
				/>
				<button class="actionButton" @click="addList">Add list</button>
				<button class="ghostButton" @click="resetBoard">Reset demo</button>
			</div>
		</div>

		<div v-if="lists.length === 0" class="emptyBoard">
			<p>No lists yet. Add your first one above — it takes two seconds.</p>
		</div>

		<VueDraggable
			v-else
			v-model="lists"
			class="board"
			handle=".listDragHandle"
			:animation="200"
			ghost-class="dragGhost"
		>
			<section v-for="list in lists" :key="list.id" class="boardList">
				<header class="listHeader">
					<span class="listDragHandle" title="Drag to reorder list">⠿</span>
					<input
						v-if="editingListId === list.id"
						v-model="editingTitle"
						class="textInput titleInput"
						type="text"
						@keyup.enter="commitRename(list)"
						@blur="commitRename(list)"
					/>
					<h2 v-else class="listTitle" title="Click to rename" @click="startRename(list)">
						{{ list.title }}
					</h2>
					<span class="itemCount">{{ list.items.length }}</span>
					<button class="iconButton" title="Delete list" @click="deleteList(list.id)">✕</button>
				</header>

				<div class="sortBar">
					<span>Sort:</span>
					<button class="sortButton" @click="sortItems(list, 'name')">Name</button>
					<button class="sortButton" @click="sortItems(list, 'date')">Date</button>
					<button class="sortButton" @click="sortItems(list, 'priority')">Priority</button>
				</div>

				<VueDraggable
					v-model="list.items"
					class="itemStack"
					group="board-items"
					handle=".itemDragHandle"
					:animation="200"
					ghost-class="dragGhost"
				>
					<article v-for="item in list.items" :key="item.id" class="boardItem">
						<span class="itemDragHandle" title="Drag item">⠿</span>
						<input v-model="item.done" type="checkbox" class="doneToggle" />
						<input
							v-if="editingItemId === item.id"
							v-model="editingText"
							class="textInput itemInput"
							type="text"
							@keyup.enter="commitEditItem(item)"
							@blur="commitEditItem(item)"
						/>
						<span
							v-else
							class="itemText"
							:class="{ itemDone: item.done }"
							title="Click to edit"
							@click="startEditItem(item)"
						>
							{{ item.text }}
						</span>
						<button
							class="priorityBadge"
							:class="`priority-${item.priority}`"
							title="Click to change priority"
							@click="cyclePriority(item)"
						>
							{{ item.priority }}
						</button>
						<button class="iconButton" title="Delete item" @click="deleteItem(list, item.id)">
							✕
						</button>
					</article>
				</VueDraggable>
				<p v-if="list.items.length === 0" class="emptyList">
					Nothing here — drag an item in, or add one below.
				</p>

				<div class="addItemRow">
					<input
						v-model="drafts[list.id]"
						class="textInput"
						type="text"
						placeholder="Add an item…"
						@keyup.enter="addItem(list)"
					/>
					<button class="actionButton" @click="addItem(list)">Add</button>
				</div>
			</section>
		</VueDraggable>
	</div>
</template>

<style lang="scss" scoped>
.showcaseIntro {
	max-width: 52rem;
	line-height: 1.6;
}
.boardControls {
	display: flex;
	gap: var(--padding);
	flex-wrap: wrap;
	margin-top: var(--padding);
}
.textInput {
	background-color: var(--body-bg-readonly);
	color: var(--body-text);
	border: 1px solid var(--section-accent);
	border-radius: var(--radius);
	padding: calc(var(--padding) / 2) var(--padding);
	flex: 1;
	min-width: 0;
}
.actionButton {
	background-color: var(--secondary);
	color: var(--secondary-text);
	border: 1px solid var(--secondary-accent);
	border-radius: var(--radius);
	padding: calc(var(--padding) / 2) calc(var(--padding) * 1.5);
	cursor: pointer;
	font-weight: bold;
	transition: all var(--duration) var(--function);
}
.ghostButton,
.sortButton {
	background: transparent;
	color: var(--body-text-sub);
	border: 1px solid var(--section-accent);
	border-radius: var(--radius);
	padding: calc(var(--padding) / 2) var(--padding);
	cursor: pointer;
	transition: all var(--duration) var(--function);
}
.board {
	display: flex;
	gap: calc(var(--padding) * 2);
	align-items: flex-start;
	overflow-x: auto;
	padding-bottom: var(--padding);
	margin-top: calc(var(--padding) * 2);
}
.boardList {
	background-color: var(--body-bg-section);
	border: 1px solid var(--section-accent);
	border-radius: var(--radius);
	box-shadow: var(--body-drop-shadow);
	padding: calc(var(--padding) * 1.5);
	width: 300px;
	flex: 0 0 300px;
}
.listHeader {
	display: flex;
	align-items: center;
	gap: calc(var(--padding) / 2);
}
.listDragHandle,
.itemDragHandle {
	cursor: grab;
	color: var(--body-text-sub);
	user-select: none;
}
.listTitle {
	font-size: 1.05rem;
	flex: 1;
	cursor: text;
	overflow-wrap: anywhere;
}
.titleInput {
	flex: 1;
}
.itemCount {
	background-color: var(--pill-bg);
	color: var(--pill-text);
	border-radius: 999px;
	padding: 0 0.55rem;
	font-size: 0.8rem;
}
.iconButton {
	background: transparent;
	border: none;
	color: var(--body-text-sub);
	cursor: pointer;
	padding: 0.15rem 0.35rem;
}
.sortBar {
	display: flex;
	align-items: center;
	gap: calc(var(--padding) / 2);
	margin: var(--padding) 0;
	color: var(--body-text-sub);
	font-size: 0.85rem;
}
.sortButton {
	padding: 0.15rem 0.6rem;
	font-size: 0.85rem;
}
.itemStack {
	display: flex;
	flex-direction: column;
	gap: calc(var(--padding) / 1.5);
	min-height: 8px;
}
.boardItem {
	display: flex;
	align-items: center;
	gap: calc(var(--padding) / 2);
	background-color: var(--body-bg);
	border: 1px solid var(--section-accent);
	border-radius: var(--radius);
	padding: calc(var(--padding) / 1.5) var(--padding);
}
.itemText {
	flex: 1;
	cursor: text;
	overflow-wrap: anywhere;
}
.itemDone {
	text-decoration: line-through;
	opacity: 0.55;
}
.priorityBadge {
	border: none;
	border-radius: 999px;
	padding: 0.1rem 0.55rem;
	font-size: 0.72rem;
	font-weight: bold;
	cursor: pointer;
	text-transform: uppercase;
}
.priority-high {
	background-color: #e2543e;
	color: #fff;
}
.priority-normal {
	background-color: #639fcd;
	color: #fff;
}
.priority-low {
	background-color: #7a8a99;
	color: #fff;
}
.emptyList,
.emptyBoard {
	color: var(--body-text-sub);
	font-style: italic;
	padding: var(--padding) 0;
}
.addItemRow {
	display: flex;
	gap: calc(var(--padding) / 2);
	margin-top: var(--padding);
}
.dragGhost {
	opacity: 0.4;
}
</style>
