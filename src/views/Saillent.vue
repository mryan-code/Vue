<script lang="ts" setup>
import { useAppStore } from "@/store/app";

const appStore = useAppStore();
</script>

<template>
	<div class="saillentContainer">
		<div class="pageTitle">
			<h1>Matt Ryan — Cover Letter for SAILLENT</h1>
		</div>
		<div class="pageContent saillentLetter">
			<p>Dear SAILLENT Team,</p>
			<p><strong>TL;DR:</strong></p>
			<p>Frontend Engineer with 12+ years of experience, applying for the Frontend Engineer, Dashboard &amp; Observability role. My production front end is React/TypeScript (6 years of React, 6 years of Vue.js, 6 years of Node.js), and the through-line of my career is making real-time systems visible: a telecom platform and browser dialer with custom WebSockets, agent queues, and live diagnostics at eCustom, and operational dashboards and reporting tools across eCustom, Equate Media, and P4P. ECharts data visualization is fresh, shipped work in my portfolio, accessibility (WCAG) is a design-engineering habit from a New Media Web Design diploma (2013) and six design-focused agency years at MJR Solutions, and I run several MCP tool servers daily — so the agent-activity world SAILLENT secures is one I already work inside. Plainly: no D3 in production and no Grafana/OpenTelemetry production experience; ECharts and real-time UI are my evidence. Cybersecurity homelab work since the BackTrack era, based in St. Catharines, Ontario (EST).</p>
			<p><strong>Full Version:</strong></p>
			<p>What draws me to SAILLENT is the exact frontend problem your posting describes: AI runtime security only works if security and engineering teams can see it — agent activity, policy decisions, and audit trails rendered fast enough and clearly enough to investigate under pressure. That means dense, stateful screens fed by real-time telemetry, where filtering, drill-down, and legibility are the product, not decoration. It is the kind of interface I have spent my career building, and senior frontend judgment is what decides whether it holds up: what to stream versus poll, what to render versus virtualize, how to keep complex state predictable as event volume grows, and how to make a policy decision explainable at a glance.</p>
			<p>Most recently at eCustom, on a small, fast-moving team, I built a real-time telecom platform and browser dialer end to end — full call controls, agent queues, and live diagnostics over custom WebSockets, operational dashboards for call metrics and team performance, and a two-factor authentication (2FA) and JWT auth system built from scratch, which is where my RBAC-adjacent auth experience comes from. At Equate Media I built interactive reporting dashboards with advanced filtering over complex telecom datasets, delivered live updates over WebSockets, and added WebRTC so admins and QA could listen in on live calls. Before that, at P4P, I worked on an integration-heavy platform spanning roughly 100 third-party APIs for legal-sector and moving-industry clients, where handling sensitive data under strict protocols was everyday work; voice ran over SIP directly, and Twilio handled phone-line testing and SMS/MMS. I have a Niagara College diploma in New Media Web Design (2013) and no university degree; the 12+ years since have been spent shipping production systems, including six design-focused agency years at MJR Solutions — Figma to code, design systems and reusable components over one-off screens, and WCAG accessibility treated as crucial rather than a final checklist. ECharts is current: I just shipped data-visualization dashboards built on it to my own portfolio. And MCP is not abstract for me — I run several MCP tool servers in my daily development, mostly for frontend debugging plus Notion and Figma connections, working agent-first with Grok Build (Cursor) and Claude while keeping explicit control over parameters and constraints. Securing that layer is a problem I understand from the operator's side of the glass.</p>
			<p>The gaps, plainly, so there are no surprises. D3 is not something I have run in production — ECharts is my data-visualization evidence — and I have not operated Grafana or OpenTelemetry in production, nor shipped a SIEM; Next.js is Familiar rather than deep. What transfers is the senior fundamentals underneath: real-time stateful UI, dashboard and filtering-system design, auth, accessibility, and performance work in data-dense interfaces. Programming is language-agnostic to a point — senior fundamentals transfer, AI-assisted learning collapses the ramp-up to weeks rather than quarters, and I teach myself new technology by building a working app outside my comfort zone. That is how I would close a D3 or OpenTelemetry gap, with the honesty to say what I have and have not done until then. The security interest is long-standing — a cybersecurity homelab since the BackTrack era — and SAILLENT is where that interest and my frontend depth finally point at the same product.</p>
			<p>One note about this page itself: it's part of my portfolio site, which I designed and built with Vue 3 and TypeScript and deploy through Vercel — this page is a route I added for this application. The site is honestly more complex than a portfolio needs to be, with an Express backend and user authentication, because it didn't start as a portfolio. It began as the web application for a local LLM system I built on a Python/Node stack, and it grew from there. The next version of that system is the LLM hub I'm building now.</p>

			<p>
				My resume:
				<a href="https://vue-alpha-gray.vercel.app/resume" target="_blank" rel="noopener"
					>https://vue-alpha-gray.vercel.app/resume</a
				>
			</p>

			<p>Thanks for your time and consideration,</p>

			<p class="saillentSignoff">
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
.saillentLetter {
	max-width: 44rem;
	line-height: 1.6;

	p {
		margin-bottom: 1rem;
	}

	.saillentSignoff {
		margin-top: 2rem;
	}
}
</style>
