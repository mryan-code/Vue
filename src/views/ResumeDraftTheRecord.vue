<script lang="ts" setup>
import { useAppStore } from "@/store/app";

const appStore = useAppStore();
</script>

<template>
	<div class="resumeContainer">
		<div class="pageTitle">
			<h1>Matthew Ryan</h1>
			<p class="resumeHeadline">
				Full-Stack Engineer — TypeScript/React · Realtime Collaboration · Legal Tech &amp; ML
				Product Surfaces
			</p>
			<p class="resumeContact">
				St. Catharines, Ontario, Canada<br />
				(905) 327-1596 | <a href="mailto:coded.cortex@gmail.com">coded.cortex@gmail.com</a><br />
				<a href="https://github.com/mryan-code" target="_blank" rel="noopener">GitHub</a> |
				<a href="https://www.linkedin.com/in/matthew-ryan-32179b305" target="_blank" rel="noopener">LinkedIn</a> |
				<a href="https://vue-alpha-gray.vercel.app/" target="_blank" rel="noopener">Portfolio</a> |
				<a href="/drafttherecord">Cover Letter</a>
			</p>
			<p class="resumeDownloadWrapper">
				<a class="resumeDownload" href="/MRyan-Resume-DraftTheRecord.pdf" download
					>Download Resume (PDF)</a
				>
			</p>
		</div>
		<div class="pageContent resumeBody">
			<h2>Professional Summary</h2>
			<p>
				Senior full-stack engineer with 12+ years building production web applications end to end —
				TypeScript, React, Vue.js, and Node.js (6 years each professionally), backend APIs and data
				models, and realtime systems over custom WebSockets. Most recently in the legal sector at
				eCustom, I architected a real-time telecom platform with a browser dialer, agent queues,
				and live diagnostics, handling very sensitive data under strict protocols. Earlier:
				asynchronous processing with RabbitMQ and Redis and live-call review over WebRTC at Equate
				Media, countless third-party API integrations at P4P, and six design-focused agency years
				at MJR Solutions — Figma-to-code, design systems, and WCAG accessibility shape my UI work
				from the start. I direct multiple AI agents daily (Grok Build (Cursor), Claude), have
				several MCP servers in development, and run a self-hosted local LLM system; I integrate ML
				capabilities into product surfaces and verify everything that ships.
			</p>

			<h2>Relevant Experience</h2>
			<h3>Software Engineer — eCustom Solutions (legal sector)</h3>
			<p>
				White-label telecom platform and real-time browser dialer (Vue.js, Node.js, Twilio): full
				call controls, agent queues, live diagnostics over custom WebSockets, 2FA/JWT
				authentication built from scratch, frontend and API architecture designed for future
				desktop and mobile apps, media pipeline on AWS S3 and MediaConvert for call recordings.
			</p>
			<h3>Software Engineer — Equate Media</h3>
			<p>
				Interactive reporting dashboards over complex datasets (Node.js, Vue.js, TypeScript),
				asynchronous report processing through RabbitMQ queues, Redis caching for high-volume
				reporting, realtime updates over WebSockets, and WebRTC live-call review for admins and QA.
			</p>
			<h3>Software Engineer — P4P Marketing</h3>
			<p>
				Full-stack applications and countless third-party REST API integrations, including a
				dedicated PHP 7 bridge server connecting a legacy PHP 5.3 platform to Twilio, secure client
				portals, and ChatGPT API integration into production workflows.
			</p>
			<h3>Senior Web Developer &amp; Owner — MJR Solutions</h3>
			<p>
				Six years of design-focused agency work: custom web applications, WordPress themes and
				plugins from scratch, responsive accessible interfaces, complete project lifecycles from
				requirements through deployment.
			</p>

			<h2>Education</h2>
			<p>Niagara College — New Media Web Design diploma, 2013.</p>

			<p class="resumeDownloadWrapper">
				<a class="resumeDownload" href="/MRyan-Resume-DraftTheRecord.pdf" download
					>Download Resume (PDF)</a
				>
			</p>
			<p>
				Cover letter:
				<a href="https://vue-alpha-gray.vercel.app/drafttherecord"
					>https://vue-alpha-gray.vercel.app/drafttherecord</a
				>
			</p>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.resumeHeadline {
	font-size: 1.25rem;
	margin-bottom: 0.5rem;
}

.resumeContact {
	line-height: 1.6;
}

.resumeBody {
	max-width: 48rem;
	line-height: 1.6;

	h2 {
		margin-top: 2rem;
		margin-bottom: 0.75rem;
	}

	h3 {
		margin-top: 1.5rem;
		margin-bottom: 0.25rem;
	}

	p {
		margin-bottom: 1rem;
	}
}

.resumeDownloadWrapper {
	margin-top: 1rem;
	margin-bottom: 1rem;
}

.resumeDownload {
	display: inline-block;
	background-color: var(--secondary);
	color: var(--secondary-text);
	border: 1px solid var(--secondary-accent);
	box-shadow: var(--secondary-inner-shadow);
	text-shadow: var(--secondary-text-shadow);
	transition: all var(--duration) var(--function);
	cursor: pointer;
	padding: calc(var(--padding) / 2) calc(var(--padding) * 2);
	border-radius: var(--radius);
	text-decoration: none;
	font-weight: bold;
}
</style>
