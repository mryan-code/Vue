<script lang="ts" setup>
import { useAppStore } from "@/store/app";

const appStore = useAppStore();
</script>

<template>
	<div class="creatoriqContainer">
		<div class="pageTitle">
			<h1>Matt Ryan — Cover Letter for CreatorIQ</h1>
		</div>
		<div class="pageContent creatoriqLetter">
			<p>Dear CreatorIQ Team,</p>

			<p><strong>TL;DR:</strong></p>

			<p>Senior Fullstack Engineer with 12+ years of experience, applying for the Senior Fullstack Engineer, Agentic Experience role (Ontario Remote). Agentic work is not a side interest for me — it is how I build and what I have shipped. Grok Build (Cursor) is my daily driver, I build and run MCP tool servers, I direct multiple agents and review everything that ships, and I use Claude for architecture-level thinking. I integrated the ChatGPT API into live production workflows at P4P and I operate a self-hosted LLM stack (chat, vision, and voice). My production stack is React/TypeScript and Node.js (6 years each with Node, React, and Vue.js), PostgreSQL/MySQL, AWS, Docker, and WebSockets. Plainly: my Python is working-level — self-taught at P4P for a Selenium tester — with no production Django or FastAPI claim; TypeScript/Node is my production back end.</p>

			<p><strong>Full Version:</strong></p>

			<p>What draws me to CreatorIQ is the chance to build the agentic layer of a real product, where agents have to do useful work for real users — not demos. That means tool contracts an agent can rely on, sensible governance over what it is allowed to do, and interfaces that make its actions legible and correctable when it gets something wrong. I have lived on both sides of that: as a builder directing agents every day, and as an engineer shipping LLM features into production workflows where failure handling matters. Working remotely from St. Catharines, Ontario, I would bring senior full-stack ownership of that experience from planning through deployment.</p>

			<p>On the product side, my recent work was at eCustom, on a small, fast-moving team, where I built a real-time telecom platform with custom WebSockets and an AWS media pipeline, including a two-factor authentication (2FA) and JWT auth system built from scratch. Before that, at P4P, I worked on an integration-heavy platform spanning roughly 100 third-party APIs — voice ran over SIP directly, Twilio handled phone-line testing and SMS/MMS — and I integrated the ChatGPT API into live workflows there. My agency years at MJR Solutions (2013–2019) were design-focused client work, building directly with the people who would use the software. I have a Niagara College diploma in New Media Web Design (2013) and no university degree; the 12+ years since have been spent shipping production systems.</p>

			<p>On the agentic side specifically: Grok Build (Cursor) is my daily driver for complex work, with Claude for architecture-level thinking and VS Code + Copilot for lighter tasks. I build and run several MCP tool servers in my development setup and direct multiple agents in parallel, keeping explicit control over parameters and constraints, then reviewing, debugging, and owning the result. Outside work I design and operate a self-hosted LLM stack on Apple Silicon — chat, vision, and voice — which has taught me a lot about inference behaviour, latency, and where agent loops break down in practice, not just in theory.</p>

			<p>The gap, plainly, so there are no surprises. My Python is working-level: I taught myself Python at P4P to build a Selenium tester, and I have not run Django or FastAPI in production, so I will not claim otherwise. What I bring instead is production depth in React/TypeScript and Node.js, shipped LLM integration, and daily MCP and multi-agent practice. Programming is language-agnostic to a point — senior fundamentals transfer, AI-assisted learning collapses the ramp-up, and I teach myself new technology by building a working app outside my comfort zone. That is how I would close the Python-framework gap: weeks, not quarters, to be productive, with the honesty to say what I have and have not done until then.</p>

			<p>One note about this page itself: it's part of my portfolio site, which I designed and built with Vue 3 and TypeScript and deploy through Vercel — this page is a route I added for this application. The site is honestly more complex than a portfolio needs to be, with an Express backend and user authentication, because it didn't start as a portfolio. It began as the web application for a local LLM system I built on a Python/Node stack, and it grew from there. The next version of that system is the LLM hub I'm building now.</p>

			<p>
				My resume:
				<a href="https://vue-alpha-gray.vercel.app/resume" target="_blank" rel="noopener"
					>https://vue-alpha-gray.vercel.app/resume</a
				>
			</p>

			<p>Thanks for your time and consideration,</p>

			<p class="creatoriqSignoff">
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
.creatoriqLetter {
	max-width: 44rem;
	line-height: 1.6;

	p {
		margin-bottom: 1rem;
	}

	.creatoriqSignoff {
		margin-top: 2rem;
	}
}
</style>
