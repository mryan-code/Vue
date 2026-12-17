<script lang="ts" setup>
import CoverAddon from "@/components/CoverAddon.vue";
</script>
<template>
	<div class="upsunContainer">
		<div class="pageTitle"><h1>Matt Ryan — Cover Letter for Upsun</h1></div>
		<div class="pageContent coverLetter">
			<p>Dear Upsun Team,</p>
			<p><strong>TL;DR:</strong></p>
			<p>Senior full-stack engineer, 12+ years, applying for Software Engineer. My production core is TypeScript and Node.js building and consuming APIs, with relational databases, automated testing, AWS cloud environments, Docker, CI/CD, and daily AI-assisted engineering. At eCustom I owned frontend and API architecture for a real-time telecom platform with 2FA/JWT authentication built from scratch; at P4P I integrated countless third-party APIs and built a bridge server so a legacy system could use modern APIs. Based in St. Catharines, Ontario, Canada, available to start right away. Total annual compensation expectation: 110,000 CAD. Gap plainly: I do not have Go experience — TypeScript is my language for this role — details below.</p>
			<p><strong>Full Version:</strong></p>
			<p>Upsun is developer infrastructure: a cloud platform where other teams deploy and run their applications. That is the kind of product I want to build, because I live on the customer side of it every day — deploying through Vercel, running services on AWS ECS, keeping CI/CD boring and reliable, and operating my own local LLM infrastructure on my own hardware. Developer experience is not an abstraction to me; it is whether the deploy works at 2 a.m. and whether the error message tells you why.</p>
			<p>The engineering shape matches how I already work. At eCustom, in the legal sector, I owned frontend and API architecture for a real-time telecom platform — browser dialer, agent queues, live diagnostics over custom WebSockets — with 2FA and JWT authentication built from scratch, Git Flow introduced, and sensitive legal-sector data handled with least-privilege thinking. Identity, access, and security best practices were the job, not an afterthought. At P4P, in the moving industry, I integrated countless third-party APIs and built a separate PHP 7 bridge server so a legacy system could use modern APIs; voice there ran on SIP directly, with Twilio only for phone-line testing and SMS/MMS. Complex third-party integrations, provisioning-style workflows, and keeping old systems reliable while modernizing around them are familiar ground. At Equate Media I built async report processing with RabbitMQ, lead caching with Redis, and live-call review over WebRTC.</p>
			<p>On the stack: TypeScript and Node.js in production for six years each, REST API design and consumption throughout, PostgreSQL/MySQL schema design and migrations, AWS (ECS, S3, RDS, EC2), Docker, CI/CD, and automated testing with Jest, Cypress, and Playwright. I also work agent-first every day: I oversee multiple AI agents performing tasks with Grok Build (Cursor) and Claude, keep explicit control of parameters, verify live behaviour before shipping, and run a self-hosted local LLM system — chat, vision, and voice — on my own hardware. AI-assisted engineering is my daily practice, with the judgment about when not to trust it.</p>
			<CoverAddon />
		</div>
	</div>
</template>
