<script lang="ts" setup>
import { useAppStore } from "@/store/app";

const appStore = useAppStore();
</script>

<template>
	<div class="xsollaContainer">
		<div class="pageTitle">
			<h1>Matt Ryan — Cover Letter for Xsolla</h1>
		</div>
		<div class="pageContent xsollaLetter">
			<p>Dear Xsolla Team,</p>
			<p><strong>TL;DR:</strong></p>
			<p>Senior engineer with 12+ years of experience, applying for the Principal Engineer — DevX &amp; AI role. TypeScript and React are my daily stack (6 years of React, 6 years of Vue.js, 6 years of Node.js professionally), I direct AI agents every day — Grok Build (Cursor) for complex work, Claude for architecture thinking — and I have several MCP servers in development, plus a self-hosted local LLM system I built and run. I set frontend and API architecture at eCustom and worked across countless REST integrations at P4P. The gap, plainly: my platform work has been internal and B2B, not a public platform used by external builders at Principal scope, and I have no Terraform/IaC or global-scale payments experience. Based in St. Catharines, Ontario, Canada, remote-first.</p>
			<p><strong>Full Version:</strong></p>
			<p>The core of this role — defining how developers and AI agents interact with a platform, through APIs, schemas, and documentation that both can rely on — is the work I have been moving toward for years, and now do daily. I oversee multiple AI agents performing tasks, keeping explicit control of parameters and constraints and verifying live behaviour before shipping. That means I live on both sides of the interface you are building: I am the developer whose agents need predictable schemas, token-efficient documentation, and tool surfaces that fail clearly instead of silently. My MCP servers in development and my self-hosted local LLM system — chat, vision, and voice on my own hardware — keep me honest about what agents actually need from a platform, versus what looks good in a demo.</p>
			<p>On the platform side, at eCustom, in the legal sector, I set frontend and API architecture for a real-time telecom platform with future desktop and mobile apps in mind, built the browser dialer, agent queues, and live diagnostics over custom WebSockets, built 2FA and JWT authentication from scratch, and introduced Git Flow. At P4P, in the moving industry, I worked across countless third-party REST API integrations — SendGrid, Google Maps/Places, HubSpot, ChatGPT, and more — where voice ran on SIP directly and Twilio was used only for phone-line testing and SMS/MMS. Consuming that many public APIs teaches you exactly which ones are delightful and which are painful, and why: versioning discipline, schema clarity, error contracts, and documentation written for the reader who is stuck at 2 a.m. At Equate Media I built reporting dashboards and reusable components standardizing UI patterns other people then built on.</p>
			<p>Design systems are part of my background, not a handoff I wait for. I graduated from Niagara College&#x27;s New Media Web Design program in 2013 and spent 2013–2019 at MJR Solutions in very design-focused work — countless client sites, custom themes and components, direct work with designers on feedback-driven iteration, and interactive prototypes that became production UI. Figma-to-code, design tokens, and WCAG accessibility — very crucial to developing a quality app, in my view — shape my components from the start. React component APIs and theme tokens maintained with public-API rigor is a natural extension of that work.</p>
			<p>The gaps, plainly. First, scope: this posting asks for a demonstrated Staff or Principal track record shaping platforms used by external builders. My architecture ownership has been internal and B2B — real ownership, real consequences, but not a public developer platform at that scale, and I will not inflate it. Second, infrastructure: my cloud work is AWS with Docker and CI/CD, but I have no Terraform or infrastructure-as-code production experience, and no global-scale payments background. Programming is language-agnostic to a point, senior fundamentals transfer, and AI tooling collapses ramp-up to weeks, not quarters; I teach myself new technology by building apps outside my comfort zone, which is how most of my stack was learned. What I bring on day one is the agent-first perspective itself — I already build and live in the workflow this team exists to enable.</p>
			<p>At the end of the day, a net-new team defining the developer and agent surface of a commerce platform, greenfield, with real architectural ownership, is exactly the combination I want. I would welcome the chance to walk through past work — the user problems, the tradeoffs, and the decisions behind them.</p>
			<p>One note about this page itself: it&#x27;s part of my portfolio site, which I designed and built with Vue 3 and TypeScript and deploy through Vercel — this page is a route I added for this application. The site is honestly more complex than a portfolio needs to be, with an Express backend and user authentication, because it didn&#x27;t start as a portfolio. It began as the web application for a local LLM system I built on a Python/Node stack, and it grew from there. The next version of that system is the LLM hub I&#x27;m building now.</p>
			<p>
				My resume:
				<a href="https://vue-alpha-gray.vercel.app/resume" target="_blank" rel="noopener"
					>https://vue-alpha-gray.vercel.app/resume</a
				>
			</p>
			<p class="xsollaSignoff">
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
.xsollaLetter {
	max-width: 44rem;
	line-height: 1.6;

	p {
		margin-bottom: 1rem;
	}

	.xsollaSignoff {
		margin-top: 2rem;
	}
}
</style>
