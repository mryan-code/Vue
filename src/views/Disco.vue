<script lang="ts" setup>
import { useAppStore } from "@/store/app";

const appStore = useAppStore();
</script>

<template>
	<div class="discoContainer">
		<div class="pageTitle">
			<h1>Matt Ryan — Cover Letter for Disco</h1>
		</div>
		<div class="pageContent discoLetter">
			<p>Hi Disco team,</p>

			<p>
				I'm a Senior Software Engineer in St. Catharines, Ontario, with 12+ years building web
				products end to end — mostly TypeScript, React and Node.js. I'm applying for the Software
				Developer role, and the posting read like the way I already work: own a feature from the
				idea through to production, stay close to product and design, and let customer feedback
				decide what happens next.
			</p>

			<p>
				Most recently I owned a real-time telecom platform at eCustom Solutions end to end,
				including the authentication system and a dynamic, database-driven form builder I
				remodelled as a dependency graph so non-technical staff could change complex forms
				safely. Before that, at P4P, I integrated around a hundred third-party APIs and built
				the reporting and testing systems around them. I started out running my own small
				agency, MJR Solutions, where the work was design-led — I have a diploma in New Media
				Web Design, I've worked directly with UX designers and researchers for years, and I
				treat accessibility as a core part of building a quality product, not an afterthought.
			</p>

			<p>
				The AI side of Disco is the other reason I applied. I integrated the ChatGPT API into
				production workflows at P4P, I build and run my own self-hosted LLM infrastructure
				(chat, vision and voice) as a personal project, and AI agents are part of my daily
				development workflow — I direct several of them through Cursor and Claude, with MCP
				tool servers I built myself. A product that puts learning, community and AI agents
				together is exactly the kind of thing I want to be building.
			</p>

			<p>
				One note about this page itself: it's part of my portfolio site, which I designed and
				built with Vue 3 and TypeScript and deploy through Vercel — this page is a route I
				added for this application. The site is honestly more complex than a portfolio needs
				to be, with an Express backend and user authentication, because it didn't start as a
				portfolio. It began as the web application for a local LLM system I built on a
				Python/Node stack, and it grew from there. The next version of that system is the LLM
				hub I'm building now.
			</p>

			<p>
				Thanks for your time and consideration. I'm happy to talk whenever it works for you.
			</p>

			<p class="discoSignoff">
				Matthew (Matt) Ryan<br />
				St. Catharines, ON | (905) 327-1596<br />
				<a href="https://github.com/mryan-code" target="_blank" rel="noopener">GitHub</a> |
				<a href="https://www.linkedin.com/in/matthew-ryan-32179b305" target="_blank" rel="noopener">LinkedIn</a> |
				<a href="https://vue-alpha-gray.vercel.app/" target="_blank" rel="noopener">Portfolio</a>
			</p>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.discoLetter {
	max-width: 44rem;
	line-height: 1.6;

	p {
		margin-bottom: 1rem;
	}

	.discoSignoff {
		margin-top: 2rem;
	}
}
</style>
