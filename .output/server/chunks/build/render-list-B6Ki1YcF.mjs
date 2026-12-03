import { t as tryUseNuxtApp, v as vforBound } from '../virtual/entry.mjs';
import { a3 as ssrRenderList$1, a4 as renderList$1 } from '../_/vue.mjs';

// app/utils/constants.ts
var PROFILE = {
	name: "Lauren Doss",
	title: "Portfolio",
	description: "Senior Full Stack Developer",
	shortDescription: "Sr. Full Stack Developer",
	email: "lauren@doss.codes",
	location: "Dallas, TX",
	pronouns: "She/Her",
	pet: "Mako"
};
var SOCIAL_LINKS = {
	github: "https://github.com/Code-Hime",
	linkedin: "https://www.linkedin.com/in/lauren-grills-doss",
	figma: "https://www.figma.com/@himecchi",
	twitter: "https://twitter.com/code_hime",
	discord: "https://discordapp.com/users/himecchi",
	steam: "https://steamcommunity.com/id/pinkrangerhime/",
	youtubeMusic: "https://music.youtube.com/@iHeartVinceNoir"
};
var NAV_LINKS = [
	{
		to: "/about",
		label: "About"
	},
	{
		to: "/portfolio",
		label: "Portfolio"
	},
	{
		to: "/contact",
		label: "Say Hello"
	}
];
var INTERESTS = [
	{
		prependIcon: "fa-solid fa-cookie-bite",
		label: "Cooking & Baking",
		appendIcon: "fa-solid fa-bread-slice"
	},
	{
		prependIcon: "fa-solid fa-gamepad",
		label: "Virtual & Tabletop Games",
		appendIcon: "fa-brands fa-d-and-d"
	},
	{
		prependIcon: "fa-solid fa-book",
		label: "Sci-Fi & Fantasy",
		appendIcon: "fa-solid fa-hat-wizard"
	},
	{
		prependIcon: "fa-solid fa-pen-ruler",
		label: "Drawing & Crafting",
		appendIcon: "fa-solid fa-hammer"
	}
];
var CURRENTLY = [
	{
		label: "Building",
		value: "Japanese Learning App"
	},
	{
		label: "Learning",
		value: "Nuxt 4"
	},
	{
		label: "Playing",
		value: "Enshrouded"
	},
	{
		label: "Reading",
		value: "Iain M. Banks' Consider Phlebas"
	}
];
var DESIGNS = [
	{
		title: "DevForge Prototype",
		embedUrl: "https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2F1PKTNtvVZ7BgIBSSqB74II%2FOverlayPrototyping%3Ftype%3Ddesign%26scaling%3Dscale-down%26page-id%3D0%253A1%26starting-point-node-id%3D2%253A32%26node-id%3D2-32%26mode%3Ddesign",
		previewImage: "/designs/devforge-prototype.png"
	},
	{
		title: "A to Z GeriCare",
		embedUrl: "https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2Fvg9C4VDXa1wcaV7cxWeAM8%2FAtoZGeriCare%3Fnode-id%3D1-2%26starting-point-node-id%3D1%253A2%26mode%3Ddesign",
		previewImage: "/designs/a-to-z-gericare.png"
	},
	{
		title: "Theme Switching",
		embedUrl: "https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2F2LJ08mcJOdrUsmxx0t7LE9%2FThemeSwitching%3Ftype%3Ddesign%26node-id%3D2-25%26scaling%3Dcontain%26page-id%3D0%253A1%26starting-point-node-id%3D2%253A25%26mode%3Ddesign",
		previewImage: "/designs/theme-switching.png"
	},
	{
		title: "Progressive Design",
		embedUrl: "https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2FQVyY2eTlVpQKcG5GYgw4RN%2FProgressive-Design%3Ftype%3Ddesign%26node-id%3D5-2177%26scaling%3Dmin-zoom%26page-id%3D3%253A364%26starting-point-node-id%3D5%253A2177%26mode%3Ddesign",
		previewImage: "/designs/progressive-design.png"
	}
];
var PROJECTS = [{
	projectName: "Quick Neon Signs",
	imageUrl: "/quickneondesigner.png",
	imageAltText: "Screenshot of the custom neon sign designer from QuickNeonSigns.com. Left screen shows preview for neon sign selections with glowing pink sci-fi font that says 'HIRE ME!'",
	descText: "Web page built with HTML, CSS, and JavaScript that allows customers of a neon sign shop design their own custom signs with ability to preview the text, font, color, and size live.",
	roleText: "Designer & Developer"
}, {
	projectName: "Bardic Works App",
	imageUrl: "/bard-old-inspire.png",
	imageAltText: "Screenshot of a web app with purple background and yellow letters 'Bardic Works'. There is a container in the center of the page that has two tabs, 'Inspire' and 'Insult'. The 'Inspire' tab is active and displays text saying 'Inspire your comrades or yourself with Bardic Inspiration!'. Beneath the text there are two buttons stacked - a secondary 'Options' button and a primary 'Inspire Me!' button.",
	descText: "Personal tool app created using Vue, TypeScript, and SCSS to provide everything a successful Bard would need during their adventures in Dungeons and Dragons. I originally built this tool during the pandemic in Vue 2, the new (Vue 3) version of this app with extended features is currently in the design iteration phase, so check back later!",
	roleText: "Designer & Developer"
}];
// node_modules/nuxt/dist/app/components/render-list.js
function bound(source) {
	if (typeof source === "number" && source > 1e4 && tryUseNuxtApp()?.ssrContext?.islandContext) return vforBound(source);
	return source;
}
/**
* `renderList` from `vue`, with numeric sources clamped to `MAX_VFOR_LENGTH`
* while rendering a server component or island.
*
* @internal
*/
var renderList = ((source, ...rest) => renderList$1(bound(source), ...rest));
/**
* `ssrRenderList` from `vue/server-renderer`, with numeric sources clamped to
* `MAX_VFOR_LENGTH` while rendering a server component or island.
*
* @internal
*/
function ssrRenderList(source, renderItem) {
	ssrRenderList$1(bound(source), renderItem);
}

export { CURRENTLY as C, DESIGNS as D, INTERESTS as I, NAV_LINKS as N, PROFILE as P, SOCIAL_LINKS as S, PROJECTS as a, renderList as r, ssrRenderList as s };
//# sourceMappingURL=render-list-B6Ki1YcF.mjs.map
