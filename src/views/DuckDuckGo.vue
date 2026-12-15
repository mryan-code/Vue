<script lang="ts" setup>
import { useAppStore } from "@/store/app";

const appStore = useAppStore();
</script>

<template>
	<div class="duckduckgoContainer">
		<div class="pageTitle">
			<h1>Matt Ryan — Cover Letter for DuckDuckGo</h1>
		</div>
		<div class="pageContent duckduckgoLetter">
			<p>Dear DuckDuckGo Team,</p>
			<p><strong>TL;DR:</strong></p>
			<p>Senior frontend engineer with 12+ years of experience, applying for the Senior Frontend Engineer, React/TypeScript role. React and TypeScript are my daily stack (6 years of React, 6 years of Vue.js, 6 years of Node.js professionally), and I build polished, consumer-facing interfaces over live data — a browser dialer and agent queues over custom WebSockets at eCustom, operational dashboards at eCustom, Equate Media, and P4P. Privacy is personal for me: I run a self-hosted local LLM system at home specifically so my data stays mine, and I have a pentesting and network-security homelab going back to the BackTrack era. The gap, plainly: your posting asks for 7+ years where writing code was the primary responsibility; I have 12+ years overall with 6 professional years in React. Based in St. Catharines, Ontario, Canada, remote-first, and happy on camera.</p>
			<p><strong>Full Version:</strong></p>
			<p>I build the kind of frontend this role describes: pragmatic, performant, testable interfaces that have to work across settings, devices, and browsers, with ownership that does not stop at merging the pull request. At eCustom, in the legal sector, I built the frontend for a real-time telecom platform — a browser dialer, agent queues, and live diagnostics over custom WebSockets — where a wrong state on screen meant an agent mishandling a live customer. I set frontend and API architecture there with future desktop and mobile apps in mind, built the 2FA and JWT authentication from scratch, and introduced Git Flow. At P4P, in the moving industry, I worked across countless third-party API integrations; voice there ran on SIP directly, with Twilio used only for phone-line testing and SMS/MMS. At Equate Media I built interactive reporting dashboards and advanced filtering over complex telecom datasets, with reusable components standardizing the UI patterns.</p>
			<p>Design is not a handoff I wait for. I graduated from Niagara College&#x27;s New Media Web Design program in 2013 and spent 2013–2019 at MJR Solutions in very design-focused work — countless client sites, custom themes and components, direct work with designers on feedback-driven iteration, and interactive prototypes that became production UI. Figma-to-code, design systems, and WCAG accessibility — which I consider very crucial to developing a quality app — are habits, not interview vocabulary. That background is why collaborating with product and design to ship polished consumer-facing work is my normal mode, not a stretch.</p>
			<p>The privacy fit is genuine, and it is why DuckDuckGo specifically. I built and run a local LLM system on my own hardware — chat, vision, and voice — because I would rather own my infrastructure than rent back my own data. My cybersecurity background is hands-on: a pentesting and network-security homelab since the BackTrack era, and years handling very sensitive data under strict protocols in the legal and moving industries. Raising the standard of trust online is a mission I already live at home; I would like to build it for millions of people at work. I also direct AI agents daily — Grok Build (Cursor) for complex work, Claude for architecture thinking, several MCP servers in development — keeping explicit control of parameters and verifying live behaviour before shipping, which fits a culture of empowered project management and end-to-end ownership.</p>
			<p>The gap, plainly: the posting asks for 7+ years in roles where writing code was the primary responsibility, at an advanced level in React and TypeScript. I have 12+ years in the industry and 6 professional years each in React, Vue, and Node, so I will not inflate the React number. What I bring instead is depth across the whole frontend — architecture, state, real-time data, accessibility, design systems — plus a habit of validating decisions against measurable success criteria from years of operational dashboards. Programming is language-agnostic to a point, senior fundamentals transfer, and AI tooling collapses ramp-up to weeks, not quarters; I teach myself new technology by building apps outside my comfort zone, which is how most of my stack was learned.</p>
			<p>At the end of the day, this is the combination I want: a consumer product millions of people trust, a remote-first team that expects real ownership, and a privacy mission I already believe in. I would welcome the chance to walk through past work — the user problems, the tradeoffs, and the decisions behind them.</p>
			<p>One note about this page itself: it&#x27;s part of my portfolio site, which I designed and built with Vue 3 and TypeScript and deploy through Vercel — this page is a route I added for this application. The site is honestly more complex than a portfolio needs to be, with an Express backend and user authentication, because it didn&#x27;t start as a portfolio. It began as the web application for a local LLM system I built on a Python/Node stack, and it grew from there. The next version of that system is the LLM hub I&#x27;m building now.</p>
			<p>
				My resume:
				<a href="https://vue-alpha-gray.vercel.app/resume" target="_blank" rel="noopener"
					>https://vue-alpha-gray.vercel.app/resume</a
				>
			</p>
			<p>Thanks for your time and consideration,</p>

			<p class="duckduckgoSignoff">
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
.duckduckgoLetter {
	max-width: 44rem;
	line-height: 1.6;

	p {
		margin-bottom: 1rem;
	}

	.duckduckgoSignoff {
		margin-top: 2rem;
	}
}
</style>
