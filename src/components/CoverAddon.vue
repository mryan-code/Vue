<script lang="ts" setup>
withDefaults(
	defineProps<{
		resumeUrl?: string | null;
		thanks?: "full" | "short" | "happy" | "none";
		order?: "thanks-first" | "note-first";
		signoff?: "profile" | "short";
	}>(),
	{
		resumeUrl: "https://vue-alpha-gray.vercel.app/resume",
		thanks: "full",
		order: "thanks-first",
		signoff: "profile",
	},
);
</script>

<template>
	<p v-if="order === 'thanks-first' && thanks === 'full'">
		Thanks for your time and consideration,<br />
		<strong>Matthew (Matt) Ryan</strong><br />
		St. Catharines, ON | (905) 327-1596<br />
		<ul>
			<li>GitHub: <a href="https://github.com/mryan-code" target="_blank" rel="noopener">github.com/mryan-code</a></li>
			<li>LinkedIn: <a href="https://www.linkedin.com/in/matthew-ryan-32179b305" target="_blank" rel="noopener">linkedin.com/in/matthew-ryan-32179b305</a></li>
			<li>Portfolio: <a href="https://vue-alpha-gray.vercel.app/" target="_blank" rel="noopener">vue-alpha-gray.vercel.app/</a></li>
		</ul>
	</p>
	<p>
		One note about this page itself: it's part of my portfolio site, which I designed and built
		with Vue 3 and TypeScript and deploy through Vercel — this page is a route I added for this
		application. The site is honestly more complex than a portfolio needs to be, with an Express
		backend and user authentication, because it didn't start as a portfolio. It began as the web
		application for a local LLM system I built on a Python/Node stack, and it grew from there.
		The next version of that system is the LLM hub I'm building now.
	</p>
	<p v-if="resumeUrl">
		My resume:
		<a :href="resumeUrl" target="_blank" rel="noopener">{{ resumeUrl }}</a>
	</p>
	<p v-if="order === 'note-first' && thanks === 'short'">
		Thanks for your time and consideration,
	</p>
	<p v-if="order === 'note-first' && thanks === 'happy'">
		Thanks for your time and consideration. I'm happy to talk whenever it works for you.
	</p>
	<p class="coverSignoff">
		<strong>Matthew (Matt) Ryan</strong><br />
		St. Catharines, ON | (905) 327-1596<br />
		<ul>
			<li><a href="https://github.com/mryan-code" target="_blank" rel="noopener">{{
			signoff === "short" ? "GitHub" : "GitHub Profile"
		}}</a></li>
			<li><a href="https://www.linkedin.com/in/matthew-ryan-32179b305" target="_blank" rel="noopener">{{
				signoff === "short" ? "LinkedIn" : "LinkedIn Profile"
			}}</a></li>
			<li><a href="https://vue-alpha-gray.vercel.app/" target="_blank" rel="noopener">Portfolio</a></li>
		</ul>
	</p>
</template>
