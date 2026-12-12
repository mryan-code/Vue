<script lang="ts" setup>
import { useAppStore } from "@/store/app";

const appStore = useAppStore();
</script>

<template>
	<div class="phaidraContainer">
		<div class="pageTitle">
			<h1>Matt Ryan — Cover Letter for Phaidra</h1>
		</div>
		<div class="pageContent phaidraLetter">
			<p>Dear Phaidra Team,</p>
			<p><strong>TL;DR:</strong></p>
			<p>Senior frontend engineer with 12+ years of experience, applying for the Senior Frontend Engineer role on the User Interaction team. React and TypeScript are my daily stack (6 years of React, 6 years of Vue.js, 6 years of Node.js professionally), and the through-line of my career is making complex, real-time systems understandable: a browser dialer and agent queues over custom WebSockets at eCustom, operational dashboards across eCustom, Equate Media, and P4P, and ECharts data visualization shipped recently in my portfolio. Accessibility (WCAG) is a habit, not a checklist — it comes from a New Media Web Design diploma and six design-focused agency years turning Figma into production UI. I build with AI tools daily and review generated code the same way I review my own. Plainly: no Go in production and my Python is working-level; reading and changing APIs is familiar ground, and I ramp on new stacks by building in them. Based in St. Catharines, Ontario (Eastern).</p>
			<p><strong>Full Version:</strong></p>
			<p>Prism is the kind of interface I do best: operators who need to understand a live system, spot what&#x27;s wrong, and act — where every state, edge case, and word matters because the cost of confusion is real. Most of my career has been that shape of problem. At eCustom I built the frontend for a real-time telecom platform — a browser dialer, agent queues, live call state over custom WebSockets — where the UI had to stay truthful while events arrived continuously, and where a wrong state on screen meant an agent mishandling a live customer. At P4P and Equate Media I built reporting and operational dashboards for legal-sector and moving-industry clients handling sensitive data, which taught me to sweat details most people never see.</p>
			<p>On the specifics of this role: TypeScript and React are expert-level, daily tools, with Vue and Pinia alongside. I&#x27;ve shipped data-heavy interfaces — tables, filtering systems, charts, time-series views — most recently ECharts dashboards in my own portfolio, and design systems and reusable components have been part of my work since my agency years at MJR Solutions, where I paired directly with designers and turned Figma into polished, accessible UI. WCAG accessibility is something I consider crucial to a quality app, not a compliance step at the end. For testing, Jest and Playwright are in my toolkit; Vitest would be new to me, but the concepts transfer directly.</p>
			<p>The AI-tooling fit is genuine. I direct AI agents daily — Grok Build (Cursor) for complex work, Claude for architecture thinking, several MCP tool servers in my workflow — and I keep explicit control of parameters and constraints rather than accepting generated code on faith. &quot;Code is cheap, review carefully&quot; matches how I already work.</p>
			<p>The gaps, plainly: I have no Go in production, and my Python is working-level — self-taught, used for tooling and a local LLM stack. Reading and changing backend APIs is something I&#x27;ve done throughout my career (around a hundred third-party integrations at P4P alone), so the &quot;enough backend comfort&quot; bar is one I meet on the API side; the Go itself would be a ramp. Programming is language-agnostic to a point, senior fundamentals transfer, and with AI tooling the ramp is weeks, not quarters — I teach myself new technology by building apps outside my comfort zone, which is how most of my stack was learned.</p>
			<p>Agency, Velocity, Craft, and Truth read like a description of how I already try to work, and tokens-per-watt is a mission with a measurable outcome, which I appreciate. I&#x27;d welcome the chance to walk through past work — the user problems, the tradeoffs, and the decisions behind them.</p>
			<p>One note about this page itself: it&#x27;s part of my portfolio site, which I designed and built with Vue 3 and TypeScript and deploy through Vercel — this page is a route I added for this application. The site is honestly more complex than a portfolio needs to be, with an Express backend and user authentication, because it didn&#x27;t start as a portfolio. It began as the web application for a local LLM system I built on a Python/Node stack, and it grew from there. The next version of that system is the LLM hub I&#x27;m building now.</p>
			<p>
				My resume:
				<a href="https://vue-alpha-gray.vercel.app/resume" target="_blank" rel="noopener"
					>https://vue-alpha-gray.vercel.app/resume</a
				>
			</p>
			<p>Thanks for your time and consideration,</p>

			<p class="phaidraSignoff">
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
.phaidraLetter {
	max-width: 44rem;
	line-height: 1.6;

	p {
		margin-bottom: 1rem;
	}

	.phaidraSignoff {
		margin-top: 2rem;
	}
}
</style>
