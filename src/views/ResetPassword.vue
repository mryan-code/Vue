<script lang="ts" setup>
import { onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import APIClass from "@/classes/API";
import { useAppStore } from "@/store/app";
import * as types from "@/types";

const API = new APIClass();
const appStore = useAppStore();
const route = useRoute();
const router = useRouter();

const resetToken = ref("");
const password = ref("");
const confirmPassword = ref("");
const messages = ref<string[]>([]);
const done = ref(false);
const busy = ref(false);

const submitReset = async (event: Event) => {
	event.preventDefault();
	messages.value = [];
	if (password.value !== confirmPassword.value) {
		messages.value = ["Passwords do not match."];
		return;
	}
	busy.value = true;
	try {
		const result = (await API.resetPassword(
			resetToken.value,
			password.value,
		)) as types.KeyValue;
		if (result.message && Array.isArray(result.message)) {
			messages.value = result.message as string[];
		}
		if (result.success === true) {
			done.value = true;
			password.value = "";
			confirmPassword.value = "";
		}
	} finally {
		busy.value = false;
	}
};

const goLogin = async () => {
	await router.push("/");
	appStore.loginDialogue = true;
};

onMounted(() => {
	const tokenParam = route.query.reset_token;
	resetToken.value = typeof tokenParam === "string" ? tokenParam : "";
	if (!resetToken.value) {
		messages.value = ["Invalid or expired reset link."];
	}
});
</script>

<template>
	<div class="pageContent">
		<h1>Reset Password</h1>
		<div v-if="messages.length > 0">
			<ul>
				<li v-for="message in messages" :key="message">{{ message }}</li>
			</ul>
		</div>
		<form v-if="!done" id="resetPasswordForm">
			<div class="inputWrapper">
				<label for="newPasswordInput">New password</label>
				<input
					class="input"
					id="newPasswordInput"
					v-model="password"
					type="password"
					required
					minlength="8"
					autocomplete="new-password"
				/>
			</div>
			<div class="inputWrapper">
				<label for="confirmPasswordInput">Confirm password</label>
				<input
					class="input"
					id="confirmPasswordInput"
					v-model="confirmPassword"
					type="password"
					required
					minlength="8"
					autocomplete="new-password"
				/>
			</div>
			<div class="inputWrapper">
				<button
					class="button primary"
					id="resetPasswordButton"
					:disabled="
						busy ||
						resetToken.length === 0 ||
						password.length < 8 ||
						confirmPassword.length < 8
					"
					@click="async (event: Event) => await submitReset(event)"
				>
					Set new password
				</button>
			</div>
		</form>
		<div v-else class="inputWrapper">
			<button class="button primary" @click="goLogin">Log in</button>
		</div>
	</div>
</template>

<style lang="scss" scoped></style>
