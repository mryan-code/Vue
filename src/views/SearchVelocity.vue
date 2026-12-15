<script lang="ts" setup>
import { useAppStore } from "@/store/app";
import CoverAddon from "@/components/CoverAddon.vue";
const appStore = useAppStore();
</script>
<template>
	<div class="searchvelocityContainer">
		<div class="pageTitle"><h1>Matt Ryan — Cover Letter for SearchVelocity</h1></div>
		<div class="pageContent coverLetter">
			<p>Dear SearchVelocity Team,</p>
			<p><strong>TL;DR:</strong></p>
			<p>You said delete the canned cover letter and tell you why I&#x27;m perfect, so here it is plainly. Senior full-stack engineer, 12+ years, whose whole career is building commercial applications from scratch for clients: ran my own design-focused agency building client sites, then real-time platforms in legal and moving-industry businesses. Production stack is exactly your posting — Node and React with TypeScript and JavaScript, HTML5/CSS3, MySQL and PostgreSQL, REST APIs throughout, unit tests, AWS, Agile teams, Mac/Unix daily. Based in St. Catharines, Ontario, working remote — a clean fit for a remote role. Two honest notes: no bachelor&#x27;s degree (Niagara College diploma plus 12+ years equivalent experience), and I&#x27;d appreciate the salary range for the role so we know we&#x27;re aligned before anyone&#x27;s time is spent.</p>
			<p><strong>Full Version:</strong></p>
			<p>Building from scratch is not a preference for me, it&#x27;s the pattern of my career. Even earlier, I ran my own agency building client sites — MJR Solutions, design-focused, countless client projects owned end to end, from first conversation through design, build, and launch. At eCustom, in the legal sector, I built the frontend and API architecture for a real-time telecom platform — browser dialer, agent queues, live diagnostics over custom WebSockets — with 2FA and JWT authentication built from scratch and Git Flow introduced. At P4P, in the moving industry, I worked across countless third-party API integrations and built a separate PHP 7 bridge server so a legacy system could use modern APIs; voice there ran on SIP directly, with Twilio only for phone-line testing and SMS/MMS. Client contact, estimates, risks called early, delivery owned — that&#x27;s the job I&#x27;ve been doing.</p>
			<p>The stack matches line for line. Node and Express services, React and Vue in production, TypeScript and JavaScript as core languages, HTML5/CSS3 with responsive design and WCAG accessibility treated as crucial, MySQL and PostgreSQL with schema design and migrations, REST APIs everywhere, Jest/Cypress/Playwright testing, Docker and AWS (RDS, ECS, S3) in production, CI/CD kept boring and reliable. Cross-browser and cross-platform issues are familiar territory from agency years. I went to school for design — Niagara College, New Media Web Design — so working with creative talent and turning designs into functional apps is a strength, not a handoff. I also direct AI agents daily with Grok Build (Cursor) and Claude and run a self-hosted local LLM system, so latest toolsets is where I already live.</p>
			<p>Remote fit is straightforward: I&#x27;m based in St. Catharines, Ontario, set up for remote work, and available to start right away. My salary expectation is 130,000, and I&#x27;d appreciate knowing the range approved for this role — and the client&#x27;s name, if it&#x27;s shareable at this stage — so we can confirm alignment early.</p>
			<p>The one gap, plainly: no bachelor&#x27;s degree. Niagara College diploma, 2013, and 12+ years of production work since — equivalent experience in the truest sense, including senior architecture ownership. Everything else on your list is production-proven.</p>
			<p>At the end of the day: a senior Node/React engineer who builds products from scratch, owns client delivery, and ships. That&#x27;s why I&#x27;m perfect for this one. I would welcome the chance to talk through past work and the decisions behind it.</p>
			<CoverAddon />
		</div>
	</div>
</template>
