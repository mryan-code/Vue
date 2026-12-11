<script lang="ts" setup>
import { useAppStore } from "@/store/app";

const appStore = useAppStore();
</script>

<template>
	<div class="privacyContainer">
		<div class="pageTitle">
			<h1>Privacy Policy</h1>
			<p class="privacyUpdated">Last updated: December 11, 2026</p>
		</div>
		<div class="pageContent privacyBody">
			<p>
				This site is the personal portfolio of Matt Ryan, based in St. Catharines, Ontario,
				Canada. This policy explains, in plain language, what information the site collects
				and what happens to it. Questions about anything here can go to
				<a href="mailto:coded.cortex@gmail.com">coded.cortex@gmail.com</a>.
			</p>

			<h2>Scheduling</h2>
			<p>
				The <router-link to="/schedule">Schedule</router-link> page lets you book a call with
				me. Booking collects your name, your email address, and the reason for the meeting
				you provide. That information is used to create a Google Calendar event and send you
				a calendar invite — nothing else. It is not added to any mailing list, sold, or
				shared with anyone.
			</p>
			<p>
				When the page checks my availability, it reads free/busy times only from a
				dedicated calendar. Visitors see which time slots are taken; no event titles,
				descriptions, attendees, or other calendar details are ever exposed.
			</p>

			<h2>Google user data</h2>
			<p>
				The site's backend accesses Google Calendar through OAuth, solely to read free/busy
				availability and to create booking events on my own calendar. No Google user data
				is sold, shared with third parties, or used for advertising. Access can be revoked
				at any time in Google Account settings, under third-party access.
			</p>

			<h2>Dynamic Lists</h2>
			<p>
				The <router-link to="/lists">Dynamic Lists</router-link> page stores everything you
				create in your own browser's localStorage. That data never leaves your device and
				is never sent to a server. Clearing your browser storage deletes it.
			</p>

			<h2>Data Viz</h2>
			<p>
				The <router-link to="/charts">Data Viz</router-link> page shows aggregate statistics
				only. It collects no information from visitors.
			</p>

			<h2>Server logs and trackers</h2>
			<p>
				Like most websites, the hosting and backend servers keep standard logs, which can
				include your IP address, browser user agent, and the pages requested. These are
				used for operating and securing the site. There are no advertising trackers on this
				site, and personal data is never sold.
			</p>

			<h2>Cookies</h2>
			<p>
				The site uses only functional cookies — for example, an authentication session
				cookie if you log in. There are no advertising or cross-site tracking cookies.
			</p>

			<h2>Your information, your call</h2>
			<p>
				If you have booked a call and want your booking information deleted, email
				<a href="mailto:coded.cortex@gmail.com">coded.cortex@gmail.com</a> and it will be
				removed. The same address works for any other privacy question or request.
			</p>

			<h2>Changes to this policy</h2>
			<p>
				This policy may be updated as the site changes. The date at the top of the page
				reflects the most recent revision.
			</p>

			<p class="privacyCrossLink">
				See also: <router-link to="/terms">Terms and Conditions</router-link>
			</p>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.privacyUpdated {
	margin-bottom: 0.5rem;
}

.privacyBody {
	max-width: 48rem;
	line-height: 1.6;

	h2 {
		margin-top: 2rem;
		margin-bottom: 0.75rem;
	}

	p {
		margin-bottom: 1rem;
	}

	.privacyCrossLink {
		margin-top: 2rem;
	}
}
</style>
