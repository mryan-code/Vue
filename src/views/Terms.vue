<script lang="ts" setup>
import { useAppStore } from "@/store/app";

const appStore = useAppStore();
</script>

<template>
	<div class="termsContainer">
		<div class="pageTitle">
			<h1>Terms and Conditions</h1>
			<p class="termsUpdated">Last updated: December 11, 2026</p>
		</div>
		<div class="pageContent termsBody">
			<p>
				This site is the personal portfolio of Matt Ryan, based in St. Catharines, Ontario,
				Canada. By using the site, you agree to these terms. Questions can go to
				<a href="mailto:coded.cortex@gmail.com">coded.cortex@gmail.com</a>.
			</p>

			<h2>Informational purposes</h2>
			<p>
				The content on this site — project descriptions, demos, statistics, and writing —
				is provided for informational purposes. It is not professional advice, and it may
				change or be removed at any time without notice.
			</p>

			<h2>Scheduling</h2>
			<p>
				The <router-link to="/schedule">Schedule</router-link> page lets you request a call.
				A booking is a request, not a guarantee: either party may confirm, reschedule, or
				cancel it, and availability shown on the page is not guaranteed until the meeting
				is confirmed. Please use a real name and a working email address so the calendar
				invite reaches you.
			</p>

			<h2>Demos provided as-is</h2>
			<p>
				Interactive sections such as <router-link to="/lists">Dynamic Lists</router-link>
				and <router-link to="/charts">Data Viz</router-link> are demonstrations, provided
				"as is" without warranty of any kind. Data you enter into demos is stored in your
				own browser and may be lost if browser storage is cleared; don't rely on a demo
				to keep anything important.
			</p>

			<h2>Intellectual property</h2>
			<p>
				Unless otherwise noted, the content and code samples on this site belong to Matt
				Ryan. You're welcome to read, link to, and learn from them; please don't republish
				or present them as your own work.
			</p>

			<h2>External links</h2>
			<p>
				This site links to external websites for convenience. Those sites are not under my
				control, and a link is not an endorsement of their content, products, or practices.
			</p>

			<h2>Limitation of liability</h2>
			<p>
				To the fullest extent permitted by law, Matt Ryan is not liable for any damages
				arising from your use of, or inability to use, this site or its demos, including
				any loss of data entered into them.
			</p>

			<h2>Governing law</h2>
			<p>
				These terms are governed by the laws of Ontario, Canada. Any dispute relating to
				this site falls under the jurisdiction of the courts of Ontario.
			</p>

			<h2>Contact</h2>
			<p>
				Questions about these terms:
				<a href="mailto:coded.cortex@gmail.com">coded.cortex@gmail.com</a>.
			</p>

			<p class="termsCrossLink">
				See also: <router-link to="/privacy">Privacy Policy</router-link>
			</p>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.termsUpdated {
	margin-bottom: 0.5rem;
}

.termsBody {
	max-width: 48rem;
	line-height: 1.6;

	h2 {
		margin-top: 2rem;
		margin-bottom: 0.75rem;
	}

	p {
		margin-bottom: 1rem;
	}

	.termsCrossLink {
		margin-top: 2rem;
	}
}
</style>
