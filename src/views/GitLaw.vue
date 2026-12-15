<script lang="ts" setup>
import { useAppStore } from "@/store/app";
const appStore = useAppStore();
</script>
<template>
	<div class="gitlawContainer">
		<div class="pageTitle"><h1>Matt Ryan — Cover Letter for GitLaw</h1></div>
		<div class="pageContent gitlawLetter">
			<p>Dear GitLaw Team,</p>
			<p><strong>TL;DR:</strong></p>
			<p>Senior full-stack engineer with 12+ years of experience, applying for the Senior Full-stack Engineer (TypeScript) role. My most recent work was in the legal sector — a real-time telecom platform at eCustom — and my production stack is TypeScript across the board: React and Vue on the frontend, Node and Express on the backend, PostgreSQL and MySQL underneath, REST APIs throughout, working in Agile teams with event-driven architecture where the problem calls for it. I direct AI agents daily and run a self-hosted local LLM system, so an AI agent for contracts is a product shape I understand from both sides. Gaps, plainly: Next.js is familiar rather than production-deep, NestJS specifically (Express is my production Node framework), Elasticsearch, GCP, and Kubernetes. Based in St. Catharines, Ontario, Canada, fully remote.</p>
			<p><strong>Full Version:</strong></p>
			<p>Legal software is where I most recently worked, and it is a domain I respect. At eCustom, in the legal sector, I built the frontend and API architecture for a real-time telecom platform — browser dialer, agent queues, live diagnostics over custom WebSockets — with 2FA and JWT authentication built from scratch and Git Flow introduced. Sensitive client data, auditability, and correctness were not nice-to-haves there; they were the job. GitLaw&#x27;s shape — draft, review, redline, and sign in one place, with an AI agent doing real work on real agreements — is exactly the kind of product where that discipline matters, and where my experience transfers directly.</p>
			<p>The stack matches well. TypeScript is my core language across frontend and backend: React and Vue in production, Node and Express services, PostgreSQL and MySQL with schema design and migrations, and REST APIs everywhere — at P4P, in the moving industry, I worked across countless third-party API integrations and built a separate PHP 7 bridge server so a legacy system could use modern APIs; voice there ran on SIP directly, with Twilio only for phone-line testing and SMS/MMS. At Equate Media I built async report processing with RabbitMQ, lead caching with Redis, and live-call review over WebRTC — event-driven patterns are part of how I build, not a buzzword. I work in Agile teams, write tests, review code, and keep CI/CD boring and reliable. Design collaboration is also a genuine strength: I went to school for design — Niagara College, New Media Web Design — ran a design-focused agency, MJR Solutions, for years, and Figma, design systems, and WCAG accessibility are part of how I build.</p>
			<p>AI is daily practice, not a hobby line. I oversee multiple AI agents performing tasks with Grok Build (Cursor) and Claude, keep explicit control of parameters and constraints, verify live behaviour before shipping, and I am building a local AI/LLM system — self-hosted chat, vision, and voice on my own hardware. For a product that is itself an AI agent, that firsthand sense of where agents are strong, where they fail, and what guardrails they need is directly relevant.</p>
			<p>The gaps, plainly. Next.js is familiar, not production-deep — my React is production, the SSR framework layer is the ramp. NestJS specifically I have not shipped; Express is my production Node framework, and Nest&#x27;s structure is a known quantity to learn. Elasticsearch, GCP, and Kubernetes are gaps — AWS and Docker are my production cloud. On DDD, honestly: I model domains carefully and have worked in domain-heavy systems, but I would not claim formal DDD practice. What closes gaps like these: programming is language-agnostic to a point, senior fundamentals transfer, and AI tooling collapses ramp-up to weeks, not quarters. I teach myself new technology by building apps outside my comfort zone, which is how most of my stack was learned.</p>
			<p>At the end of the day: a senior TypeScript engineer with legal-sector production experience, end-to-end ownership, and daily AI-agent practice, applying to build the AI agent for contracts. I would welcome the chance to talk through past work and the decisions behind it.</p>
			<p>Thanks for your time and consideration,
Matthew (Matt) Ryan
St. Catharines, ON | (905) 327-1596
GitHub: https://github.com/mryan-code | LinkedIn: https://www.linkedin.com/in/matthew-ryan-32179b305 | Portfolio: https://vue-alpha-gray.vercel.app/</p>
			<p>One note about this page itself: it&#x27;s part of my portfolio site, which I designed and built with Vue 3 and TypeScript and deploy through Vercel — this page is a route I added for this application. The site is honestly more complex than a portfolio needs to be, with an Express backend and user authentication, because it didn&#x27;t start as a portfolio. It began as the web application for a local LLM system I built on a Python/Node stack, and it grew from there. The next version of that system is the LLM hub I&#x27;m building now.</p>
			<p>My resume: <a href="https://vue-alpha-gray.vercel.app/resume" target="_blank" rel="noopener">https://vue-alpha-gray.vercel.app/resume</a></p>
			<p class="gitlawSignoff">Matthew (Matt) Ryan<br />St. Catharines, ON | (905) 327-1596<br /><a href="https://github.com/mryan-code" target="_blank" rel="noopener">GitHub Profile</a> | <a href="https://www.linkedin.com/in/matthew-ryan-32179b305" target="_blank" rel="noopener">LinkedIn Profile</a> | <a href="https://vue-alpha-gray.vercel.app/" target="_blank" rel="noopener">Portfolio</a></p>
		</div>
	</div>
</template>
<style lang="scss" scoped>
.gitlawLetter { max-width: 44rem; line-height: 1.6; p { margin-bottom: 1rem; } .gitlawSignoff { margin-top: 2rem; } }
</style>
