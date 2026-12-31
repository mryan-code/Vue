// Ported from llm-web src/api.ts; hub access now via API /llm proxy.
export interface User { id: number; email: string; role?: number }
export interface GlobalRule { id: number; rule: string; summary: string | null; strict: boolean; createdAt?: string }
export interface ChatMessage { id: number; role: string; content: string; media?: MediaPayload | null; createdAt?: string }
export interface MediaPayload { base_64: string; mime_type: string }
export interface ChatResponse { text: string; tts: MediaPayload | null; image: MediaPayload | null }
export interface AvatarProfile { userName: string | null; avatarName: string | null; avatarAppearance: string | null; relationshipDescription: string | null; avatarVoice: string; theme: string | null }
export interface Voice { name: string; label: string; option: string; gender: string; language: string; isDefault: boolean }
/** Personality dials keyed by hub column name, e.g. "serious>playful" (0-100). */
export type Personality = Record<string, number>

/**
 * Dedicated AI client: talks to the API's /llm proxy, never to the
 * llm-hub directly. The hub stays a permanent separate service; the
 * API forwards HTTP + WebSocket to it and the hub verifies the JWT.
 */
function backendUrl(): string {
	const protocol = process.env.VUE_APP_BACKEND_PROTOCOL || "https";
	const host = process.env.VUE_APP_BACKEND_HOST || "";
	const port = process.env.VUE_APP_BACKEND_PORT;
	return `${protocol}://${host}${port ? `:${port}` : ""}`;
}

export function hubUrl(): string {
	return `${backendUrl()}/llm`;
}

export function token(): string | null {
	// Prefer the portfolio login (shared JWT, same secret as the hub);
	// fall back to a chat-only login stored by this page.
	try {
		const key = `${process.env.VUE_APP_ENV || ""}_api_login_token`;
		const raw = localStorage.getItem(key);
		if (raw) {
			const parsed = JSON.parse(raw);
			if (parsed?.user_jwt) return parsed.user_jwt;
		}
	} catch { /* fall through */ }
	return localStorage.getItem("llm-web-token");
}
export function setToken(t: string | null) {
	if (t) localStorage.setItem("llm-web-token", t);
	else localStorage.removeItem("llm-web-token");
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${hubUrl()}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token() ? { Authorization: `Bearer ${token()}` } : {}),
      ...(options.headers || {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as { error?: string }).error || `Request failed (${res.status})`);
  return data as T;
}

export const api = {
  health: () => request<{ ok: boolean }>("/health"),
  login: (email: string, password: string) =>
    request<{ user: User; token: string }>("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) }),
  register: (email: string, password: string) =>
    request<{ user: User; token: string }>("/auth/register", { method: "POST", body: JSON.stringify({ email, password }) }),
  forgotPassword: (email: string) =>
    request<{ ok: boolean; message: string }>("/auth/forgot-password", { method: "POST", body: JSON.stringify({ email, app: "llm-web" }) }),
  resetPassword: (reset_token: string, password: string) =>
    request<{ ok: boolean; message: string }>("/auth/reset-password", { method: "POST", body: JSON.stringify({ reset_token, password }) }),
  chats: (limit = 100) => request<{ chats: ChatMessage[] }>(`/chats?limit=${limit}`),
  chat: (text: string) =>
    request<{ response: ChatResponse }>("/chat", {
      method: "POST",
      body: JSON.stringify({ text, tts: true }),
    }),
  clearChats: () => request<{ cleared: boolean }>("/chats", { method: "DELETE" }),
  testToken: () =>
    request<{ valid: boolean; userId?: number; email?: string; role?: number }>("/auth/test", {
      method: "POST",
      body: JSON.stringify({}),
    }),
  rules: () => request<{ rules: GlobalRule[] }>("/rules"),
  addRule: (rule: { rule: string; summary: string | null; strict: boolean }) =>
    request<{ rule: GlobalRule }>("/rules", { method: "POST", body: JSON.stringify(rule) }),
  updateRule: (id: number, rule: { rule: string; summary: string | null; strict: boolean }) =>
    request<{ rule: GlobalRule }>(`/rules/${id}`, { method: "PUT", body: JSON.stringify(rule) }),
  deleteRule: (id: number) =>
    request<{ deleted: boolean; id: number }>(`/rules/${id}`, { method: "DELETE" }),
  models: (search = "") =>
    request<{ local: unknown[]; hub: unknown[] }>(`/models${search ? `?search=${encodeURIComponent(search)}` : ""}`),
  avatar: () => request<{ avatar: AvatarProfile }>("/avatar"),
  saveAvatar: (patch: Partial<AvatarProfile>) => request<{ avatar: AvatarProfile }>("/avatar", { method: "PUT", body: JSON.stringify(patch) }),
  voices: () => request<{ voices: Voice[] }>("/voices"),
  personality: () => request<{ personality: Personality }>("/personality"),
  savePersonality: (patch: Personality) =>
    request<{ personality: Personality }>("/personality", { method: "PUT", body: JSON.stringify(patch) }),
  settings: () => request<{ settings: Record<string, string> }>("/settings"),
  saveSettings: (settings: Record<string, string>) =>
    request<{ settings: Record<string, string> }>("/settings", { method: "PUT", body: JSON.stringify(settings) }),
};

export async function chatSocket(onStatus: (m: string) => void): Promise<WebSocket> {
  const wsUrl = hubUrl().replace(/^http/, "ws") + `/ws?token=${encodeURIComponent(token() || "")}`;
  let lastError = "unknown error";
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      return await new Promise<WebSocket>((resolve, reject) => {
        const ws = new WebSocket(wsUrl);
        const timer = setTimeout(() => {
          ws.close();
          reject(new Error("timed out after 10s"));
        }, 10000);
        ws.onmessage = (event) => {
          const msg = JSON.parse(event.data);
          if (msg.type === "ready") { clearTimeout(timer); resolve(ws); }
          if (msg.type === "status") onStatus(msg.message);
        };
        ws.onerror = () => { clearTimeout(timer); reject(new Error("socket error")); };
        ws.onclose = (event) => {
          clearTimeout(timer);
          reject(new Error(`closed (${event.code}${event.reason ? `: ${event.reason}` : ""})`));
        };
      });
    } catch (e) {
      lastError = e instanceof Error ? e.message : String(e);
      if (attempt < 3) await new Promise((r) => setTimeout(r, attempt * 1000));
    }
  }
  throw new Error(`Could not connect to chat WebSocket (${lastError}).`);
}

export function sendChat(ws: WebSocket, text: string, onStatus: (m: string) => void): Promise<ChatResponse> {
  return new Promise((resolve, reject) => {
    const handler = (event: MessageEvent) => {
      const msg = JSON.parse(event.data);
      if (msg.type === "status") onStatus(msg.message);
      if (msg.type === "response") { ws.removeEventListener("message", handler); resolve(msg.response); }
      if (msg.type === "error") { ws.removeEventListener("message", handler); reject(new Error(msg.error)); }
    };
    ws.addEventListener("message", handler);
    ws.addEventListener("close", () => reject(new Error("Connection to llm-hub closed. Try sending again.")), { once: true });
    ws.send(JSON.stringify({ type: "chat", text, tts: true }));
  });
}
