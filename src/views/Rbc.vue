<script lang="ts" setup>
import CoverAddon from "@/components/CoverAddon.vue";
</script>
<template>
	<div class="rbcContainer">
		<div class="pageTitle"><h1>Matt Ryan — Cover Letter for RBC</h1></div>
		<div class="pageContent coverLetter">
			<p>Dear RBC Team,</p>
			<p><strong>TL;DR:</strong></p>
			<p>Senior full-stack engineer, 12+ years, applying for Senior Software Developer on the Voice Assistant IVR team. Telephony is my home turf: at P4P voice ran on SIP directly, with Twilio for phone-line testing and SMS/MMS, and at eCustom I owned frontend and API architecture for a real-time telecom platform — browser dialer, agent queues, live diagnostics over custom WebSockets. Node.js, JavaScript, and TypeScript in production for six years, PostgreSQL/MySQL, AWS, automated testing, and daily AI-agent development with a self-hosted local LLM system. Based in St. Catharines, Ontario — about an hour to an hour and a half from Toronto — and amenable to relocating to Toronto for this role. Available to start right away. Salary expectation: 130,000 CAD. Gaps plainly: MongoDB, Dialogflow/Amazon Lex, and Genesys specifically — details below.</p>
			<p><strong>Full Version:</strong></p>
			<p>Voice Assistant IVR is exactly the kind of system I want to build: natural, human-like conversations that let clients get information, complete self-service transactions, or reach a live advisor without fighting a phone tree. Contact centre technology is where my background lives. At P4P, in the moving industry, voice ran on SIP directly — I worked with real call flows, not abstractions of them — with Twilio used for phone-line testing and SMS/MMS. I integrated countless third-party APIs and built a separate PHP 7 bridge server so a legacy system could use modern APIs without breaking the business depending on it. At eCustom, in the legal sector, I owned frontend and API architecture for a real-time telecom platform: a browser dialer, agent queues, and live diagnostics over custom WebSockets, with 2FA and JWT authentication built from scratch and Git Flow introduced. Real-time state, queues, reliability under sensitive-data constraints, and shipping incrementally without breaking the people depending on the system daily were the job.</p>
			<p>The stack matches how I already work. Node.js, JavaScript, and TypeScript are my production core, with PostgreSQL and MySQL, AWS services including ECS, S3, RDS, and EC2, CI/CD pipelines, and automated testing. At Equate Media I built async report processing with RabbitMQ, lead caching with Redis, and live-call review over WebRTC — event-driven systems where the interesting problems are ordering, backpressure, and what happens when a downstream service misbehaves. I also integrated the ChatGPT API into production workflows at P4P, and I oversee multiple AI agents performing tasks every day with Grok Build (Cursor) and Claude, keeping explicit control of parameters and verifying live behaviour before shipping, alongside a self-hosted local LLM system — chat, vision, and voice — on my own hardware. Conversational AI is not a buzzword to me; I run voice models at home and know where they break.</p>
			<CoverAddon />
		</div>
	</div>
</template>
