<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from "vue";
import { api, chatSocket, sendChat, setToken, token, type AvatarProfile, type ChatMessage, type GlobalRule, type Personality, type User, type Voice } from "@/classes/AiClient";
import Avatar from "@/components/ChatAvatar.vue";

const user = ref<User | null>(null);
const email = ref("");
const password = ref("");
const mode = ref<"login" | "register" | "forgot" | "reset">("login");
const resetToken = ref("");
const confirmPassword = ref("");
const notice = ref("");
const tab = ref<"chat" | "rules" | "settings">("chat");
const messages = ref<ChatMessage[]>([]);
const draft = ref("");
const status = ref("");
const error = ref("");
const busy = ref(false);
const settings = ref<Record<string, string>>({});
const avatar = ref<AvatarProfile | null>(null);
const voices = ref<Voice[]>([]);
const personality = ref<Personality>({});
const seriousPlayful = ref(50);
const rules = ref<GlobalRule[]>([]);
const editingRuleId = ref<number | null>(null);
const ruleDraft = ref({ rule: "", summary: "", strict: true });
const addingRule = ref(false);
const newRule = ref({ rule: "", summary: "", strict: true });
// tbl_role: 1 Administrator, 2 Trainer, 3 User. Rules are trainer
// territory; admin passes too or Matt (role 1) could not manage them.
const isTrainer = computed(() => user.value?.role === 1 || user.value?.role === 2);

const themeSwatches: { name: string; value: string | null }[] = [
  { name: "Purple", value: "#5B5BD6" },
  { name: "Blue", value: "#4789E8" },
  { name: "Green", value: "#34C759" },
  { name: "Orange", value: "#FF9500" },
  { name: "Red", value: "#FF3B30" },
  { name: "Pink", value: "#FF2D55" },
  { name: "Teal", value: "#00C7BE" },
  { name: "Grey", value: "#8E8E93" },
  { name: "Default", value: null },
];
const threadEl = ref<HTMLElement | null>(null);
watch(messages, async () => {
  await nextTick();
  if (threadEl.value) threadEl.value.scrollTop = threadEl.value.scrollHeight;
}, { deep: true });
const speaking = ref(false);
const voiceBlocked = ref(false);
const audioPlayer = ref<HTMLAudioElement | null>(null);
let ws: WebSocket | null = null;
let nextId = -1;

async function loadRules() {
  if (!isTrainer.value) return;
  rules.value = (await api.rules()).rules;
}

async function openRules() {
  tab.value = "rules";
  error.value = "";
  try { await loadRules(); }
  catch (e) { error.value = e instanceof Error ? e.message : "Could not load rules."; }
}

function startEditRule(rule: GlobalRule) {
  editingRuleId.value = rule.id;
  ruleDraft.value = { rule: rule.rule, summary: rule.summary ?? "", strict: rule.strict };
}

async function saveRule() {
  if (editingRuleId.value === null) return;
  error.value = "";
  try {
    const result = await api.updateRule(editingRuleId.value, {
      rule: ruleDraft.value.rule,
      summary: ruleDraft.value.summary.trim() || null,
      strict: ruleDraft.value.strict,
    });
    rules.value = rules.value.map((r) => (r.id === result.rule.id ? result.rule : r));
    editingRuleId.value = null;
    status.value = "Rule saved.";
  } catch (e) {
    error.value = e instanceof Error ? e.message : "Could not save rule.";
  }
}

async function deleteRule(rule: GlobalRule) {
  if (!confirm(`Delete this rule?\n\n${rule.rule}`)) return;
  error.value = "";
  try {
    await api.deleteRule(rule.id);
    rules.value = rules.value.filter((r) => r.id !== rule.id);
    if (editingRuleId.value === rule.id) editingRuleId.value = null;
    status.value = "Rule deleted.";
  } catch (e) {
    error.value = e instanceof Error ? e.message : "Could not delete rule.";
  }
}

async function addRule() {
  error.value = "";
  try {
    const result = await api.addRule({
      rule: newRule.value.rule,
      summary: newRule.value.summary.trim() || null,
      strict: newRule.value.strict,
    });
    rules.value = [...rules.value, result.rule];
    newRule.value = { rule: "", summary: "", strict: true };
    addingRule.value = false;
    status.value = "Rule added.";
  } catch (e) {
    error.value = e instanceof Error ? e.message : "Could not add rule.";
  }
}

async function loadAll() {
  // Saved users from before role was kept client-side have no role;
  // ask the hub so the Rules button shows for trainers/admins.
  if (user.value && user.value.role === undefined) {
    const check = await api.testToken().catch(() => null);
    if (check?.valid && check.role !== undefined) {
      user.value = { ...user.value, role: check.role };
      localStorage.setItem("llm-web-user", JSON.stringify(user.value));
    }
  }
  const [chats, settingData, avatarData, voiceData, personalityData] = await Promise.all([
    api.chats(), api.settings(), api.avatar(), api.voices(), api.personality(),
  ]);
  avatar.value = avatarData.avatar;
  voices.value = voiceData.voices;
  // Stored value is the TTS option; older records may hold the
  // display label — normalize so the dropdown shows the saved voice.
  const savedVoice = voices.value.find(
    (v) => v.option === avatar.value?.avatarVoice || v.label === avatar.value?.avatarVoice || v.name === avatar.value?.avatarVoice,
  );
  if (avatar.value && savedVoice) avatar.value = { ...avatar.value, avatarVoice: savedVoice.option };
  personality.value = personalityData.personality;
  seriousPlayful.value = personalityData.personality["serious>playful"] ?? 50;
  messages.value = chats.chats;
  settings.value = settingData.settings;
  await loadRules().catch(() => { rules.value = []; });
}

async function submitAuth() {
  error.value = "";
  busy.value = true;
  try {
    const result = mode.value === "login"
      ? await api.login(email.value, password.value)
      : await api.register(email.value, password.value);
    setToken(result.token);
    user.value = result.user;
    localStorage.setItem("llm-web-user", JSON.stringify(result.user));
    await loadAll();
  } catch (e) {
    error.value = e instanceof Error ? e.message : "Login failed.";
  } finally {
    busy.value = false;
  }
}

function logout() {
  setToken(null);
  localStorage.removeItem("llm-web-user");
  user.value = null;
  messages.value = [];
  ws?.close();
  ws = null;
}

// Unlock the audio element inside the Send gesture: generation takes
// seconds, and by the time TTS arrives the transient activation is
// gone, so play() gets rejected (or routed through a suspended
// AudioContext in Avatar and silently swallowed). Priming the element
// with a silent clip during the gesture lets the later src swap play.
const SILENT_WAV = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
function primeAudio() {
  const el = audioPlayer.value;
  if (!el) return;
  el.src = SILENT_WAV;
  el.play().then(() => el.pause()).catch(() => {});
}

async function replayVoice() {
  const el = audioPlayer.value;
  if (!el) return;
  voiceBlocked.value = false;
  speaking.value = true;
  el.onended = () => (speaking.value = false);
  await el.play().catch(() => { speaking.value = false; voiceBlocked.value = true; });
}

async function send() {
  const text = draft.value.trim();
  if (!text || busy.value) return;
  primeAudio();
  voiceBlocked.value = false;
  draft.value = "";
  error.value = "";
  busy.value = true;
  messages.value.push({ id: nextId--, role: "user", content: text });
  try {
    let response;
    if (!ws || ws.readyState !== WebSocket.OPEN) {
      try {
        ws = await chatSocket((m) => (status.value = m));
      } catch {
        // Browser blocked the socket (PNA/extension) but REST to the same
        // hub works; use it so chat still goes through. Connect failure
        // only — a mid-turn failure must not resend the message.
        ws = null;
      }
    }
    if (ws) {
      response = await sendChat(ws, text, (m) => (status.value = m));
    } else {
      status.value = "WebSocket blocked, using REST…";
      response = (await api.chat(text)).response;
    }
    messages.value.push({ id: nextId--, role: "assistant", content: response.text, media: response.image });
    if (response.tts && audioPlayer.value) {
      audioPlayer.value.src = `data:${response.tts.mime_type};base64,${response.tts.base_64}`;
      speaking.value = true;
      audioPlayer.value.onended = () => (speaking.value = false);
      await audioPlayer.value.play().catch(() => {
        speaking.value = false;
        voiceBlocked.value = true;
        status.value = "Browser blocked voice autoplay — tap Play voice.";
      });
    } else if (!response.tts) {
      status.value = "Reply came back without voice audio.";
    }
  } catch (e) {
    error.value = e instanceof Error ? e.message : "Chat failed.";
  } finally {
    status.value = "";
    busy.value = false;
  }
}

async function clearChats() {
  await api.clearChats();
  messages.value = [];
}

async function saveAvatarPatch(patch: Partial<AvatarProfile>): Promise<boolean> {
  error.value = "";
  try {
    const result = await api.saveAvatar(patch);
    avatar.value = result.avatar;
    status.value = "Settings saved.";
    return true;
  } catch (e) {
    error.value = e instanceof Error ? e.message : "Could not save settings.";
    return false;
  }
}

function saveAvatarName(event: Event) {
  saveAvatarPatch({ avatarName: (event.target as HTMLInputElement).value });
}

function saveAvatarAppearance(event: Event) {
  saveAvatarPatch({ avatarAppearance: (event.target as HTMLTextAreaElement).value });
}

function saveTheme(theme: string | null) {
  if (avatar.value) avatar.value = { ...avatar.value, theme };
  saveAvatarPatch({ theme });
}

async function saveVoice(event: Event) {
  const value = (event.target as HTMLSelectElement).value;
  const previous = avatar.value?.avatarVoice;
  if (avatar.value) avatar.value = { ...avatar.value, avatarVoice: value };
  if (!(await saveAvatarPatch({ avatarVoice: value })) && avatar.value && previous !== undefined) {
    avatar.value = { ...avatar.value, avatarVoice: previous };
  }
}

// Voice lives on the avatar profile (dropdown above); the legacy
// generic settings rows for it must not render as a text input.
const visibleSettingKeys = computed(() =>
  Object.keys(settings.value).filter((key) => key !== "voice" && key !== "avatarVoice"),
);

async function savePersonality() {
  error.value = "";
  try {
    const result = await api.savePersonality({ "serious>playful": seriousPlayful.value });
    personality.value = result.personality;
    seriousPlayful.value = result.personality["serious>playful"] ?? seriousPlayful.value;
    status.value = "Settings saved.";
  } catch (e) {
    error.value = e instanceof Error ? e.message : "Could not save personality.";
  }
}

function isThemeSelected(value: string | null): boolean {
  const current = avatar.value?.theme ?? null;
  if (value === null || current === null) return value === current;
  return value.toLowerCase() === current.toLowerCase();
}

async function saveSettings() {
  const result = await api.saveSettings(settings.value);
  settings.value = result.settings;
  status.value = "Settings saved.";
}

async function submitForgot() {
  error.value = ""; notice.value = ""; busy.value = true;
  try {
    const result = await api.forgotPassword(email.value);
    notice.value = result.message;
  } catch (e) {
    error.value = e instanceof Error ? e.message : "Request failed.";
  } finally { busy.value = false; }
}

async function submitReset() {
  error.value = ""; notice.value = "";
  if (password.value !== confirmPassword.value) {
    error.value = "Passwords do not match.";
    return;
  }
  busy.value = true;
  try {
    const result = await api.resetPassword(resetToken.value, password.value);
    notice.value = result.message;
    password.value = ""; confirmPassword.value = ""; resetToken.value = "";
    mode.value = "login";
    history.replaceState(null, "", location.pathname);
  } catch (e) {
    error.value = e instanceof Error ? e.message : "Reset failed.";
  } finally { busy.value = false; }
}

onMounted(async () => {
  const tokenParam = new URLSearchParams(location.search).get("reset_token");
  if (tokenParam) {
    resetToken.value = tokenParam;
    mode.value = "reset";
    user.value = null;
    return;
  }
  const saved = localStorage.getItem("llm-web-user");
  if (token() && saved) {
    user.value = JSON.parse(saved);
    try { await loadAll(); } catch { logout(); }
  } else if (token()) {
    // Logged into the portfolio already: shared JWT works for chat.
    const check = await api.testToken().catch(() => null);
    if (check?.valid && check.email) {
      user.value = { id: check.userId ?? 0, email: check.email, role: check.role };
      try { await loadAll(); } catch { logout(); }
    }
  }
});
</script>

<template>
  <main class="chat-page" :style="{ '--db': avatar?.theme || '#5B5BD6' }">
    <header v-if="user">
      <nav>
        <img class="logo" src="/chat-logo.png" alt="" />
        <button :class="{ active: tab === 'chat' }" @click="tab = 'chat'">Chat</button>
        <button v-if="isTrainer" :class="{ active: tab === 'rules' }" @click="openRules">Rules</button>
        <button :class="{ active: tab === 'settings' }" @click="tab = 'settings'">Settings</button>
      </nav>
      <span class="email">{{ user.email }}</span>
      <button @click="logout">Log out</button>
    </header>

    <section v-if="!user" class="card">
      <h2>{{ mode === "login" ? "Log in" : mode === "register" ? "Register" : mode === "forgot" ? "Forgot password" : "Reset password" }}</h2>
      <p v-if="notice" class="status">{{ notice }}</p>
      <form v-if="mode === 'forgot'" @submit.prevent="submitForgot">
        <label>Email <input v-model="email" type="email" name="email" autocomplete="username" required /></label>
        <button :disabled="busy">{{ busy ? "Working…" : "Send reset link" }}</button>
      </form>
      <form v-else-if="mode === 'reset'" @submit.prevent="submitReset">
        <label>New password <input v-model="password" type="password" name="new-password" autocomplete="new-password" required minlength="8" /></label>
        <label>Confirm password <input v-model="confirmPassword" type="password" name="confirm-password" autocomplete="new-password" required minlength="8" /></label>
        <button :disabled="busy">{{ busy ? "Working…" : "Set new password" }}</button>
      </form>
      <form v-else @submit.prevent="submitAuth">
        <label>Email <input v-model="email" type="email" name="email" autocomplete="username" required /></label>
        <label>Password <input v-model="password" type="password" name="password" :autocomplete="mode === 'login' ? 'current-password' : 'new-password'" required minlength="8" /></label>
        <button :disabled="busy">{{ busy ? "Working…" : mode === "login" ? "Log in" : "Register" }}</button>
      </form>
      <button v-if="mode === 'login'" class="link" @click="mode = 'forgot'">Forgot password?</button>
      <button class="link" @click="mode = mode === 'login' ? 'register' : 'login'">
        {{ mode === "login" ? "Need an account? Register" : "Already registered? Log in" }}
      </button>
    </section>

    <template v-else>
      <div v-if="tab === 'chat'" class="avatar-stage" aria-hidden="true">
        <Avatar :color="avatar?.theme || '#5B5BD6'" :speaking="speaking" :audio-element="audioPlayer" />
      </div>
      <p v-if="tab === 'chat' && avatar?.avatarName" class="avatar-name">{{ avatar.avatarName }}</p>
      <section v-if="tab === 'chat'" class="card chat-card">
        <audio ref="audioPlayer" hidden />
        <div ref="threadEl" class="messages">
          <article v-for="m in messages" :key="m.id" :class="m.role">
            <p v-if="m.content">{{ m.content }}</p>
            <img v-if="m.media && m.media.mime_type.startsWith('image/')"
                 :src="`data:${m.media.mime_type};base64,${m.media.base_64}`"
                 alt="Picture from your avatar" />
          </article>
          <p v-if="!messages.length">No chats yet.</p>
        </div>
        <div class="chat-footer">
          <p v-if="status" class="status">{{ status }}</p>
          <button v-if="voiceBlocked" type="button" @click="replayVoice">Play voice</button>
          <form class="composer" @submit.prevent="send">
            <textarea v-model="draft" rows="3" placeholder="Message llm-hub…" @keydown.enter.exact.prevent="send" />
            <button :disabled="busy">{{ busy ? "Answering…" : "Send" }}</button>
          </form>
          <button class="link" @click="clearChats">Clear chat history</button>
        </div>
      </section>


      <section v-if="tab === 'rules' && isTrainer" class="card">
        <h2>Global rules</h2>
        <div class="rules-table-wrap">
          <table class="rules-table">
            <thead>
              <tr><th>Rule</th><th>Summary</th><th>Strict</th><th></th></tr>
            </thead>
            <tbody>
              <tr v-for="rule in rules" :key="rule.id">
                <template v-if="editingRuleId === rule.id">
                  <td><textarea v-model="ruleDraft.rule" rows="3" /></td>
                  <td><input v-model="ruleDraft.summary" /></td>
                  <td><input v-model="ruleDraft.strict" type="checkbox" /></td>
                  <td class="rule-actions">
                    <button @click="saveRule">Save</button>
                    <button class="link" @click="editingRuleId = null">Cancel</button>
                  </td>
                </template>
                <template v-else>
                  <td>{{ rule.rule }}</td>
                  <td>{{ rule.summary || "" }}</td>
                  <td>{{ rule.strict ? "Yes" : "No" }}</td>
                  <td class="rule-actions">
                    <button @click="startEditRule(rule)">Edit</button>
                    <button @click="deleteRule(rule)">Delete</button>
                  </td>
                </template>
              </tr>
              <tr v-if="!rules.length"><td colspan="4">No rules yet.</td></tr>
            </tbody>
          </table>
        </div>
        <form v-if="addingRule" @submit.prevent="addRule">
          <label>Rule <textarea v-model="newRule.rule" rows="3" required /></label>
          <label>Summary <input v-model="newRule.summary" /></label>
          <label class="checkbox-row"><input v-model="newRule.strict" type="checkbox" /> Strict</label>
          <div class="rule-actions">
            <button :disabled="!newRule.rule.trim()">Add rule</button>
            <button type="button" class="link" @click="addingRule = false">Cancel</button>
          </div>
        </form>
        <button v-else @click="addingRule = true">Add a rule</button>
        <p v-if="status" class="status">{{ status }}</p>
      </section>

      <section v-if="tab === 'settings'" class="card">
        <h2>Settings</h2>

        <label>Avatar name
          <input :value="avatar?.avatarName || ''" placeholder="Victoria" @change="saveAvatarName" />
        </label>
        <label>Appearance
          <textarea :value="avatar?.avatarAppearance || ''" rows="3" placeholder="How your avatar looks…" @change="saveAvatarAppearance" />
        </label>

        <div class="field">
          <span>Theme</span>
          <div class="swatches">
            <button
              v-for="swatch in themeSwatches"
              :key="swatch.name"
              type="button"
              class="swatch"
              :class="{ selected: isThemeSelected(swatch.value), default: swatch.value === null }"
              :style="swatch.value ? { background: swatch.value } : undefined"
              :title="swatch.name"
              :aria-label="`${swatch.name} theme`"
              :aria-pressed="isThemeSelected(swatch.value)"
              @click="saveTheme(swatch.value)"
            >{{ swatch.value === null ? "Default" : "" }}</button>
          </div>
        </div>

        <div class="field">
          <span>Avatar personality</span>
          <div class="slider-row">
            <span>Serious</span>
            <input v-model.number="seriousPlayful" type="range" min="0" max="100" step="1" @change="savePersonality" />
            <span>Playful</span>
            <span class="status">{{ seriousPlayful }}</span>
          </div>
        </div>

        <label>Voice
          <select :value="avatar?.avatarVoice || ''" @change="saveVoice">
            <option v-if="!voices.some((v) => v.option === avatar?.avatarVoice)" value="" disabled>Select a voice</option>
            <option v-for="voice in voices" :key="voice.option" :value="voice.option">
              {{ voice.label || voice.name }}{{ voice.isDefault ? " — default" : "" }}
            </option>
          </select>
          <span v-if="!voices.length" class="status">No voices available on this hub.</span>
        </label>

        <label v-for="key in visibleSettingKeys" :key="key">{{ key }} <input v-model="settings[key]" /></label>
        <button v-if="Object.keys(settings).length" @click="saveSettings">Save settings</button>
        <p v-if="status" class="status">{{ status }}</p>
      </section>
    </template>

    <p v-if="error" class="error">{{ error }}</p>
  </main>
</template>

<style scoped>
.chat-page { color-scheme: dark; font-family: system-ui, sans-serif; background: #111; color: #eee; min-height: 100vh; }
.chat-page * { box-sizing: border-box; }
.chat-page { max-width: 900px; margin: 0 auto; padding: 24px; }
.chat-page header { position: relative; z-index: 2; display: flex; align-items: center; gap: 16px; margin-bottom: 16px; }
.chat-page header .email { margin-left: auto; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.chat-page .card { background: #1c1c1c; border: 1px solid #333; border-radius: 12px; padding: 20px; display: grid; gap: 14px; }
.chat-page label { display: grid; gap: 6px; }
.chat-page input, .chat-page textarea, .chat-page select { background: #111; color: #eee; border: 1px solid #444; border-radius: 8px; padding: 10px; width: 100%; }
.chat-page button { background: var(--db, #5B5BD6); color: white; border: 0; border-radius: 8px; padding: 10px 16px; cursor: pointer; }
.chat-page button:disabled { opacity: .6; }
.chat-page button.link { background: none; color: color-mix(in srgb, var(--db, #5B5BD6) 65%, white); padding: 0; text-align: left; }
.chat-page nav { display: flex; gap: 8px; align-items: center; }
.chat-page .logo { width: 38px; height: 38px; border-radius: 8px; display: block; }
.chat-page nav button { background: color-mix(in srgb, var(--db, #5B5BD6) 30%, #2a2a2a); }
.chat-page nav button.active { background: var(--db, #5B5BD6); }
/* Avatar is the page background; thread and composer flow over it. */
.chat-page .chat-card {
  position: relative; z-index: 2; padding: 0; display: grid; gap: 0; align-content: start;
  background: rgba(18, 18, 22, .55); border: 1px solid rgba(255, 255, 255, .14);
  border-radius: 16px; overflow: hidden;
  backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
}
.chat-page .avatar-stage { position: fixed; left: 50%; bottom: 10px; transform: translateX(-50%); width: min(75vh, 96vw); max-height: 75vh; aspect-ratio: 1; pointer-events: none; z-index: 0; }
.chat-page .avatar-name { position: fixed; left: 16px; bottom: 12px; margin: 0; color: #aaa; z-index: 1; }
.chat-page .messages {
  position: relative; width: 100%; max-height: 50vh; overflow: auto;
  display: flex; flex-direction: column; gap: 12px;
  padding: 16px 20px;
  scrollbar-width: thin;
}
.chat-page .messages article { position: relative; max-width: 90%; border-radius: 14px; padding: 10px 14px; }
.chat-page .messages article.assistant { align-self: flex-start; background: rgba(36, 36, 40, .94); border-bottom-left-radius: 4px; }
.chat-page .messages article.user { align-self: flex-end; background: color-mix(in srgb, var(--db, #5B5BD6) 80%, black); border-bottom-right-radius: 4px; }
/* Speech-bubble tails. */
.chat-page .messages article::after { content: ""; position: absolute; bottom: 10px; width: 0; height: 0; border-top: 7px solid transparent; border-bottom: 7px solid transparent; }
.chat-page .messages article.assistant::after { left: -9px; border-right: 10px solid rgba(36, 36, 40, .94); }
.chat-page .messages article.user::after { right: -9px; border-left: 10px solid color-mix(in srgb, var(--db, #5B5BD6) 80%, black); }
.chat-page .messages p { white-space: pre-wrap; margin: 0; }
.chat-page .messages img { display: block; max-width: 100%; max-height: 60vh; border-radius: 10px; margin-top: 8px; }
.chat-page .chat-footer {
  position: relative; width: 100%;
  border-top: 1px solid rgba(255, 255, 255, .14);
  padding: 12px 16px;
  display: grid; gap: 8px;
}
.chat-page .chat-footer .status { margin: 0; }
@media (max-width: 640px) {
.chat-page { padding: 12px; }
.chat-page header .email { display: none; }
}
.chat-page .composer { display: grid; grid-template-columns: 1fr auto; gap: 10px; align-items: end; }
.chat-page .status { color: #aaa; }
.chat-page .error { color: #ff8a8a; }
.chat-page form { display: grid; gap: 14px; }
.chat-page .field { display: grid; gap: 6px; }
.chat-page .swatches { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.chat-page button.swatch { width: 36px; height: 36px; border-radius: 50%; padding: 0; border: 2px solid transparent; }
.chat-page button.swatch.selected { border-color: #fff; box-shadow: 0 0 0 2px #111, 0 0 0 4px #fff; }
.chat-page button.swatch.default { width: auto; border-radius: 999px; padding: 8px 14px; background: #2a2a2a; color: #eee; }
.chat-page .slider-row { display: flex; align-items: center; gap: 12px; }
.chat-page .slider-row input[type="range"] { flex: 1; padding: 0; }
.chat-page .rules-table-wrap { overflow-x: auto; }
.chat-page .rules-table { width: 100%; border-collapse: collapse; }
.chat-page .rules-table th, .chat-page .rules-table td { text-align: left; vertical-align: top; padding: 8px; border-bottom: 1px solid #333; }
.chat-page .rules-table td { white-space: pre-wrap; overflow-wrap: anywhere; }
.chat-page .rule-actions { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
.chat-page .rules-table .rule-actions { white-space: nowrap; }
.chat-page .checkbox-row { display: flex; gap: 8px; align-items: center; }
.chat-page .checkbox-row input, .chat-page .rules-table input[type="checkbox"] { width: auto; }
</style>
