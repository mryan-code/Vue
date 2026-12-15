<script lang="ts" setup>
import { useAppStore } from "@/store/app";

const appStore = useAppStore();
</script>

<template>
	<div class="insightrxContainer">
		<div class="pageTitle">
			<h1>Matt Ryan — Cover Letter for InsightRX</h1>
		</div>
		<div class="pageContent insightrxLetter">
			<p>Dear InsightRX Team,</p>
			<p><strong>TL;DR:</strong></p>
			<p>Senior full-stack engineer with 12+ years of experience, applying for the Senior Software Engineer, Full-stack role on the Astra AI platform. React and TypeScript on the client, Node.js and Express in production on the server, PostgreSQL with Sequelize, real-time updates over custom WebSockets, queue-based background work with RabbitMQ and Redis, and daily hands-on LLM agent work — I direct multiple AI agents with Grok Build (Cursor) and Claude, have several MCP servers in development, and run a self-hosted local LLM system. I have handled very sensitive data under strict protocols in the legal sector, which is the reliability discipline clinical-trial workflows demand. Gaps, plainly: NestJS specifically (my production backend is Express), SAML SSO, MongoDB/NoSQL beyond Redis, and pharma/HIPAA-regulated work. Based in St. Catharines, Ontario, Canada, remote-first.</p>
			<p><strong>Full Version:</strong></p>
			<p>The Astra shape — a modern web application with conversational agents behind it, client talking to API, API queueing and tracking work, agents processing data and returning results — is the shape of systems I already build. At eCustom, in the legal sector, I built the frontend and API architecture for a real-time telecom platform: a browser dialer, agent queues, and live diagnostics over custom WebSockets, with state and routing designed for future desktop and mobile apps, 2FA and JWT authentication built from scratch, and Git Flow introduced. At Equate Media I built async report processing with RabbitMQ, lead caching with Redis, and live-call review over WebRTC — queue-based communication and file/data handoff between systems that cannot afford to lose work. At P4P, in the moving industry, I worked across countless third-party API integrations and built a separate PHP 7 bridge server so a legacy PHP 5.3 system could use modern Twilio APIs over cURL; voice there ran on SIP directly, with Twilio used only for phone-line testing and SMS/MMS. Message schemas, integration layers, and pragmatic boundaries between systems are where I do my best work.</p>
			<p>On data and reliability: PostgreSQL and Sequelize are my production data layer, with schema design, migrations, and REST APIs designed around what happens when data is malformed or a job fails halfway. I ask that question by habit. Years handling very sensitive data in the legal and moving industries, plus a pentesting and network-security homelab since the BackTrack era, mean authentication, access control, and auditability are defaults, not afterthoughts. For pharmacokinetic/pharmacodynamic analysis feeding pharmaceutical R&amp;D decisions, that instinct — verify, do not assume, especially with nondeterministic agent output in the loop — is the whole job.</p>
			<p>On the agent side, this is daily practice, not a hobby I am inflating. I oversee multiple AI agents performing tasks: Grok Build (Cursor) as my daily driver for complex work, Claude for architecture thinking, several MCP servers in development, keeping explicit control of parameters and constraints and verifying live behaviour before shipping. I built and run a local LLM system on my own hardware — chat, vision, and voice — and integrated the ChatGPT API in production at P4P. I understand agent and tool patterns, prompt-driven workflows, and the practical quirks of LLM output because I debug them every day, and I take responsibility for code agents produce as if I typed it.</p>
			<p>The gaps, plainly. First, NestJS: my production TypeScript backend work is Express, not NestJS, and I will not claim otherwise — the patterns transfer, the framework specifics are a ramp. Second, SAML SSO: I have built authentication from scratch (2FA, JWT), but SAML specifically is not something I have shipped. Third, MongoDB and NoSQL generally: beyond Redis, my data work is relational. Fourth, healthcare and pharma: no HIPAA-regulated or clinical-trial software experience — my regulated-adjacent evidence is legal-sector sensitive data under strict handling protocols. Programming is language-agnostic to a point, senior fundamentals transfer, and AI tooling collapses ramp-up to weeks, not quarters; I teach myself new technology by building apps outside my comfort zone, which is how most of my stack was learned.</p>
			<p>At the end of the day, this role sits exactly where I already work: full-stack TypeScript product engineering on one side, LLM agents with real guardrails on the other, in a domain where data quality is not negotiable. I would welcome the chance to walk through past work — the user problems, the tradeoffs, and the decisions behind them.</p>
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
			<p class="insightrxSignoff">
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
.insightrxLetter {
	max-width: 44rem;
	line-height: 1.6;

	p {
		margin-bottom: 1rem;
	}

	.insightrxSignoff {
		margin-top: 2rem;
	}
}
</style>
