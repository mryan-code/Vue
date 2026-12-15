<script lang="ts" setup>
import { useAppStore } from "@/store/app";

const appStore = useAppStore();
</script>

<template>
	<div class="draftContainer">
		<div class="pageTitle">
			<h1>Matt Ryan — Cover Letter for DraftTheRecord</h1>
		</div>
		<div class="pageContent draftLetter">
			<p>Dear DraftTheRecord Team,</p>
			<p><strong>TL;DR:</strong></p>
			<p>Senior full-stack engineer with 12+ years of experience, applying for the Full Stack Engineer role. The overlap is unusually direct: my most recent work was in the legal sector at eCustom, building a real-time telecom platform — browser dialer, agent queues, live diagnostics over custom WebSockets — in TypeScript, Vue, React, and Node (6 years each professionally). Realtime collaboration, backend APIs and data models, file and audio workflows, accessibility, and owning features from design through launch are my normal work. Based in St. Catharines, Ontario, Canada.</p>
			<p><strong>Full Version:</strong></p>
			<p>At eCustom, in the legal sector, I built the frontend and API architecture for a real-time telecom platform used by legal professionals: a browser-based dialer, call queues, and live diagnostics streaming over custom WebSockets, with 2FA and JWT authentication built from scratch and Git Flow introduced for the team. Sensitive legal data, strict handling protocols, and users who cannot afford for the tool to be wrong — that is the environment I am used to, and it maps closely onto court reporters relying on transcripts being fast, accurate, and trustworthy.</p>
			<p>The backend and integration side is equally familiar. At P4P, in the moving industry, I worked across countless third-party API integrations, including a separate PHP 7 bridge server I built so a legacy PHP 5.3 system could talk to Twilio (voice there ran on SIP directly; Twilio was for phone-line testing and SMS/MMS). At Equate Media I built asynchronous report processing with RabbitMQ, lead caching with Redis, and live-call review over WebRTC — queues, caching, and reviewing recorded audio in the browser, which is close kin to transcript review workflows. Designing APIs and data models that support reliable processing and collaboration is the core of what I have done for years.</p>
			<p>Design is not a handoff I wait for. I graduated from Niagara College&#x27;s New Media Web Design program in 2013 and spent 2013–2019 running MJR Solutions, very design-focused agency work — countless client sites, custom themes and components, direct iteration with designers. Figma-to-code, design systems, responsive design, and WCAG accessibility — very crucial to developing a quality app, in my view — shape my components from the start. For a product where reporters live in review and rough-draft flows all day, that UX judgment is part of the engineering, not decoration after it.</p>
			<p>On the AI side, this is daily practice. I oversee multiple AI agents performing tasks — Grok Build (Cursor) as my daily driver for complex work, Claude for architecture thinking, several MCP servers in development — keeping explicit control of parameters and constraints and verifying live behaviour before shipping. I also built and run a self-hosted local LLM system with chat, vision, and voice. I integrate ML capabilities into product surfaces; I do not train models, and I will not claim otherwise. Partnering with ML engineers to expose model capabilities through intuitive experiences is exactly the lane I want.</p>
			<p>The gaps, plainly. Next.js is familiar territory, not deep — my production React and Vue work has run on other stacks. Python is working-level for me, not my primary language; I taught it to myself at P4P and use it in my local LLM work, but TypeScript and Node are home. Document viewers specifically I have not owned, though complex data-heavy interfaces and realtime review tooling I have. Programming is language-agnostic to a point, senior fundamentals transfer, and AI tooling collapses ramp-up to weeks, not quarters; I teach myself new technology by building apps outside my comfort zone, which is how most of my stack was learned.</p>
			<p>At the end of the day, this role is legal-sector realtime product work with ML underneath — the intersection I already live in. I would welcome the chance to walk through past work: the user problems, the tradeoffs, and the decisions behind them.</p>
			<p>Thanks for your time and consideration,
Matthew (Matt) Ryan
St. Catharines, ON | (905) 327-1596
GitHub: https://github.com/mryan-code | LinkedIn: https://www.linkedin.com/in/matthew-ryan-32179b305 | Portfolio: https://vue-alpha-gray.vercel.app/</p>
			<p>One note about this page itself: it&#x27;s part of my portfolio site, which I designed and built with Vue 3 and TypeScript and deploy through Vercel — this page is a route I added for this application. The site is honestly more complex than a portfolio needs to be, with an Express backend and user authentication, because it didn&#x27;t start as a portfolio. It began as the web application for a local LLM system I built on a Python/Node stack, and it grew from there. The next version of that system is the LLM hub I&#x27;m building now.</p>
			<p>
				My resume:
				<a href="https://vue-alpha-gray.vercel.app/resume-drafttherecord" target="_blank" rel="noopener"
					>https://vue-alpha-gray.vercel.app/resume-drafttherecord</a
				>
			</p>
			<p class="draftSignoff">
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
.draftLetter {
	max-width: 44rem;
	line-height: 1.6;

	p {
		margin-bottom: 1rem;
	}

	.draftSignoff {
		margin-top: 2rem;
	}
}
</style>
