<script lang="ts" setup>
import { useAppStore } from "@/store/app";
import CoverAddon from "@/components/CoverAddon.vue";

const appStore = useAppStore();
</script>

<template>
	<div class="discoContainer">
		<div class="pageTitle">
			<h1>Matt Ryan — Cover Letter for Disco</h1>
		</div>
		<div class="pageContent coverLetter">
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

			<CoverAddon :resume-url="null" thanks="happy" order="note-first" signoff="short" />
		</div>
	</div>
</template>

