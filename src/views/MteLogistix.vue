<script lang="ts" setup>
import { useAppStore } from "@/store/app";

const appStore = useAppStore();
</script>

<template>
	<div class="mteLogistixContainer">
		<div class="pageTitle">
			<h1>Matt Ryan — Cover Letter for MTE Logistix</h1>
		</div>
		<div class="pageContent mteLogistixLetter">
			<p>Dear MTE Logistix Team,</p>
			<p><strong>TL;DR:</strong></p>
			<p>Senior full stack developer with 12+ years of experience, applying for the Senior Full Stack Developer role. TypeScript with React, Vue, and Node.js is my daily stack (6 years of each professionally), and the core of this job — integrations between systems, replacing legacy platforms, internal dashboards, and practical AI workflows — is the work I have already done: countless REST API integrations at P4P in the moving industry, real-time operational dashboards and queues at eCustom, and AI agents I direct and verify daily. I have also stood on production floors myself, at Elmwood Kitchens and Maplecraft Doors, so operations reality is not abstract to me. The gap, plainly: I have no warehouse management, transportation management, or ERP platform experience — what I bring is the integration and application layer that connects those systems. Based in St. Catharines, Ontario, remote, and open to travel to Alberta.</p>
			<p><strong>Full Version:</strong></p>
			<p>Integrations are where I have spent much of my career. At P4P, in the moving industry — logistics-adjacent in the ways that matter: scheduling, carriers, customers, and systems that all have to agree with each other — I worked across countless third-party REST API integrations, including bridging a legacy PHP 5.3 platform to a separate PHP 7 microservice over cURL when a vendor library needed a newer runtime than the legacy system could offer. Voice there ran on SIP directly, with Twilio used only for phone-line testing and SMS/MMS. That pattern — old system, new system, and a clean, auditable boundary between them — is exactly what a WMS migration and a web of client, carrier, dock scheduling, maintenance, and accounting integrations calls for. I would rather build that boundary properly once than patch around it for years.</p>
			<p>On the application side, at eCustom in the legal sector I set frontend and API architecture for a real-time telecom platform, built the browser dialer, agent queues, and live diagnostics over custom WebSockets, built 2FA and JWT authentication from scratch, and introduced Git Flow. At Equate Media I built interactive reporting dashboards and advanced filtering over complex operational datasets, with reusable components standardizing the patterns other people built on. Internal tools for operations teams — the screens people stare at all day, where a wrong state means a real-world mistake — are my home territory, and I build them with strong SQL underneath and automated tests around them.</p>
			<p>The AI part of this posting describes how I already work. I direct AI agents daily — Grok Build (Cursor) as my daily driver for complex work, Claude for architecture thinking, several MCP servers in development — and I built and run a self-hosted local LLM system, which keeps me honest about what AI tooling does well and where it needs a senior engineer holding the bar. I remain accountable for code I ship, AI-generated or not: I verify live behaviour before anything goes out, and I would bring that same discipline to AI-enabled workflows for reporting, scheduling, and exception management, where outputs have to be accurate and auditable before operations teams can trust them.</p>
			<p>I also know the floor this software serves. Earlier in my career I worked at Elmwood Kitchens surfacing cabinet doors and building custom units, then at Maplecraft Doors, and rust-proofing car parts before that. When an operations team says a screen does not match how the work actually flows, I understand that complaint from the receiving end, and I build accordingly.</p>
			<p>The gaps, plainly. First, warehouse management, transportation management, and ERP systems: I have not worked inside those platforms, and I will not claim otherwise. What transfers is the layer around them — REST integrations, data pipelines and KPI reporting, legacy replacement, and dashboards — plus senior fundamentals and a habit of teaching myself new technology by building with it; AI tooling collapses that ramp-up to weeks, not quarters. Second, Python is working-level for me — scripting, data processing, and self-taught automation — not a primary language. Third, Next.js is familiar territory rather than deep; React, Vue, and Node are where my production years are.</p>
			<p>At the end of the day, this is the combination I want: a company modernizing how it operates, a senior role with real ownership from requirements through production support, and software that makes physical operations run better. I would welcome the chance to walk through past work — the integrations, the tradeoffs, and the decisions behind them.</p>
			<p>One note about this page itself: it&#x27;s part of my portfolio site, which I designed and built with Vue 3 and TypeScript and deploy through Vercel — this page is a route I added for this application. The site is honestly more complex than a portfolio needs to be, with an Express backend and user authentication, because it didn&#x27;t start as a portfolio. It began as the web application for a local LLM system I built on a Python/Node stack, and it grew from there. The next version of that system is the LLM hub I&#x27;m building now.</p>
			<p>
				My resume:
				<a href="https://vue-alpha-gray.vercel.app/resume" target="_blank" rel="noopener"
					>https://vue-alpha-gray.vercel.app/resume</a
				>
			</p>
			<p>Thanks for your time and consideration,</p>

			<p class="mteLogistixSignoff">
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
.mteLogistixLetter {
	max-width: 44rem;
	line-height: 1.6;

	p {
		margin-bottom: 1rem;
	}

	.mteLogistixSignoff {
		margin-top: 2rem;
	}
}
</style>
