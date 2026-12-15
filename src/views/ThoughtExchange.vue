<script lang="ts" setup>
import { useAppStore } from "@/store/app";

const appStore = useAppStore();
</script>

<template>
	<div class="thoughtexchangeContainer">
		<div class="pageTitle">
			<h1>Matt Ryan — Cover Letter for ThoughtExchange</h1>
		</div>
		<div class="pageContent thoughtexchangeLetter">
			<p>Dear ThoughtExchange Team,</p>
			<p><strong>TL;DR:</strong></p>
			<p>Software engineer with 12+ years of experience, applying for the Intermediate Software Developer role. My production work is end-to-end feature ownership in TypeScript — React, Vue, and Node — with relational data depth in PostgreSQL and MySQL, automated tests, close Product and Design collaboration from my design-focused agency years, and daily AI-agent work with a self-hosted local LLM system. On the title, honestly: my experience is senior, and I am applying anyway because the company, the K12 community mission, and the ownership scope are what I want — no ego about the label. Gaps, plainly: .NET/C# is not my stack (TypeScript is my lane), SQL Server specifically (PostgreSQL/MySQL are mine), Azure (AWS is my production cloud), and Flutter. Based in St. Catharines, Ontario, Canada, remote-first.</p>
			<p><strong>Full Version:</strong></p>
			<p>The title question first, since it is the obvious one. Twelve-plus years in, most recently building a real-time telecom platform in the legal sector, I am not an intermediate developer by experience. I am applying because the role as described — own features and small-to-medium projects from idea through production, be the technical owner, work closely with Product and Design, mentor, keep quality high — is the work I actually like doing, and ThoughtExchange is a company I want to do it for. Helping school communities actually hear each other, with AI turning thousands of voices into something leaders can act on, is a mission with a real human payoff. If the scope grows, I grow with it; if it stays at this level, I will still ship well and help the team around me. The label on the role does not bother me.</p>
			<p>The ownership shape matches how I already work. At eCustom I built the frontend and API architecture for a real-time telecom platform — browser dialer, agent queues, live diagnostics over custom WebSockets — with 2FA and JWT authentication from scratch and Git Flow introduced, taking features from spec through production and owning correctness, performance, and security. At P4P, in the moving industry, I worked across countless third-party API integrations and built a separate PHP 7 bridge server so a legacy system could use modern APIs; voice there ran on SIP directly, with Twilio only for phone-line testing and SMS/MMS. At Equate Media I built async report processing with RabbitMQ, lead caching with Redis, and live-call review over WebRTC. Scoping, estimating, communicating risks early, and debugging unfamiliar parts of a codebase are normal days for me, not exceptions.</p>
			<p>Design collaboration is a genuine strength, not a line on a resume. I went to school for design — Niagara College, New Media Web Design — and ran a design-focused agency, MJR Solutions, for years, building countless client sites. Figma, design systems, reusable components, and WCAG accessibility are part of how I build; accessibility especially is, to me, very crucial to developing a quality app — which matters for a platform serving whole school communities. I also work agent-first every day: I oversee multiple AI agents performing tasks with Grok Build (Cursor) and Claude, keep explicit control of parameters, verify live behaviour before shipping, and run a self-hosted local LLM system — chat, vision, and voice — on my own hardware. For an AI platform, that daily practice is directly relevant.</p>
			<p>The gaps, plainly. .NET and C# are not my stack; TypeScript is the core language I would bring, and it is one your teams use. SQL Server specifically I have not shipped on — my relational depth is PostgreSQL and MySQL, schema design, querying, and performance included, and that transfers. Azure is a gap; AWS and Docker are my production cloud. Flutter I have not used. What closes gaps like these: programming is language-agnostic to a point, senior fundamentals transfer, and AI tooling collapses ramp-up to weeks, not quarters. I teach myself new technology by building apps outside my comfort zone, which is how most of my stack was learned.</p>
			<p>At the end of the day: an experienced TypeScript engineer who owns features end to end, collaborates well with Product and Design, tests what he ships, mentors without ego, and wants this mission. I understand review begins in January — no rush on my end, and I would welcome the chance to talk through past work and the decisions behind it.</p>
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
			<p class="thoughtexchangeSignoff">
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
.thoughtexchangeLetter {
	max-width: 44rem;
	line-height: 1.6;

	p {
		margin-bottom: 1rem;
	}

	.thoughtexchangeSignoff {
		margin-top: 2rem;
	}
}
</style>
