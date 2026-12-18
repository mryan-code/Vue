<script lang="ts" setup>
// embedded: rendered as a section on the Portfolio page (no page heading)
withDefaults(defineProps<{ embedded?: boolean }>(), { embedded: false });
import { computed, onMounted, ref } from "vue";
import APIClass from "@/classes/API";
import VChart from "vue-echarts";
import { use } from "echarts/core";
import { CanvasRenderer } from "echarts/renderers";
import { BarChart, LineChart, PieChart } from "echarts/charts";
import {
	TitleComponent,
	TooltipComponent,
	LegendComponent,
	GridComponent,
} from "echarts/components";

use([
	CanvasRenderer,
	BarChart,
	LineChart,
	PieChart,
	TitleComponent,
	TooltipComponent,
	LegendComponent,
	GridComponent,
]);

// Aggregates from my own application log (counts only, no company names).
// Submitted applications logged Nov 8 – Dec 11, 2026; roles I screened Oct 12 – Dec 11, 2026.
const weeks = ref( ["Nov 2", "Nov 9", "Nov 16", "Nov 23", "Nov 30", "Dec 7"]);
const submittedPerWeek = ref( [1, 3, 2, 10, 37, 10]);
const cumulativeSubmitted = computed(() => submittedPerWeek.value.reduce<number[]>((acc, v) => [...acc, (acc.at(-1) ?? 0) + v], []));
const screenedWeeks = ref( ["Oct 12", "Oct 19", "Oct 26", "Nov 2", "Nov 9", "Nov 16", "Nov 23", "Nov 30", "Dec 7"]);
const screenedPerWeek = ref( [34, 25, 53, 86, 96, 103, 132, 146, 79]);
const platforms = ref( [
	{ name: "Greenhouse", value: 16 },
	{ name: "Ashby", value: 15 },
	{ name: "Other", value: 14 },
	{ name: "Email", value: 6 },
	{ name: "LinkedIn", value: 5 },
	{ name: "Rippling", value: 3 },
	{ name: "Lever", value: 2 },
	{ name: "Workday", value: 2 },
]);
const salaryLabels = ref( ["75–100", "100–125", "125–150", "150–175", "175–200", "200–225", "225–250", "250+"]);
const salaryCounts = ref( [3, 18, 35, 83, 81, 31, 16, 19]);

const fetchDataViz = async () => {
	try {
		const response = await new APIClass().getDataViz();
		const rows = response?.results ?? [];
		const bySeries = (name: string) => rows.filter((r: any) => r.series === name);
		const submitted = bySeries("submitted"), screened = bySeries("screened"), platform = bySeries("platform"), salary = bySeries("salary");
		if (submitted.length) { weeks.value = submitted.map((r:any)=>r.label); submittedPerWeek.value = submitted.map((r:any)=>r.value); }
		if (screened.length) { screenedWeeks.value = screened.map((r:any)=>r.label); screenedPerWeek.value = screened.map((r:any)=>r.value); }
		if (platform.length) platforms.value = platform.map((r:any)=>({name:r.label,value:r.value}));
		if (salary.length) { salaryLabels.value = salary.map((r:any)=>r.label); salaryCounts.value = salary.map((r:any)=>r.value); }
	} catch { /* hardcoded fallback stays */ }
};

const palette = ["#00c950", "#639fcd", "#f5a623", "#9b59d0", "#e2543e", "#2bb3a3", "#7a8a99", "#d66ba8"];
const textColor = ref("#3a3d3a");
const subColor = ref("#5c615c");

onMounted(() => {
	fetchDataViz();
	const styles = getComputedStyle(document.documentElement);
	const body = styles.getPropertyValue("--body-text").trim();
	const sub = styles.getPropertyValue("--body-text-sub").trim();
	if (body) textColor.value = body;
	if (sub) subColor.value = sub;
});

const baseText = computed(() => ({ color: textColor.value, fontFamily: "Raleway, sans-serif" }));
const axisStyle = computed(() => ({
	axisLabel: { color: subColor.value },
	axisLine: { lineStyle: { color: subColor.value } },
	splitLine: { lineStyle: { color: subColor.value, opacity: 0.18 } },
}));

const weeklyOption = computed(() => ({
	color: palette,
	textStyle: baseText.value,
	tooltip: { trigger: "axis" },
	legend: { textStyle: baseText.value, top: 0 },
	grid: { left: 40, right: 16, top: 40, bottom: 32 },
	xAxis: { type: "category", data: weeks.value, ...axisStyle.value },
	yAxis: { type: "value", ...axisStyle.value },
	series: [
		{
			name: "Applications submitted",
			type: "bar",
			data: submittedPerWeek.value,
			itemStyle: { borderRadius: [6, 6, 0, 0] },
			emphasis: { focus: "series" },
		},
		{
			name: "Cumulative",
			type: "line",
			smooth: true,
			data: cumulativeSubmitted.value,
			areaStyle: { opacity: 0.15 },
			symbolSize: 8,
		},
	],
}));

const screenedOption = computed(() => ({
	color: palette,
	textStyle: baseText.value,
	tooltip: { trigger: "axis" },
	grid: { left: 40, right: 16, top: 24, bottom: 32 },
	xAxis: { type: "category", boundaryGap: false, data: screenedWeeks.value, ...axisStyle.value },
	yAxis: { type: "value", ...axisStyle.value },
	series: [
		{
			name: "Roles I screened",
			type: "line",
			smooth: true,
			data: screenedPerWeek.value,
			areaStyle: { opacity: 0.22 },
			symbolSize: 7,
		},
	],
}));

const platformOption = computed(() => ({
	color: palette,
	textStyle: baseText.value,
	tooltip: { trigger: "item", formatter: "{b}: {c} ({d}%)" },
	legend: { textStyle: baseText.value, bottom: 0, type: "scroll" },
	series: [
		{
			name: "Submitted via",
			type: "pie",
			radius: ["42%", "68%"],
			center: ["50%", "44%"],
			data: platforms.value,
			label: { color: textColor.value },
			emphasis: {
				itemStyle: { shadowBlur: 12, shadowOffsetX: 0, shadowColor: "rgba(0,0,0,0.35)" },
			},
		},
	],
}));

const salaryOption = computed(() => ({
	color: palette,
	textStyle: baseText.value,
	tooltip: {
		trigger: "axis",
		formatter: (params: any) => `$${params[0].name}k midpoint: ${params[0].value} postings`,
	},
	grid: { left: 40, right: 16, top: 24, bottom: 44 },
	xAxis: {
		type: "category",
		data: salaryLabels.value,
		name: "Band midpoint ($k)",
		nameTextStyle: { color: subColor.value },
		...axisStyle.value,
	},
	yAxis: { type: "value", ...axisStyle.value },
	series: [
		{
			name: "Postings",
			type: "bar",
			data: salaryCounts.value.map((value, i) => ({
				value,
				itemStyle: { color: palette[i % palette.length], borderRadius: [6, 6, 0, 0] },
			})),
		},
	],
}));
</script>

<template>
	<div class="showcaseContainer">
		<div class="pageTitle">
			<h1 v-if="!embedded">Data Viz</h1>
			<p class="showcaseIntro">
				Interactive charts built with Apache ECharts (vue-echarts), fed with real data from my
				own job-search log — aggregated counts only, no company names. Submitted applications
				logged Nov 8 – Dec 11, 2026; roles I screened Oct 12 – Dec 11, 2026. Hover or tap any
				chart; everything resizes with the window.
			</p>
		</div>
		<div class="pageContent chartGrid">
			<section class="chartCard chartWide">
				<h2>Applications submitted per week</h2>
				<VChart class="chart" :option="weeklyOption" autoresize />
			</section>
			<section class="chartCard chartWide">
				<h2>Roles I screened per week</h2>
				<VChart class="chart" :option="screenedOption" autoresize />
			</section>
			<section class="chartCard">
				<h2>Submitted via platform</h2>
				<VChart class="chart" :option="platformOption" autoresize />
			</section>
			<section class="chartCard">
				<h2>Salary bands seen (midpoint)</h2>
				<VChart class="chart" :option="salaryOption" autoresize />
			</section>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.showcaseIntro {
	max-width: 52rem;
	line-height: 1.6;
}
.chartGrid {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
	gap: calc(var(--padding) * 2);
}
.chartCard {
	background-color: var(--body-bg-section);
	border: 1px solid var(--section-accent);
	border-radius: var(--radius);
	box-shadow: var(--body-drop-shadow);
	padding: calc(var(--padding) * 2);

	h2 {
		margin-bottom: var(--padding);
		font-size: 1.15rem;
	}
}
.chartWide {
	grid-column: 1 / -1;
}
.chart {
	height: 340px;
	width: 100%;
}
</style>
