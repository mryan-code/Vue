<script lang="ts" setup>
import { useAppStore } from "@/store/app";
const appStore = useAppStore();
</script>
<template>
	<div class="synthiresContainer">
		<div class="pageTitle"><h1>Matt Ryan — Cover Letter for Synthires</h1></div>
		<div class="pageContent synthiresLetter">
			<p>Dear Synthires Team,</p>
			<p><strong>TL;DR:</strong></p>
			<p>Frontend engineer with 12+ years of experience applying for the Frontend Engineer AI research and evaluation role. My production stack is JavaScript and TypeScript with React and Vue, HTML and CSS, and design systems with WCAG accessibility — and evaluating AI output is already my daily work: I direct multiple AI agents, review what they produce critically, verify live behaviour before anything ships, and stay accountable for the result. I use Claude daily and Google Workspace (Docs, Sheets) regularly. Gaps, plainly: my credential is a Niagara College diploma (New Media Web Design, 2013), not a bachelor&#x27;s degree — the equivalent is 12+ years of production experience; Claude Cowork specifically is not something I have used, though Claude itself is daily practice; and I do not currently hold a paid Microsoft 365 subscription. Based in St. Catharines, Ontario, Canada, fully remote, available for ad hoc contractor work.</p>
			<p><strong>Full Version:</strong></p>
			<p>Frontend depth is the core of my career. TypeScript is my main language across frontend and backend: React and Vue in production, Node and Express services, and countless REST API integrations. Most recently at eCustom, in the legal sector, I built the frontend and API architecture for a real-time telecom platform — browser dialer, agent queues, live diagnostics over custom WebSockets. Before that, design was the job: I went to school for it, ran a design-focused agency, MJR Solutions, for years, and Figma, design systems, responsive design, and WCAG accessibility are part of how I build. When I review a frontend output, I am checking correctness, usability, accessibility, and whether a real person can actually complete the workflow — not just whether the code compiles.</p>
			<p>Evaluating AI-generated work is not a new skill I would be picking up for this role; it is how I already work. I oversee multiple AI agents performing tasks with Grok Build (Cursor) and Claude, keep explicit control of parameters and constraints, read and verify what the agents produce, and reject or rework output that is plausible-looking but wrong. I am also building a local AI/LLM system — self-hosted chat, vision, and voice on my own hardware — so I have a firsthand sense of where models are strong, where they fail, and what structured, actionable feedback looks like. Documentation is part of that habit: specs, reasoning, and observations written clearly enough that someone else can act on them.</p>
			<p>On tools: Claude is daily practice for architecture thinking and review, and Google Workspace — Docs and Sheets especially — is where my resumes, cover letters, and working documents live. I am comfortable demonstrating AI-assisted workflows with productivity applications and explaining my reasoning as I go.</p>
			<p>The gaps, plainly, so there are no surprises. First, education: the posting asks for a bachelor&#x27;s degree. I have a diploma from Niagara College in New Media Web Design (2013) and 12+ years of professional experience since — I would ask that the experience be weighed as the equivalent. Second, Claude Cowork specifically: I have not used it. Claude itself, yes, daily; Cowork would be a ramp, and I learn tools by building with them. Third, Microsoft 365: I do not currently hold a paid subscription, and I am not going to claim otherwise. If the engagement moves forward and the work is real, that is a conversation we can have — but I will not promise to buy a subscription on speculation. Angular, for completeness, is not in my stack; React and Vue are my production frameworks.</p>
			<p>At the end of the day: a senior frontend engineer who already spends his days directing AI agents and critically evaluating their output, applying to do that evaluation work properly, with structured feedback. I would welcome the chance to talk through past work and how I judge AI-generated frontend output.</p>
			<p>Thanks for your time and consideration,
Matthew (Matt) Ryan
St. Catharines, ON | (905) 327-1596
GitHub: https://github.com/mryan-code | LinkedIn: https://www.linkedin.com/in/matthew-ryan-32179b305 | Portfolio: https://vue-alpha-gray.vercel.app/</p>
			<p>One note about this page itself: it&#x27;s part of my portfolio site, which I designed and built with Vue 3 and TypeScript and deploy through Vercel — this page is a route I added for this application. The site is honestly more complex than a portfolio needs to be, with an Express backend and user authentication, because it didn&#x27;t start as a portfolio. It began as the web application for a local LLM system I built on a Python/Node stack, and it grew from there. The next version of that system is the LLM hub I&#x27;m building now.</p>
			<p>My resume: <a href="https://vue-alpha-gray.vercel.app/resume" target="_blank" rel="noopener">https://vue-alpha-gray.vercel.app/resume</a></p>
			<p class="synthiresSignoff">Matthew (Matt) Ryan<br />St. Catharines, ON | (905) 327-1596<br /><a href="https://github.com/mryan-code" target="_blank" rel="noopener">GitHub Profile</a> | <a href="https://www.linkedin.com/in/matthew-ryan-32179b305" target="_blank" rel="noopener">LinkedIn Profile</a> | <a href="https://vue-alpha-gray.vercel.app/" target="_blank" rel="noopener">Portfolio</a></p>
		</div>
	</div>
</template>
<style lang="scss" scoped>
.synthiresLetter { max-width: 44rem; line-height: 1.6; p { margin-bottom: 1rem; } .synthiresSignoff { margin-top: 2rem; } }
</style>
