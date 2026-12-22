<script setup lang="ts">
// lang="ts" so Vite parses the type assertions in this file instead of treating them as JavaScript.
// // imports
import { computed, nextTick, onMounted, ref, watch } from "vue";
import APIClass from "@/classes/API";
import { useAppStore } from "@/store/app";
import { useRouter } from "vue-router";
import * as types from "@/types";
import { Mail, KeySquare, Check, X, Loader, Lock } from "@lucide/vue";

// // composables and classes
const API = new APIClass();
const appStore = useAppStore();

// // declare variables
const email = ref("");
const password = ref("");
const loginMessages = ref([]);
const forgotMode = ref(false);
const forgotMessages = ref<string[]>([]);

// // declare functions
const loginSubmit = async (event: Event) => {
	event.preventDefault();
	await loginRequest(event);
};
const loginRequest = async (event: Event) => {
	event.preventDefault();
	const userAgent: string | string[] = navigator.userAgent;
	const IP: string | null = await API.getIP();
	const geoLocation: types.KeyValue | null = await API.getGeoLocation(IP as string);
	// const buttonElement = event?.currentTarget as HTMLElement;
	// await appStore.buttonFeedback(buttonElement, true, false, false);
	const loginRequest = (await API.login(
		email.value,
		password.value,
		userAgent as string | null,
		IP as string | null,
		geoLocation?.latitude as number | null,
		geoLocation?.longitude as number | null,
	)) as types.KeyValue;
	console.log("loginRequest", JSON.parse(JSON.stringify(loginRequest)));
	if (loginRequest.token) {
		// await appStore.buttonFeedback(buttonElement, false, false, false);

		if (localStorage.getItem(appStore.loginTokenKey)) {
			localStorage.removeItem(appStore.loginTokenKey);
		}
		localStorage.setItem(appStore.loginTokenKey, loginRequest.token as string);

		appStore.authenticated = true;

		appStore.loginDialogue = false;
		loginMessages.value = [];
	} else {
		// await appStore.buttonFeedback(buttonElement, false, false, true);
		if (loginRequest.message && Array.isArray(loginRequest.message)) {
			loginMessages.value = loginRequest.message as never[];
		}
	}
};

const forgotRequest = async (event: Event) => {
	event.preventDefault();
	const result = (await API.forgotPassword(email.value)) as types.KeyValue;
	if (result.message && Array.isArray(result.message)) {
		forgotMessages.value = result.message as string[];
	} else {
		forgotMessages.value = [
			"If that email is registered, a password reset link has been sent.",
		];
	}
};

onMounted(async () => {});
</script>

<template>
	<v-dialog
		v-model="appStore.loginDialogue"
		v-on:update:model-value="appStore.closeLoginDialogue"
		max-width="fit-content"
		class="loginDialogueWrapper dialogueWrapper"
		:attach="'#main'"
	>
		<Transition name="fade">
			<div class="loginDialogue dialogue">
				<div class="dialogueHeader">
					<div class="dialogueTitle">
						<h3>{{ forgotMode ? "Forgot Password" : "Login" }}</h3>
					</div>
				</div>
				<div>
					<v-card-text v-if="loginMessages.length > 0">
						<div v-if="loginMessages.length > 0">
							<p>Login Messages:</p>
							<ul>
								<li v-for="message in loginMessages" :key="message">{{ message }}</li>
							</ul>
						</div>
					</v-card-text>

					<v-card-text v-if="forgotMessages.length > 0">
						<ul>
							<li v-for="message in forgotMessages" :key="message">{{ message }}</li>
						</ul>
					</v-card-text>

					<v-form id="loginForm">
						<Transition name="fade">
							<div class="inputWrapper">
								<input
									class="input"
									id="emailInput"
									:data-field="`email`"
									v-model="email"
									type="email"
									required
									@keyup.enter="async (event: Event) => await loginSubmit(event)"
									:error="loginMessages.length > 0"
									:error-messages="loginMessages"
									ref="emailRef"
									variant="plain"
								/>
							</div>
						</Transition>

						<Transition name="fade">
							<div class="inputWrapper" v-if="!forgotMode">
								<input
									class="input"
									id="passwordInput"
									:data-field="`password`"
									v-model="password"
									type="password"
									required
									autocomplete="off"
									autocorrect="off"
									autocapitalize="off"
									spellcheck="false"
									:error="loginMessages.length > 0"
									:error-messages="loginMessages"
									ref="passwordRef"
									variant="plain"
								/>
							</div>
						</Transition>

						<Transition name="fade">
							<div class="inputWrapper">
								<button
									class="button primary"
									id="loginButton"
									@click="
									async (event: Event) =>
										forgotMode
											? await forgotRequest(event)
											: await loginRequest(event as Event)
								"
									:disabled="
									email.length === 0 ||
									(!forgotMode && password.length === 0)
								"
								>
									<span class="buttonInitial">
										<span class="buttonIcon">
											<Lock />
										</span>
									</span>
									<!-- <span class="buttonText">Get Login Code</span> -->
									<!-- <span class="buttonFeedback">
								<span class="buttonFeedbackSuccess">
									<Check />
								</span>
								<span class="buttonFeedbackError">
									<X />
								</span>
								<span class="buttonFeedbackPending">
									<Loader class="spin" />
								</span>
							</span> -->
								</button>
							</div>
						</Transition>
						<div class="inputWrapper">
							<button
								type="button"
								class="button link"
								@click="
									forgotMode = !forgotMode;
									forgotMessages = [];
								"
							>
								{{ forgotMode ? "Back to login" : "Forgot password?" }}
							</button>
						</div>
					</v-form>
				</div>
			</div>
		</Transition>
	</v-dialog>
</template>

<style lang="scss" scoped></style>
