<script lang="ts" setup>
import { useAppStore } from "@/store/app";

const appStore = useAppStore();
</script>

<template>
	<div class="fullscriptContainer">
		<div class="pageTitle">
			<h1>Matt Ryan — Cover Letter for Fullscript</h1>
		</div>
		<div class="pageContent fullscriptLetter">
			<p>Dear Fullscript Team,</p>
			<p><strong>TL;DR:</strong></p>
			<p>Senior full-stack Software Engineer with 12+ years of experience, applying for the Senior Developer, Fullstack - Platform Ecosystem role. I own features end to end on integration-heavy platforms: a real-time telecom platform and browser dialer with custom WebSockets and a 2FA/JWT auth system at eCustom, and roughly 100 third-party API integrations at P4P, where voice ran over SIP directly, Twilio handled phone-line testing and SMS/MMS, and the ChatGPT API shipped live. My production stack, plainly, is TypeScript with Node.js, React, and Vue.js (6 years each), plus PHP, PostgreSQL/MySQL, AWS, and Docker — I do not claim Ruby, and I do not claim EHR or HIPAA-regulated healthcare experience; the honest adjacent is sensitive-data work for legal-sector and moving-industry clients at P4P. The AI/MCP bonus is a direct match: I build and run several MCP tool servers, and I work agent-first daily with Grok Build (Cursor), Claude, and multiple AI agents under explicit constraints. Niagara College diploma in New Media Web Design (2013), no university degree. Based in St. Catharines, Ontario.</p>
			<p><strong>Full Version:</strong></p>
			<p>What draws me to Fullscript's Platform Ecosystem work is the combination of end-to-end ownership and integration depth. A health-tech platform lives or dies on how reliably it connects to the systems around it — EHR integrations included — and on whether a senior engineer can take an ambiguous problem from discovery through design, build, release, and the production behaviour that follows. That is the shape of work I have done for most of my career: platform features where the hard part is state, identity, data flow, and failure handling across systems I do not control. My design background helps too — a Niagara College diploma in New Media Web Design (2013) and design-focused agency work at MJR Solutions mean I treat the user-facing surface and the platform underneath as one system.</p>
			<p>Most recently at eCustom, on a small, fast-moving team, I built a real-time telecom platform and browser dialer end to end — full call controls, agent queues, and live diagnostics over custom WebSockets, with a two-factor authentication (2FA) and JWT auth system built from scratch. Before that, at P4P, I worked on an integration-heavy PHP platform spanning roughly 100 third-party APIs, including Google Maps/Places, SendGrid, HubSpot, Pusher, and the ChatGPT API in live production workflows; voice ran over SIP directly, and Twilio handled phone-line testing and SMS/MMS. That P4P work served legal-sector and moving-industry clients, so handling very sensitive data under strict protocols is familiar ground for me — I will not dress that up as EHR or HIPAA experience, because it is not, but it is real production experience where data-handling mistakes had real consequences.</p>
			<p>The AI workflows and MCP bonus in your posting is where I am strongest relative to most applicants. I build and run several MCP tool servers in my own development setup, so MCP is something I operate, not something I have only read about. AI-first is already how I work: Grok Build (Cursor) is my daily driver for complex work, Claude handles architecture-level thinking, VS Code + Copilot covers lighter tasks, and I direct multiple AI agents performing tasks while keeping explicit control over parameters and constraints, then review, debug, and own everything that ships. I also designed and operate a self-hosted local LLM stack (chat, vision, and voice) for personal projects. Bringing that into a platform ecosystem is exactly the leverage I like creating.</p>
			<p>The gaps, plainly, so there are no surprises. I have no Ruby experience and no EHR or HIPAA-regulated healthcare experience, and I will not claim otherwise; my production depth is TypeScript/Node, React, Vue, and PHP. What transfers is the senior fundamentals underneath: API and integration design, auth, real-time systems, data modelling, and shipping safely in sensitive-data environments. Programming is language-agnostic to a point, and with AI-assisted learning the ramp-up collapses to weeks, not quarters — I teach myself new technology by building a working app outside my comfort zone, and that is how I would close a Ruby or EHR-domain gap, with the honesty to say what I have and have not done until then. I have a diploma, not a university degree; the 12+ years since have been spent shipping production systems.</p>
			<p>One note about this page itself: it's part of my portfolio site, which I designed and built with Vue 3 and TypeScript and deploy through Vercel — this page is a route I added for this application. The site is honestly more complex than a portfolio needs to be, with an Express backend and user authentication, because it didn't start as a portfolio. It began as the web application for a local LLM system I built on a Python/Node stack, and it grew from there. The next version of that system is the LLM hub I'm building now.</p>

			<p>
				My resume:
				<a href="https://vue-alpha-gray.vercel.app/resume" target="_blank" rel="noopener"
					>https://vue-alpha-gray.vercel.app/resume</a
				>
			</p>

			<p>Thanks for your time and consideration,</p>

			<p class="fullscriptSignoff">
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
.fullscriptLetter {
	max-width: 44rem;
	line-height: 1.6;

	p {
		margin-bottom: 1rem;
	}

	.fullscriptSignoff {
		margin-top: 2rem;
	}
}
</style>
