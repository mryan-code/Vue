<script lang="ts" setup>
import { useAppStore } from "@/store/app";
import CoverAddon from "@/components/CoverAddon.vue";

const appStore = useAppStore();
</script>

<template>
	<div class="canalsContainer">
		<div class="pageTitle">
			<h1>Matt Ryan — Cover Letter for Canals</h1>
		</div>
		<div class="pageContent coverLetter">
			<p>Dear Canals Team,</p>

			<p><strong>TL;DR:</strong></p>

			<p>Senior Software Engineer with 12+ years of experience, applying for the Senior Software Engineer - Canada role. Canals automating wholesale distribution — orders, purchasing, and accounts payable — is exactly the kind of business-workflow software I do best: backend systems that have to be scalable, reliable, and correct when real money and real operations depend on them. At eCustom I built a real-time telecom platform with 2FA/JWT authentication and an AWS media pipeline; at P4P I worked across roughly 100 third-party API integrations and put the ChatGPT API into live production workflows; at Equate Media I built asynchronous report processing with RabbitMQ and Redis. I own large projects from planning through deployment, work directly with product and customer-facing teams, and give the code-review and architectural feedback a senior role calls for. Your posting doesn't name a stack, so plainly: mine is TypeScript/Node, PostgreSQL/MySQL, and AWS — if yours differs, I won't claim otherwise, and the fundamentals transfer quickly.</p>

			<p><strong>Full Version:</strong></p>

			<p>What draws me to Canals is that wholesale distribution runs on workflows nobody notices until they break. An order, a purchase, or a payable that goes wrong costs someone real time and real money, so automation and AI only earn their keep if the backend underneath is fast, reliable, and predictable under load. That is the work described in this role — scalability, performance, and reliability, owned end to end — and it is the work I want. On a remote-first team of your size, I would bring senior backend ownership: clear technical direction, small reviewable changes, and systems designed for the failure cases, not just the happy path.</p>

			<p>My recent work is a good match for that. At eCustom, on a small, fast-moving team, I built a real-time telecom platform with custom WebSockets, 2FA/JWT authentication, an AWS media pipeline, and a dynamic, database-driven form builder whose dependent fields had to stay consistent as users worked through them — the same class of problem as order and purchasing flows with rules that depend on state. Before that, my agency years at MJR Solutions (2013–2019) were spent building client software directly with the people who would use it, which is where I learned to translate messy business processes into software that holds up. I have a Niagara College diploma in New Media Web Design (2013) and no university degree; the 12+ years since have been spent shipping production systems.</p>

			<p>On reliability and integrations specifically: at P4P I worked on a platform with roughly 100 third-party API integrations, where voice ran over SIP directly and Twilio handled phone-line testing and SMS/MMS, and I integrated the ChatGPT API into live workflows — so I know what it takes to put AI into a production process without making it fragile. At Equate Media I built asynchronous report processing with RabbitMQ, used Redis, and worked on live-call review over WebRTC. Queues, caching, retries, and honest failure handling are familiar territory, not theory. I also work AI-native every day — Grok Build (Cursor) as my daily driver, Claude for architecture-level thinking, MCP tool servers in my setup — directing agents, then reviewing, debugging, and owning everything that ships.</p>

			<p>Two things plainly, so there are no surprises. First, your posting doesn't name a stack: mine is TypeScript with Node.js/Express, React and Vue.js, PostgreSQL/MySQL, AWS, and Docker. If Canals runs on something else, I have not used it and won't pretend otherwise — but programming has become language-agnostic to a point: senior fundamentals transfer, AI-assisted learning collapses the ramp-up, and what remains is platform specifics a senior engineer picks up in weeks, not quarters. Second, I have not formally managed direct reports; my senior influence has been technical — owning projects, guiding direction, and reviewing other engineers' work — and that is the version of this role I am applying for.</p>

			<CoverAddon thanks="short" order="note-first" />
		</div>
	</div>
</template>

