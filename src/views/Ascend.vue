<script lang="ts" setup>
import { useAppStore } from "@/store/app";

const appStore = useAppStore();
</script>

<template>
	<div class="ascendContainer">
		<div class="pageTitle">
			<h1>Matt Ryan — Cover Letter for Ascend</h1>
		</div>
		<div class="pageContent ascendLetter">
			<p>Dear Ascend Team,</p>
			<p><strong>TL;DR:</strong></p>
			<p>Senior engineer with 12+ years of experience, applying for the AI Engineer, LLMs and Autonomous Agents (R&amp;D) role. I bring both halves this posting asks for: production frontend depth (6 years each in React, Vue.js, Node.js, and TypeScript professionally) and daily hands-on agent work — I direct multiple AI agents with Grok Build (Cursor) and Claude, have several MCP servers in development, and built and run a self-hosted local LLM system with chat, vision, and voice. Design systems and WCAG accessibility are habits from six design-focused agency years, and I have handled very sensitive data under strict protocols in the legal sector. Two gaps, plainly: my vector-search and evaluation-harness depth is personal-scale, not production R&amp;D, and Radix/shadcn/Storybook specifically are not my daily tools — design systems generally are. Based in St. Catharines, Ontario, Canada, remote-first.</p>
			<p><strong>Full Version:</strong></p>
			<p>The frontend qualifications read like my last decade. At eCustom, in the legal sector, I built the frontend for a real-time telecom platform — a browser dialer, agent queues, and live diagnostics over custom WebSockets — set frontend and API architecture with future desktop and mobile apps in mind, built 2FA and JWT authentication from scratch, and introduced Git Flow. At Equate Media I built interactive reporting dashboards and advanced filtering over complex datasets, with reusable components standardizing the UI patterns. At P4P, in the moving industry, I worked across countless third-party API integrations; voice there ran on SIP directly, with Twilio used only for phone-line testing and SMS/MMS. That integration work — countless external systems, each with its own quirks, bridged into one reliable surface — is the same shape as a tool-API layer that lets agents act on emails, filings, and databases safely.</p>
			<p>Design is not a handoff I wait for. I graduated from Niagara College&#x27;s New Media Web Design program in 2013 and spent 2013–2019 at MJR Solutions in very design-focused work — countless client sites, custom themes and components, direct work with designers on feedback-driven iteration, and interactive prototypes that became production UI. My parents met at art school and I grew up around art, so colour theory and visual judgment are background knowledge I actually use. Figma-to-code, design systems, responsive design, and WCAG accessibility — very crucial to developing a quality app, in my view — shape my components from the start. For an internal developer canvas where people compose agent chains, that design-engineering fluency matters as much as the agent runtime underneath.</p>
			<p>On the agent side, this is my daily practice, not a hobby I am inflating. I oversee multiple AI agents performing tasks: Grok Build (Cursor) as my daily driver for complex work, Claude for architecture thinking, several MCP servers in development, keeping explicit control of parameters and constraints and verifying live behaviour before shipping. I built and run a local LLM system on my own hardware — chat, vision, and voice — because I would rather own my infrastructure than rent back my own data, and that keeps me honest about what agents do well and where they need guardrails. Privacy and access control are not abstractions for me: a pentesting and network-security homelab since the BackTrack era, years handling very sensitive data in the legal and moving industries, and authentication systems built from scratch. Red-team tests, PII scrubbing, role-based access, and audit logs are exactly the discipline I would want around agents touching accounting data.</p>
			<p>The gaps, plainly. First, context pipelines, vector search, and evaluation stacks: I understand the shape and have built at personal scale with my local LLM system, but I have not owned a production R&amp;D eval harness, and I will not claim otherwise. Second, the named design-system tooling: Storybook, Radix, and shadcn/ui specifically are not tools I have shipped with daily — my design-system work is reusable components, tokens, and standards in Vue and React, with Vuetify and Material Design as the production evidence. Next.js is familiar territory, not deep. Programming is language-agnostic to a point, senior fundamentals transfer, and AI tooling collapses ramp-up to weeks, not quarters; I teach myself new technology by building apps outside my comfort zone, which is how most of my stack was learned, and an agent-evaluation build is precisely the kind of project I would start with.</p>
			<p>At the end of the day, this role is the intersection I already live in: polished, accessible frontend craft on one side, autonomous agents with real guardrails on the other, prototyping fast and verifying before shipping. I would welcome the chance to walk through past work — the user problems, the tradeoffs, and the decisions behind them.</p>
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
			<p class="ascendSignoff">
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
.ascendLetter {
	max-width: 44rem;
	line-height: 1.6;

	p {
		margin-bottom: 1rem;
	}

	.ascendSignoff {
		margin-top: 2rem;
	}
}
</style>
