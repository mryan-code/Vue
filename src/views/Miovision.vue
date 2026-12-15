<script lang="ts" setup>
import { useAppStore } from "@/store/app";
import CoverAddon from "@/components/CoverAddon.vue";

const appStore = useAppStore();
</script>

<template>
	<div class="miovisionContainer">
		<div class="pageTitle">
			<h1>Matt Ryan — Cover Letter for Miovision</h1>
		</div>
		<div class="pageContent coverLetter">
			<p>Dear Miovision Team,</p>

			<p><strong>TL;DR:</strong></p>

			<p>AI-first Senior Software Engineer with 12+ years of experience, applying for the Senior Software Engineer, Adaptive role. I build real-time, distributed production systems: a telecom platform and browser dialer with custom WebSockets and live diagnostics at eCustom, asynchronous processing with RabbitMQ and caching with Redis at Equate Media, and integration-heavy platform work at P4P, where voice ran over SIP directly and Twilio handled phone-line testing and SMS/MMS. My production stack, plainly, is TypeScript with Node.js, React, and Vue.js (6 years each), plus PostgreSQL/MySQL, AWS, Docker, and CI/CD — I do not claim production Java, Kotlin, or C#. I work agent-first daily with Grok Build (Cursor), Claude, and MCP tool servers, directing agents under explicit constraints and reviewing everything that ships. Niagara College diploma (2013), no university degree; the equivalent experience is 12+ years shipping production systems. Based in St. Catharines, Ontario.</p>

			<p><strong>Full Version:</strong></p>

			<p>What draws me to Miovision's Adaptive work is the class of problem underneath it: real-time decisions, made continuously, where latency, reliability, and correctness have physical consequences at an intersection. Optimizing traffic signals as conditions change means distributed systems thinking end to end — edge devices, event flow, state that must stay coherent under load, and software that has to behave predictably when the inputs are messy and the problem is still ambiguous. That is the kind of engineering I have spent my career on, and it is where senior judgment matters most: what to make synchronous, what to queue, what to cache, and how to keep a real-time system observable when something goes wrong at 2 a.m.</p>

			<p>Most recently at eCustom, on a small, fast-moving team, I built a real-time telecom platform and browser dialer — full call controls, agent queues, and live diagnostics over custom WebSockets, with a two-factor authentication (2FA) and JWT auth system built from scratch. Before that, at Equate Media, I built asynchronous report processing with RabbitMQ and lead caching with Redis, so event-driven, queue-backed design is production experience for me, not theory. At P4P, I worked on an integration-heavy platform spanning roughly 100 third-party APIs; voice ran over SIP directly, and Twilio handled phone-line testing and SMS/MMS. I have a Niagara College diploma in New Media Web Design (2013) and no university degree; the 12+ years since have been spent shipping production systems, which is the equivalent experience your posting allows for.</p>

			<p>AI-first is already how I work, not a workflow I would need to adopt. Grok Build (Cursor) is my daily driver for complex work, Claude handles architecture-level thinking, VS Code + Copilot covers lighter tasks, and I run several MCP tool servers in my development setup. I direct multiple AI agents performing tasks, keep explicit control over parameters and constraints, and then review, debug, and own the result — the agents accelerate the work, they do not replace the engineering judgment. I also designed and operate a self-hosted local LLM stack (chat, vision, and voice) for personal projects, and I integrated the ChatGPT API into production workflows at P4P, so agentic workflows are something I build with and build on.</p>

			<p>The gaps, plainly, so there are no surprises. I have not run Java, Kotlin, or C# in production, so I will not claim otherwise, and I will not dress up adjacent hardware and networking experience as production edge-device work. What I bring instead is production depth in TypeScript/Node, real-time and event-driven systems, and an AI-native workflow that is already how I ship. Your posting says the stack is secondary to how an engineer thinks and builds, and that matches how I work: programming is language-agnostic to a point — senior fundamentals transfer, AI-assisted learning collapses the ramp-up, and I teach myself new technology by building a working app outside my comfort zone. That is how I would close any language or edge-platform gap: weeks, not quarters, to be productive, with the honesty to say what I have and have not done until then.</p>

			<CoverAddon thanks="short" order="note-first" />
		</div>
	</div>
</template>

