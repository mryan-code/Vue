<script lang="ts" setup>
import { useAppStore } from "@/store/app";
import CoverAddon from "@/components/CoverAddon.vue";

const appStore = useAppStore();
</script>

<template>
	<div class="godaddyLumaContainer">
		<div class="pageTitle">
			<h1>Matt Ryan — Cover Letter for GoDaddy</h1>
		</div>
		<div class="pageContent coverLetter">
			<p>Dear Lumanaries Team,</p>

			<p><strong>TL;DR:</strong></p>

			<p>
				Senior full-stack engineer with 12+ years building communications platforms in
				TypeScript, Node.js, and React on AWS — most recently a real-time telecom platform at
				eCustom Solutions, with messaging integrations (email, SMS) at P4P before that. Luma
				is the kind of platform I have spent my career on. The other reason I am applying: your
				posting describes AI-native engineering — designing agentic workflows, building
				reusable skills and MCP integrations, overseeing agent work and validating its output —
				and that is, concretely, how I already work every day.
			</p>

			<p><strong>Full Version:</strong></p>

			<p>
				Communications software is my home ground. At eCustom I built a real-time telecom
				platform end to end: Node.js/TypeScript services, React interfaces, custom
				WebSockets, 2FA/JWT authentication, and the dashboards agents worked in daily. At
				P4P I integrated the messaging layer — SendGrid for email, SMS and phone-line
				testing through telephony APIs — across a platform serving legal-sector and
				moving-industry clients, alongside roughly 100 third-party API integrations. Reliable
				delivery, and the systems that surround it, are familiar problems to me.
			</p>

			<p>
				On the AI side, your requirements describe my actual setup. Grok Build (Cursor) is my
				daily driver, with Claude for architecture-level work; I run several MCP tool servers,
				maintain reusable skills and instructions for my agents, and direct multiple agents
				through planned tasks while reviewing everything that ships. The calibration point in
				your posting matters to me: on a stubborn realtime bug, my agents twice proposed
				threshold tweaks that would have masked the symptom — I instrumented the pipeline
				instead, found the root cause, and changed how I delegate. I trust agent output the way
				your posting asks: based on evidence.
			</p>

			<p>
				The modernization half of the role is also familiar: at P4P the platform ran legacy PHP
				5.3 that could not be rewritten, so I bridged a separate PHP 7 server to it over cURL to
				bring in a modern telephony library — the legacy system kept running while new
				capability landed beside it. Two honest notes: your 'might also have' list includes
				C#/.NET, which I do not have, and DynamoDB, where my NoSQL experience is Redis
				rather than document stores. Neither is the core of the role as posted, but I would rather
				name them than leave you to find them.
			</p>

			<CoverAddon :resume-url="null" thanks="short" order="note-first" />
		</div>
	</div>
</template>

