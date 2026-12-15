<script lang="ts" setup>
import { useAppStore } from "@/store/app";

const appStore = useAppStore();
</script>

<template>
	<div class="sureelContainer">
		<div class="pageTitle">
			<h1>Matt Ryan — Cover Letter for Sureel AI</h1>
		</div>
		<div class="pageContent sureelLetter">
			<p>Dear Sureel AI Team,</p>
			<p><strong>TL;DR:</strong></p>
			<p>Senior software engineer with 12+ years of experience, applying for the Senior Software Engineer, Backend &amp; AI Platform role. My production work is APIs and platforms: countless third-party integrations, frontend and API architecture for a real-time telecom platform, queue-based processing with RabbitMQ and Redis, Docker and AWS in production, TypeScript and React, and daily hands-on AI agent work — I direct multiple agents with Grok Build (Cursor) and Claude, have several MCP servers in development, and run a self-hosted local LLM system on my own hardware, so I understand what is happening underneath the frameworks. Gaps, plainly and first: MLOps and GPU infrastructure, Kubernetes/Terraform/GCP, NoSQL beyond Redis, and vector search are not things I have shipped in production. Music and AI are both genuine passions — I play around with creating music myself, and I am building a local AI/LLM system on my own hardware — so rights and attribution for creators is personal, not abstract. Based in St. Catharines, Ontario, Canada, remote-first.</p>
			<p><strong>Full Version:</strong></p>
			<p>The gaps first, because this role deserves honesty about them. I have not run MLOps or GPU infrastructure in production. Kubernetes, Terraform, and GCP are not part of my shipped stack — my production cloud is AWS, with Docker. NoSQL beyond Redis is a gap; my data work is relational, PostgreSQL and Sequelize. Vector search I understand conceptually from running local LLM systems, but I have not shipped it. I will not claim any of those. What closes gaps like these, in my experience: programming is language-agnostic to a point, senior fundamentals transfer, and AI tooling collapses ramp-up to weeks, not quarters. I teach myself new technology by building apps outside my comfort zone, which is how most of my stack was learned, and I verify live behaviour before shipping rather than trusting abstractions.</p>
			<p>What I do bring is the platform shape underneath. At eCustom, in the legal sector, I built the frontend and API architecture for a real-time telecom platform — a browser dialer, agent queues, and live diagnostics over custom WebSockets — with 2FA and JWT authentication built from scratch and Git Flow introduced. At P4P, in the moving industry, I worked across countless third-party API integrations and built a separate PHP 7 bridge server so a legacy PHP 5.3 system could use modern Twilio APIs over cURL; voice there ran on SIP directly, with Twilio used only for phone-line testing and SMS/MMS. At Equate Media I built async report processing with RabbitMQ, lead caching with Redis, and live-call review over WebRTC. Designing APIs other systems depend on, owning them from implementation through deployment, and reasoning about where they fail is the centre of my work.</p>
			<p>On AI specifically, this is daily practice. I oversee multiple AI agents performing tasks, keeping explicit control of parameters and constraints and taking responsibility for the resulting code. I built and run a local LLM system — chat, vision, and voice — on machines I administer myself, network, certificates, process management and all, and I integrated the ChatGPT API in production at P4P. When an abstraction breaks down, I am comfortable underneath it, because on my own infrastructure there is nobody else to call.</p>
			<p>The mission is the other reason I am applying, and I want to stress this plainly: as well as music being a passion of mine, so is AI. Music is not background noise in my life — I am a huge Trent Reznor fan, Ministry is on heavy rotation, and I play around with creating music myself, so I know from the inside how personal a piece of work is to the person who made it. AI is the other passion, and it is not theoretical either: I am building a local AI/LLM system of my own — self-hosted chat, vision, and voice running on my own hardware, inference and all — because I want to understand these systems from underneath, not just call their APIs. Sureel sits exactly where those two passions meet. The question of how creators control, license, and get credited for their work as AI systems ingest it is one I care about as a listener and as someone who makes music, not just as an engineer. Rights, licensing, and attribution infrastructure is exactly the kind of unglamorous, load-bearing system that decides whether a new technology treats people fairly. Building that, at startup speed with Warner Music Group&#x27;s reach, is work I want to do.</p>
			<p>At the end of the day: a senior backend and platform engineer who ships APIs and distributed systems in production, works agent-first every day, runs his own AI infrastructure, and has told you plainly where the edges of his experience are. Low ego, high standards, kind and curious sounds like a team I would fit. I would welcome the chance to walk through past work — the tradeoffs and the decisions behind them.</p>
			<p>Thanks for your time and consideration,
Matthew (Matt) Ryan
St. Catharines, ON | (905) 327-1596
GitHub: https://github.com/mryan-code | LinkedIn: https://www.linkedin.com/in/matthew-ryan-32179b305 | Portfolio: https://vue-alpha-gray.vercel.app/</p>
			<p>One note about this page itself: it&#x27;s part of my portfolio site, which I designed and built with Vue 3 and TypeScript and deploy through Vercel — this page is a route I added for this application. The site is honestly more complex than a portfolio needs to be, with an Express backend and user authentication, because it didn&#x27;t start as a portfolio. It began as the web application for a local LLM system I built on a Python/Node stack, and it grew from there. The next version of that system is the LLM hub I&#x27;m building now.</p>
			<p>
				My resume:
				<a href="https://vue-alpha-gray.vercel.app/resume" target="_blank" rel="noopener"
					>https://vue-alpha-gray.vercel.app/resume</a
				>
			</p>
			<p class="sureelSignoff">
				Matthew (Matt) Ryan<br />
				St. Catharines, ON | (905) 327-1596<br />
				<a href="https://github.com/mryan-code" target="_blank" rel="noopener">GitHub Profile</a> |
				<a href="https://www.linkedin.com/in/matthew-ryan-32179b305" target="_blank" rel="noopener"
					>LinkedIn Profile</a
				>
				|
				<a href="https://vue-alpha-gray.vercel.app/" target="_blank" rel="noopener">Portfolio</a>
			</p>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.sureelLetter {
	max-width: 44rem;
	line-height: 1.6;

	p {
		margin-bottom: 1rem;
	}

	.sureelSignoff {
		margin-top: 2rem;
	}
}
</style>
