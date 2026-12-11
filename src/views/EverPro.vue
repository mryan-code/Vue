<script lang="ts" setup>
import { useAppStore } from "@/store/app";

const appStore = useAppStore();
</script>

<template>
	<div class="everproContainer">
		<div class="pageTitle">
			<h1>Matt Ryan — Cover Letter for EverPro</h1>
		</div>
		<div class="pageContent everproLetter">
			<p>Dear EverPro Joist Team,</p>
			<p><strong>TL;DR:</strong></p>
			<p>Senior Web Engineer with 12+ years of experience, applying for the Senior Web Engineer role on Joist. Full disclosure first: I have applied to EverPro before — the Joist Senior Web Engineer role and the Platform role, both in November. I am applying again because this req is the closest fit yet: a React/TypeScript frontend for trades contractors, where the interface is the product. My production frontend is React (6 years) and Vue.js (6 years) in TypeScript, with SCSS, design systems, Jest and Playwright testing, and a design-engineering background spanning a New Media Web Design diploma (2013), design-focused agency work at MJR Solutions (2013–2019), Figma, and WCAG accessibility. Plainly: Redux is Familiar for me — my production store work is Pinia — and my Material Design component-library production experience is Vuetify rather than Material UI itself. I build agent-first with Grok Build (Cursor), Claude, and MCP tool servers, and I am based in St. Catharines, Ontario.</p>
			<p><strong>Full Version:</strong></p>
			<p>What draws me to Joist is the frontend problem underneath it: estimating, invoicing, payments, and project management for small and medium trades contractors, on screens that have to stay fast and legible for people who would rather be on a job site than in software. That means dense, stateful interfaces where every action&#x27;s result is visible immediately, forms whose fields depend on one another, and component consistency across a growing product. That is the kind of interface I have spent my career building, and where senior frontend judgment matters most: what to render, what to cache, what to make optimistic, and how to keep complex state predictable as features accumulate.</p>
			<p>Most recently at eCustom, on a small, fast-moving team, I built a real-time telecom platform and browser dialer — full call controls, agent queues, live diagnostics over custom WebSockets, and a two-factor authentication (2FA) and JWT auth system built from scratch. I also built a dynamic, database-driven form builder whose interdependent fields updated their available options based on each other&#x27;s selections, resolved through a dependency graph — the same class of problem as estimating and invoicing forms whose line items, totals, and states depend on one another. Before that, at P4P, I worked on an integration-heavy platform spanning roughly 100 third-party APIs; voice ran over SIP directly, and Twilio handled phone-line testing and SMS/MMS. Design engineering is not a side skill for me: my MJR Solutions years were design-focused client work — brand guidelines in, production interfaces out — and I still work that way, Figma to code, reusable components over one-off screens, accessibility as a requirement rather than a checklist at the end. My daily workflow is agent-first — Grok Build (Cursor) for complex work, Claude for architecture-level thinking, VS Code + Copilot for lighter tasks, and several MCP tool servers in my development setup — with explicit control over parameters and constraints, then reviewing, debugging, and owning the result.</p>
			<p>The gaps, plainly, so there are no surprises. Redux is Familiar rather than expert — my production store depth is Pinia, which carries the same concepts with less boilerplate — and I have not run Material UI in production; my Material Design production experience is Vuetify, its Vue counterpart, so the design language and component patterns are familiar ground even if the library API is new. Programming is language-agnostic to a point: senior fundamentals transfer, AI-assisted learning collapses the ramp-up, and I teach myself new technology by building a working app outside my comfort zone. That is how I would close those gaps — weeks, not quarters, to be productive, with the honesty to say what I have and have not done until then.</p>
			<p>One note about this page itself: it&#x27;s part of my portfolio site, which I designed and built with Vue 3 and TypeScript and deploy through Vercel — this page is a route I added for this application. The site is honestly more complex than a portfolio needs to be, with an Express backend and user authentication, because it didn&#x27;t start as a portfolio. It began as the web application for a local LLM system I built on a Python/Node stack, and it grew from there. The next version of that system is the LLM hub I&#x27;m building now.</p>

			<p>
				My resume:
				<a href="https://vue-alpha-gray.vercel.app/resume" target="_blank" rel="noopener"
					>https://vue-alpha-gray.vercel.app/resume</a
				>
			</p>

			<p>Thanks for your time and consideration,</p>

			<p class="everproSignoff">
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
.everproLetter {
	max-width: 44rem;
	line-height: 1.6;

	p {
		margin-bottom: 1rem;
	}

	.everproSignoff {
		margin-top: 2rem;
	}
}
</style>
