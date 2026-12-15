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
				<a class="resumeDownload" href="/MRyan-Resume-DraftTheRecord.pdf" download>Download Resume (PDF)</a>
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

			<h2>Technical Skills</h2>
			<p>
				<strong>Expert:</strong> TypeScript, JavaScript, Vue.js, Pinia, Node.js, Express.js, HTML5,
				CSS3, SCSS, REST APIs, Authentication, OAuth/JWT, WebSockets, Git, PHP, SQL, MySQL,
				MariaDB, jQuery, Bootstrap, Axios, WordPress
			</p>
			<p>
				<strong>Proficient:</strong> React, Design Systems, Accessibility (WCAG), Figma, UI/UX,
				Responsive Design, Vuetify, Tailwind, Sequelize (ORM), Swagger, AWS (RDS, ECS, S3,
				Location Service, MediaConvert, Transcribe, Translate), Docker, CI/CD, Vercel, PM2, Redis,
				RabbitMQ, NPM, MCP, Firebase, Push Notifications, Jest, Cypress, Playwright, Cursor, GitHub
				Copilot, Claude, Mixpanel, Smartlook, Google Analytics, Error Tracking, Responsive Design,
				Joomla, Drupal, WebRTC, SSL/TLS, CORS
			</p>
			<p>
				<strong>Familiar:</strong> Redux, Python, Zustand, Selenium, PHPUnit, PostgreSQL, Next.js,
				Three.js
			</p>
			<p>
				<strong>Additional:</strong> Computer Networking (LAN/Router Configuration), Hardware
				Diagnostics &amp; Repair, Malware Removal, Data Backup &amp; Recovery, Remote Support
				(TeamViewer), Custom PC Builds
			</p>
			<p>
				<strong>APIs:</strong> Twilio, Pusher, Google Calendar, Microsoft Calendar, ChatGPT, Google
				Places/Maps, SendGrid, HubSpot, Shopify, Mixpanel
			</p>
			<p>
				<strong>Collaboration:</strong> Jira, Slack, Zoom, Asana, ClickUp, Trello, Notion
			</p>

			<h2>AI &amp; LLM Experience</h2>
			<p>
				<strong>AI-assisted development:</strong> Grok Build (Cursor) is my daily driver for complex
				work, Claude for architecture-level thinking, and VS Code + Copilot for lighter tasks. I run
				several MCP tool servers in my development setup, direct multiple AI agents performing tasks,
				and review everything that ships.
			</p>
			<p>
				<strong>LLM integration:</strong> integrated the ChatGPT API into production workflows at P4P,
				alongside countless other third-party API integrations across my projects.
			</p>
			<p>
				<strong>Self-hosted AI infrastructure:</strong> designed and operate a local LLM stack on Apple
				Silicon — chat, vision, and voice (inference, speech recognition, and synthesis) — powering
				personal projects including a realtime multimodal evaluation system and a desktop robot.
			</p>

			<h2>Professional Experience</h2>

			<h3>Software Engineer</h3>
			<p class="resumeRoleMeta">eCustom Solutions — Waterloo, Ontario<br />June 2025 – July 2026</p>
			<p>
				I architected a white-label telecom platform and real-time browser dialer (Vue.js, Node.js,
				Twilio) — full call controls, agent queues, live diagnostics, and the API foundation for future
				desktop and mobile apps.
			</p>
			<ul>
				<li>Built a full-stack browser dialer using Vue.js, Express.js, WebSockets, and Twilio, supporting transfers, hold, conferencing, and agent queues.</li>
				<li>Set up a local SSL system with CORS integration — a hard requirement for running Twilio in the browser.</li>
				<li>Built an authentication system to gate the web app, with 2FA issuing JWTs.</li>
				<li>Designed frontend and API architecture with future desktop and mobile applications in mind.</li>
				<li>Built real-time diagnostics, centralized error tracking, and alerting to improve system reliability and troubleshooting.</li>
				<li>Developed operational dashboards and reporting tools providing visibility into call metrics and team performance.</li>
				<li>Introduced Git Flow to improve development collaboration and release management.</li>
				<li>Integrated AI-assisted development tools into the workflow to accelerate debugging and repetitive development tasks.</li>
				<li>Built a simplified location input on AWS Location Service, with an expandable advanced mode whose interdependent fields updated their available options based on each other's selections.</li>
				<li>Automated the local development workflow: npm run dev launched an ngrok tunnel, wrote the public URL into the environment, and updated the Twilio and AWS callback addresses automatically.</li>
				<li>Built the media pipeline on AWS S3 and MediaConvert — call recordings stored in S3 for a planned QA system, and MMS attachments sent from iPhones transcoded so they would play in the web interface.</li>
				<li>Ran the platform's MySQL database on AWS RDS.</li>
			</ul>

			<h3>Software Engineer</h3>
			<p class="resumeRoleMeta">Equate Media — Las Vegas, Nevada<br />January 2025 – May 2025</p>
			<p>
				I joined an established TypeScript codebase and made high-volume telecom reporting fast —
				Redis caching, RabbitMQ queues, and interactive Vue.js dashboards that stayed responsive
				over complex datasets.
			</p>
			<ul>
				<li>Built interactive reporting dashboards using Node.js, Vue.js, TypeScript, and SCSS.</li>
				<li>Developed advanced filtering and sorting interfaces for complex telecom datasets.</li>
				<li>Created reusable Vue.js components to standardize UI patterns and accelerate feature development.</li>
				<li>Quickly integrated into an established TypeScript codebase and contributed to active production development.</li>
				<li>Worked directly with project managers to translate business requirements into practical technical solutions.</li>
				<li>Diagnosed production issues through database analysis, application logs, and debugging.</li>
				<li>Ran asynchronous report-generation and data-processing jobs through RabbitMQ queues.</li>
				<li>Cached lead data — customer records — in Redis to keep high-volume reporting fast.</li>
				<li>Delivered live updates over WebSockets, and added WebRTC so admins and QA could listen in on live calls for review.</li>
				<li>Stored the reporting platform's data in MySQL on AWS RDS.</li>
			</ul>

			<h3>Software Engineer</h3>
			<p class="resumeRoleMeta">P4P Marketing — Niagara Falls, New York<br />September 2019 – January 2025</p>
			<p>
				I spent five-plus years as the engineering backbone across countless projects — full-stack
				PHP apps on a legacy PHP 5.3 stack, Twilio phone-line testing and SMS/MMS bridged through a dedicated
				PHP 7 service, and phone-line monitoring with real-time alerting that cut downtime and made
				production debugging dramatically faster.
			</p>
			<ul>
				<li>Developed full-stack business applications in PHP 5.3 — including reporting dashboards, scheduling systems, and QA evaluation platforms — writing version-compatible code for the legacy stack.</li>
				<li>Integrated third-party REST APIs across client projects, including Twilio, SendGrid, Google Calendar, Google Maps/Places, ChatGPT API, Pusher, and others.</li>
				<li>Integrated Twilio phone-line testing and SMS/MMS (which requires PHP 7) via a separate dedicated server, bridged to the main PHP 5.3 application over cURL — powering automated customer communications without disrupting the legacy platform.</li>
				<li>Built a phone testing system based on Twilio Voice, and an internal task system for the team.</li>
				<li>Built scheduling workflows using the Google Calendar API.</li>
				<li>Kept scheduling data in sync across Google and Microsoft calendar services, reacting to changes made outside the platform.</li>
				<li>Developed secure client portals and authentication systems for controlled access to customer data.</li>
				<li>Implemented automated phone-line monitoring and real-time alerting to improve system reliability.</li>
				<li>Added JavaScript error logging and monitoring to accelerate production debugging.</li>
				<li>Used Mixpanel and Smartlook to analyze user behaviour and improve application usability.</li>
				<li>Built every front-end interface with jQuery and Bootstrap — no SPA framework — across responsive dashboards, client portals, and internal tools.</li>
				<li>Built data grids and reporting views with jQuery DataTables across dashboards and internal tools.</li>
				<li>Taught myself Python to integrate a Selenium-based testing service into the platform.</li>
			</ul>

			<h3>Senior Web Developer &amp; Owner</h3>
			<p class="resumeRoleMeta">MJR Solutions — St. Catharines, Ontario<br />June 2013 – September 2019</p>
			<p>
				I ran my own design-focused software practice for six years — countless client sites, custom
				themes and components, interactive prototypes that became production UI, and direct work
				with designers on feedback-driven iteration, owning everything from requirements through
				deployment.
			</p>
			<ul>
				<li>Built custom web applications, WordPress themes, and plugins from the ground up.</li>
				<li>Developed database-driven platforms using PHP, JavaScript, and MySQL.</li>
				<li>Managed complete project lifecycles from requirements and technical planning through deployment and ongoing support.</li>
				<li>Designed responsive, accessible interfaces with a focus on usability and performance — design-to-code was the core of the practice: client brand guidelines in, production interfaces out.</li>
				<li>Performed SEO, performance, and accessibility optimization on client platforms.</li>
				<li>Managed client relationships, project scheduling, technical consulting, and business operations.</li>
				<li>Built a custom scheduling system on Cronofy that let clients check my availability and book meetings directly.</li>
				<li>Built new web solutions from scratch, and inherited, maintained, and extended existing client sites.</li>
			</ul>

			<h3>Lead Technician &amp; Owner</h3>
			<p class="resumeRoleMeta">Brand Computers — Welland, Ontario<br />June 2008 – June 2013</p>
			<p>
				Ran a local IT support and repair business, serving as the primary technical contact for local
				residents and small businesses. Handled everything from physical hardware repairs and
				network setup to remote troubleshooting and user training. During this time, built early web
				projects for clients, which laid the foundation for a formal education and career shift into
				software engineering.
			</p>
			<ul>
				<li>Diagnosed and repaired hardware, operating-system, and software problems across desktop and laptop systems.</li>
				<li>Configured workstations, printers, routers, and LANs for small-business customers, including network setup and troubleshooting.</li>
				<li>Removed viruses and malware, and hardened systems against reinfection.</li>
				<li>Set up data backup routines and recovered data from failing systems.</li>
				<li>Built custom PCs to order, including gaming systems, and repaired hardware at the component level — soldering in new capacitors to replace blown ones.</li>
				<li>Supported countless customers remotely via TeamViewer — troubleshooting, fixes, and training without a site visit.</li>
				<li>Built early web applications and websites, ultimately transitioning into professional software development.</li>
			</ul>

			<h2>Education</h2>
			<h3>Niagara College — Welland, Ontario</h3>
			<p class="resumeRoleMeta">New Media Web Design | 2011 – 2013</p>
			<p>
				Niagara College's New Media Web Design program prepares students for careers in web
				design and front-end web development by combining creative design with practical technical
				skills. Students learn to build functional, responsive websites using current industry standards
				while developing skills in HTML, CSS, JavaScript, web prototyping, user experience (UX), and
				digital design tools such as Adobe Photoshop and Illustrator. The program emphasizes
				hands-on learning through real-world projects that help students create professional web
				solutions. Graduates are prepared for careers in web design, responsive web development,
				WordPress development, multimedia production, freelance web design, or entrepreneurship in
				the digital media industry.
			</p>
			<p>
				Coursework included: Web Development, JavaScript, PHP, MySQL, HTML/CSS,
				Responsive Design, UX/UI, Content Management Systems, SEO, A/B Testing, Accessibility
				(WCAG).
			</p>

			<h2>Personal Projects</h2>
			<p>
				<strong>Local LLM infrastructure</strong> — self-hosted inference stack on Apple Silicon: Python
				HTTP server with Stable Diffusion image generation (Core ML), agent loops, and evaluation
				workflows.
			</p>
			<p>
				<strong>Eyes &amp; Ears</strong> — realtime multimodal system. Browser-based evaluation rig
				streaming live camera frames over secure WebSockets with OCR text extraction, 16kHz audio with
				silence-gated transcription, and session-scoped chat context. In active development.
			</p>
			<p>
				<strong>mryan-code-google-docs-to-html</strong> — published npm package converting Google Docs
				API documents to HTML (Node.js, googleapis).
			</p>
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

	ul {
		margin-bottom: 1rem;
		padding-left: 1.25rem;

		li {
			margin-bottom: 0.35rem;
		}
	}

	.resumeRoleMeta {
		margin-bottom: 0.75rem;
	}
}

.resumeDownloadWrapper {
	margin-top: 1rem;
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
