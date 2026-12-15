<script lang="ts" setup>
import { useAppStore } from "@/store/app";
import CoverAddon from "@/components/CoverAddon.vue";

const appStore = useAppStore();
</script>

<template>
	<div class="orchidContainer">
		<div class="pageTitle">
			<h1>Matt Ryan — Cover Letter for Orchid</h1>
		</div>
		<div class="pageContent coverLetter">
			<p>Dear Orchid Team,</p>

			<p><strong>TL;DR:</strong></p>

			<p>
				Senior Software Engineer with 12+ years of experience, applying for the Software
				Engineer, Product role. Orchid's agent — reading email, drafting replies, prepping
				meetings, and sending updates over SMS, chat, and email — sits right where my
				background converges: production messaging and integrations at P4P, the ChatGPT API
				integrated into live workflows, real-time systems at eCustom, and an AI-native
				workflow built around directing agents and reviewing every output critically.
				Plainly: I have no Convex experience. The underlying concerns — data modelling,
				auth, and workflow orchestration — are familiar, and I would close the
				platform-specific gap quickly.
			</p>

			<p><strong>Full Version:</strong></p>

			<p>
				What draws me to Orchid is that the hard part is not making an agent produce text;
				it is making it act reliably on real user data across email, calendar, SMS, and
				chat. That is the work I want to do: agent workflows, tool interfaces, and
				execution paths that hold up when a message is ambiguous, an integration fails, or
				a user needs to understand what the agent did. On a small team shipping weekly, I
				would focus on small, clear TypeScript changes from API to UI, with traces and
				audits treated as product features rather than afterthoughts.
			</p>

			<p>
				My LLM work has shipped, not just demoed. At P4P, I integrated the ChatGPT API into
				live production workflows on a telecom platform with roughly 100 third-party API
				integrations, including SendGrid, Google Calendar, HubSpot, and Pusher. Voice
				there ran over SIP directly; Twilio was used for phone-line testing and SMS/MMS,
				which gave me production experience with messaging channels, delivery constraints,
				and the edge cases that appear when software talks to people. At eCustom, I built a
				real-time telecom platform with custom WebSockets, 2FA/JWT authentication, and an
				AWS media pipeline. Outside work, I run a self-hosted LLM stack for chat, vision,
				and voice, build MCP tool servers, and direct multiple coding agents daily with
				Grok Build (Cursor) and Claude — reviewing, debugging, and owning everything that
				ships.
			</p>

			<p>
				On the gap, plainly: I have no Convex experience, and I will not claim otherwise.
				What transfers is the substance underneath it — TypeScript services,
				PostgreSQL/MySQL data modelling, authentication, workflow state, and production
				debugging. Programming has become language-agnostic to a point: senior fundamentals
				transfer, AI-assisted learning collapses the ramp-up, and what remains is platform
				specifics a senior engineer picks up in weeks, not quarters. My pattern for closing
				that kind of gap is to build with the technology: I taught myself Python at P4P to
				integrate a Selenium phone-line testing service, and I have native Android and iOS
				apps in Kotlin and Swift even though neither is my day job. I would do the same
				with Convex, quickly and in the open.
			</p>

			<CoverAddon thanks="short" order="note-first" />
		</div>
	</div>
</template>

