import { s as ssrRenderNuxtLink, N as NuxtLink } from './nuxt-link-BlnUv3SV.mjs';
import { u as useSeoMeta, P as PageHeader_default, a as Panel_default, F as Footer_default } from './Footer-3SkdZVHu.mjs';
import { P as PROFILE, s as ssrRenderList, I as INTERESTS, r as renderList, C as CURRENTLY } from './render-list-B6Ki1YcF.mjs';
import { _ as _sfc_main, A as AppButton_default } from './AppButton-CcFVKQaB.mjs';
import { A as AppSection_default } from './AppSection-D1723nQk.mjs';
import { _ as _plugin_vue_export_helper_default, s as sanitizeTag } from '../virtual/entry.mjs';
import { B as defineComponent, P as resolveComponent, E as ssrRenderAttrs, G as mergeProps, g as ssrRenderComponent, F as withCtx, j as createVNode, u as unref, H as ssrInterpolate, Q as openBlock, R as createBlock, O as Fragment, M as createCommentVNode, T as toDisplayString, U as ssrRenderAttr, V as createTextVNode, p as provide, W as cloneVNode, I as h, X as createElementBlock, x as shallowRef, v as getCurrentInstance, Y as ssrRenderClass, Z as ssrRenderSlot, D as computed, z as useSSRContext } from '../_/vue.mjs';
import '../_/nitro.mjs';
import 'unhead/server';
import 'unhead/legacy';
import 'unhead/plugins';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'ipx';
import 'nostics';
import 'unhead/utils';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'devalue';
import 'nostics/formatters/ansi';
import 'vue-router';
import '@fortawesome/fontawesome-svg-core';
import '@fortawesome/free-solid-svg-icons';
import '@fortawesome/free-regular-svg-icons';
import '@fortawesome/free-brands-svg-icons';

// app/components/DetailRow.vue?vue&type=script&setup=true&lang.ts
var DetailRow_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "DetailRow",
	__ssrInlineRender: true,
	props: {
		label: {},
		value: {}
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "detail-row" }, _attrs))} data-v-86ab8e7e><div class="label" data-v-86ab8e7e>${ssrInterpolate(__props.label)}</div><div class="value" data-v-86ab8e7e>${ssrInterpolate(__props.value)}</div></div>`);
		};
	}
});
// app/components/DetailRow.vue
var _sfc_setup$3 = DetailRow_vue_vue_type_script_setup_true_lang_default.setup;
DetailRow_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/DetailRow.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var DetailRow_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(DetailRow_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-86ab8e7e"]]), { __name: "DetailRow" });
// node_modules/nuxt/dist/app/components/client-only.js
var clientOnlySymbol = Symbol.for("nuxt:client-only");
var SlotRenderer = (props) => props.slot({});
SlotRenderer.props = ["slot"];
var ClientOnly = defineComponent({
	name: "ClientOnly",
	inheritAttrs: false,
	props: [
		"fallback",
		"placeholder",
		"placeholderTag",
		"fallbackTag"
	],
	setup(props, { slots, attrs }) {
		const mounted = shallowRef(false);
		const vm = getCurrentInstance();
		if (vm) vm._nuxtClientOnly = true;
		provide(clientOnlySymbol, true);
		return () => {
			if (mounted.value) {
				const vnodes = slots.default?.();
				if (vnodes && vnodes.length === 1 && true) return [cloneVNode(vnodes[0], attrs)];
				return vnodes;
			}
			const slot = slots.fallback || slots.placeholder;
			if (slot) return h(SlotRenderer, { slot });
			const fallbackStr = props.fallback || props.placeholder || "";
			const fallbackTag = sanitizeTag(props.fallbackTag || props.placeholderTag, "span");
			return createElementBlock(fallbackTag, attrs, fallbackStr);
		};
	}
});
// app/components/AppSticker.vue?vue&type=script&setup=true&lang.ts
var BORDER_WIDTH = 14;
var INNER_WIDTH = 4;
var AppSticker_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AppSticker",
	__ssrInlineRender: true,
	props: {
		shape: {},
		color: {},
		tilt: { default: 0 }
	},
	setup(__props) {
		const props = __props;
		const colors = {
			"green": "#41B883",
			"blue": "#3178C6",
			"orange": "#E34F26",
			"yellow": "#F2C037",
			"purple": "#9B4F96"
		};
		const POLYGON_POINTS = {
			hexagon: "25,4 75,4 100,50 75,96 25,96 0,50",
			heart: "50,95 15,70 0,40 5,15 25,5 50,25 75,5 95,15 100,40 85,70",
			star: "50,2 62,34 96,35 69,56 78,89 50,70 22,89 31,56 4,35 38,34",
			burst: "50,0 60,13 75,7 77,23 93,25 87,40 100,50 87,60 93,75 77,77 75,93 60,87 50,100 40,87 25,93 23,77 7,75 13,60 0,50 13,40 7,25 23,23 25,7 40,13"
		};
		const computedColor = computed(() => colors[props.color] || props.color);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({
				class: ["sticker", `wrap-${__props.shape}`],
				style: { "--tilt": `${__props.tilt}deg` }
			}, _attrs))} data-v-ae7a60f1><svg class="sticker-svg" viewBox="-12 -12 124 124" data-v-ae7a60f1>`);
			if (__props.shape === "circle") _push(`<!--[--><circle cx="50" cy="50" r="46" class="border-layer"${ssrRenderAttr("stroke-width", BORDER_WIDTH)} data-v-ae7a60f1></circle><circle cx="50" cy="50" r="46"${ssrRenderAttr("fill", unref(computedColor))}${ssrRenderAttr("stroke", unref(computedColor))}${ssrRenderAttr("stroke-width", INNER_WIDTH)} data-v-ae7a60f1></circle><!--]-->`);
			else if (__props.shape === "squircle") _push(`<!--[--><rect x="4" y="4" width="92" height="92" rx="22" class="border-layer"${ssrRenderAttr("stroke-width", BORDER_WIDTH)} data-v-ae7a60f1></rect><rect x="4" y="4" width="92" height="92" rx="22"${ssrRenderAttr("fill", unref(computedColor))}${ssrRenderAttr("stroke", unref(computedColor))}${ssrRenderAttr("stroke-width", INNER_WIDTH)} data-v-ae7a60f1></rect><!--]-->`);
			else _push(`<!--[--><polygon${ssrRenderAttr("points", POLYGON_POINTS[__props.shape])} class="border-layer"${ssrRenderAttr("stroke-width", BORDER_WIDTH)} stroke-linejoin="round" data-v-ae7a60f1></polygon><polygon${ssrRenderAttr("points", POLYGON_POINTS[__props.shape])}${ssrRenderAttr("fill", unref(computedColor))}${ssrRenderAttr("stroke", unref(computedColor))}${ssrRenderAttr("stroke-width", INNER_WIDTH)} stroke-linejoin="round" data-v-ae7a60f1></polygon><!--]-->`);
			_push(`</svg><div class="${ssrRenderClass([`content-${__props.shape}`, "sticker-content"])}" data-v-ae7a60f1>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</div></div>`);
		};
	}
});
// app/components/AppSticker.vue
var _sfc_setup$2 = AppSticker_vue_vue_type_script_setup_true_lang_default.setup;
AppSticker_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppSticker.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var AppSticker_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(AppSticker_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-ae7a60f1"]]), { __name: "AppSticker" });
// app/components/TsMark.vue?vue&type=script&setup=true&lang.ts
var TS_MARK_TOKEN = "ts-mark";
var TsMark_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "TsMark",
	__ssrInlineRender: true,
	props: { icon: {} },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			if (__props.icon === void 0 || __props.icon === TS_MARK_TOKEN) _push(`<svg${ssrRenderAttrs(mergeProps({
				class: "ts-mark",
				viewBox: "0 0 256 256",
				"aria-hidden": "true"
			}, _attrs))} data-v-5f8fcf3f><path fill="currentColor" fill-rule="evenodd" d="M20 0h216c11.046 0 20 8.954 20 20v216c0 11.046-8.954 20-20 20H20c-11.046 0-20-8.954-20-20V20C0 8.954 8.954 0 20 0Zm130.518 200.475v27.62c4.492 2.302 9.805 4.028 15.938 5.179 6.133 1.151 12.597 1.726 19.393 1.726 6.622 0 12.914-.633 18.874-1.899 5.961-1.266 11.187-3.352 15.679-6.257 4.492-2.906 8.048-6.704 10.669-11.394 2.62-4.689 3.93-10.486 3.93-17.391 0-5.006-.749-9.394-2.246-13.163a30.748 30.748 0 0 0-6.479-10.055c-2.821-2.935-6.205-5.567-10.149-7.898-3.945-2.33-8.394-4.531-13.347-6.602-3.628-1.497-6.881-2.949-9.761-4.359-2.879-1.41-5.327-2.848-7.342-4.316-2.016-1.467-3.571-3.021-4.665-4.661-1.094-1.64-1.641-3.495-1.641-5.567 0-1.899.489-3.61 1.468-5.135.978-1.524 2.359-2.834 4.144-3.927 1.785-1.094 3.973-1.942 6.565-2.547 2.591-.604 5.471-.906 8.638-.906 2.304 0 4.737.173 7.299.518 2.563.345 5.14.877 7.732 1.597a53.669 53.669 0 0 1 7.558 2.719 41.7 41.7 0 0 1 6.781 3.797v-25.807c-4.204-1.611-8.797-2.805-13.778-3.583-4.981-.777-10.697-1.166-17.147-1.166-6.565 0-12.784.705-18.658 2.115-5.874 1.409-11.043 3.598-15.506 6.566-4.463 2.968-7.99 6.748-10.582 11.337-2.591 4.59-3.887 10.099-3.887 16.526 0 8.228 2.375 15.247 7.127 21.056 4.751 5.81 11.964 10.731 21.638 14.764a291.458 291.458 0 0 1 10.625 4.575c3.283 1.496 6.119 3.049 8.509 4.66 2.39 1.611 4.276 3.366 5.658 5.265 1.382 1.899 2.073 4.057 2.073 6.474a9.901 9.901 0 0 1-1.296 4.963c-.863 1.524-2.174 2.848-3.93 3.97-1.756 1.122-3.945 1.999-6.565 2.632-2.62.633-5.687.95-9.2.95-5.989 0-11.92-1.05-17.794-3.151-5.875-2.1-11.317-5.25-16.327-9.451Zm-46.036-68.733H140V109H41v22.742h35.345V233h28.137V131.742Z" data-v-5f8fcf3f></path></svg>`);
			else _push(`<!---->`);
		};
	}
});
// app/components/TsMark.vue
var _sfc_setup$1 = TsMark_vue_vue_type_script_setup_true_lang_default.setup;
TsMark_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/TsMark.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var TsMark_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(TsMark_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-5f8fcf3f"]]), { __name: "TsMark" });
// app/pages/about.vue?vue&type=script&setup=true&lang.ts
var ResumePdf = "/DossLauren_Resume2026.pdf";
var about_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "about",
	__ssrInlineRender: true,
	setup(__props) {
		useSeoMeta({
			title: `About | ${PROFILE.name}`,
			description: `${PROFILE.description}, and creative problem solver based in ${PROFILE.location}.`
		});
		const ACCENT_STICKERS = [
			{
				id: "vue",
				shape: "heart",
				color: "#41B883",
				icon: "fa-brands fa-vuejs",
				tilt: -14,
				iconScale: 1.3
			},
			{
				id: "ts",
				shape: "burst",
				color: "#3178C6",
				icon: "ts-mark",
				tilt: 12
			},
			{
				id: "html",
				shape: "squircle",
				color: "#E34F26",
				icon: "fa-brands fa-html5",
				tilt: 9
			},
			{
				id: "csharp",
				shape: "hexagon",
				color: "#9B4F96",
				icon: "fa-solid fa-code",
				tilt: -8
			},
			{
				id: "figma",
				shape: "star",
				color: "#F24E1E",
				icon: "fa-brands fa-figma",
				tilt: 7
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			const _component_font_awesome_icon = resolveComponent("font-awesome-icon");
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "about" }, _attrs))} data-v-a59749ae><div class="about-body" data-v-a59749ae>`);
			_push(ssrRenderComponent(PageHeader_default, { class: "about-title" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<div data-v-a59749ae${_scopeId}>About</div>`);
					else return [createVNode("div", null, "About")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Panel_default, { class: "bio-container" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="col bio-img" data-v-a59749ae${_scopeId}>`);
						_push(ssrRenderComponent(_sfc_main, {
							src: "/portrait.jpg",
							class: "bio-portrait border-sm",
							alt: ("PROFILE" in _ctx ? _ctx.PROFILE : unref(PROFILE)).name
						}, null, _parent, _scopeId));
						_push(`</div>`);
						_push(ssrRenderComponent(AppSection_default, {
							title: "Basics",
							class: "bio-basics"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(DetailRow_default, {
										label: "Title",
										value: ("PROFILE" in _ctx ? _ctx.PROFILE : unref(PROFILE)).shortDescription
									}, null, _parent, _scopeId));
									_push(ssrRenderComponent(DetailRow_default, {
										label: "Located",
										value: ("PROFILE" in _ctx ? _ctx.PROFILE : unref(PROFILE)).location
									}, null, _parent, _scopeId));
									_push(ssrRenderComponent(DetailRow_default, {
										label: "Pronouns",
										value: ("PROFILE" in _ctx ? _ctx.PROFILE : unref(PROFILE)).pronouns
									}, null, _parent, _scopeId));
									_push(ssrRenderComponent(DetailRow_default, {
										label: "Pup's Name",
										value: ("PROFILE" in _ctx ? _ctx.PROFILE : unref(PROFILE)).pet
									}, null, _parent, _scopeId));
								} else return [
									createVNode(DetailRow_default, {
										label: "Title",
										value: ("PROFILE" in _ctx ? _ctx.PROFILE : unref(PROFILE)).shortDescription
									}, null, 8, ["value"]),
									createVNode(DetailRow_default, {
										label: "Located",
										value: ("PROFILE" in _ctx ? _ctx.PROFILE : unref(PROFILE)).location
									}, null, 8, ["value"]),
									createVNode(DetailRow_default, {
										label: "Pronouns",
										value: ("PROFILE" in _ctx ? _ctx.PROFILE : unref(PROFILE)).pronouns
									}, null, 8, ["value"]),
									createVNode(DetailRow_default, {
										label: "Pup's Name",
										value: ("PROFILE" in _ctx ? _ctx.PROFILE : unref(PROFILE)).pet
									}, null, 8, ["value"])
								];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(AppSection_default, {
							"show-header": false,
							tone: "dark",
							class: "bio-typing"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="message-text" data-v-a59749ae${_scopeId}>I&#39;m Lauren </div>`);
									_push(ssrRenderComponent(ClientOnly, null, null, _parent, _scopeId));
								} else return [createVNode("div", { class: "message-text" }, "I'm Lauren "), createVNode(ClientOnly)];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(AppSection_default, {
							title: "Interests",
							class: "bio-interests"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="interest-wrap" data-v-a59749ae${_scopeId}><ul class="interest-grid" data-v-a59749ae${_scopeId}><!--[-->`);
									ssrRenderList("INTERESTS" in _ctx ? _ctx.INTERESTS : unref(INTERESTS), (item) => {
										_push(`<li class="interest-tile" data-v-a59749ae${_scopeId}><span class="interest-icons" aria-hidden="true" data-v-a59749ae${_scopeId}>`);
										_push(ssrRenderComponent(_component_font_awesome_icon, {
											icon: item.prependIcon,
											size: "xl"
										}, null, _parent, _scopeId));
										if (item.appendIcon) _push(ssrRenderComponent(_component_font_awesome_icon, {
											icon: item.appendIcon,
											size: "xl"
										}, null, _parent, _scopeId));
										else _push(`<!---->`);
										_push(`</span><span class="interest-label" data-v-a59749ae${_scopeId}>${ssrInterpolate(item.label)}</span></li>`);
									});
									_push(`<!--]--></ul></div>`);
								} else return [createVNode("div", { class: "interest-wrap" }, [createVNode("ul", { class: "interest-grid" }, [(openBlock(true), createBlock(Fragment, null, renderList("INTERESTS" in _ctx ? _ctx.INTERESTS : unref(INTERESTS), (item) => {
									return openBlock(), createBlock("li", {
										key: item.label,
										class: "interest-tile"
									}, [createVNode("span", {
										class: "interest-icons",
										"aria-hidden": "true"
									}, [createVNode(_component_font_awesome_icon, {
										icon: item.prependIcon,
										size: "xl"
									}, null, 8, ["icon"]), item.appendIcon ? (openBlock(), createBlock(_component_font_awesome_icon, {
										key: 0,
										icon: item.appendIcon,
										size: "xl"
									}, null, 8, ["icon"])) : createCommentVNode("", true)]), createVNode("span", { class: "interest-label" }, toDisplayString(item.label), 1)]);
								}), 128))])])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(AppSection_default, {
							title: "Currently",
							class: "bio-currently"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="currently-list" data-v-a59749ae${_scopeId}><!--[-->`);
									ssrRenderList("CURRENTLY" in _ctx ? _ctx.CURRENTLY : unref(CURRENTLY), (item) => {
										_push(ssrRenderComponent(DetailRow_default, {
											key: item.label,
											label: item.label,
											value: item.value
										}, null, _parent, _scopeId));
									});
									_push(`<!--]--></div>`);
								} else return [createVNode("div", { class: "currently-list" }, [(openBlock(true), createBlock(Fragment, null, renderList("CURRENTLY" in _ctx ? _ctx.CURRENTLY : unref(CURRENTLY), (item) => {
									return openBlock(), createBlock(DetailRow_default, {
										key: item.label,
										label: item.label,
										value: item.value
									}, null, 8, ["label", "value"]);
								}), 128))])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`<div class="col bio-cta" data-v-a59749ae${_scopeId}><a${ssrRenderAttr("href", ResumePdf)} target="_blank" data-v-a59749ae${_scopeId}>`);
						_push(ssrRenderComponent(AppButton_default, {
							variant: "accent",
							class: "resume-btn"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(` View Resume `);
								else return [createTextVNode(" View Resume ")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</a></div><div class="bio-stickers" aria-hidden="true" data-v-a59749ae${_scopeId}><!--[-->`);
						ssrRenderList(ACCENT_STICKERS, (s) => {
							_push(ssrRenderComponent(AppSticker_default, {
								key: s.id,
								class: ["accent-sticker", `accent-sticker--${s.id}`],
								shape: s.shape,
								color: s.color,
								tilt: s.tilt,
								style: { "--icon-scale": s.iconScale ?? 1 }
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										if (s.icon === "ts-mark") _push(ssrRenderComponent(TsMark_default, null, null, _parent, _scopeId));
										else _push(ssrRenderComponent(_component_font_awesome_icon, {
											icon: s.icon,
											size: "2x"
										}, null, _parent, _scopeId));
									} else return [s.icon === "ts-mark" ? (openBlock(), createBlock(TsMark_default, { key: 0 })) : (openBlock(), createBlock(_component_font_awesome_icon, {
										key: 1,
										icon: s.icon,
										size: "2x"
									}, null, 8, ["icon"]))];
								}),
								_: 2
							}, _parent, _scopeId));
						});
						_push(`<!--]--></div>`);
					} else return [
						createVNode("div", { class: "col bio-img" }, [createVNode(_sfc_main, {
							src: "/portrait.jpg",
							class: "bio-portrait border-sm",
							alt: ("PROFILE" in _ctx ? _ctx.PROFILE : unref(PROFILE)).name
						}, null, 8, ["alt"])]),
						createVNode(AppSection_default, {
							title: "Basics",
							class: "bio-basics"
						}, {
							default: withCtx(() => [
								createVNode(DetailRow_default, {
									label: "Title",
									value: ("PROFILE" in _ctx ? _ctx.PROFILE : unref(PROFILE)).shortDescription
								}, null, 8, ["value"]),
								createVNode(DetailRow_default, {
									label: "Located",
									value: ("PROFILE" in _ctx ? _ctx.PROFILE : unref(PROFILE)).location
								}, null, 8, ["value"]),
								createVNode(DetailRow_default, {
									label: "Pronouns",
									value: ("PROFILE" in _ctx ? _ctx.PROFILE : unref(PROFILE)).pronouns
								}, null, 8, ["value"]),
								createVNode(DetailRow_default, {
									label: "Pup's Name",
									value: ("PROFILE" in _ctx ? _ctx.PROFILE : unref(PROFILE)).pet
								}, null, 8, ["value"])
							]),
							_: 1
						}),
						createVNode(AppSection_default, {
							"show-header": false,
							tone: "dark",
							class: "bio-typing"
						}, {
							default: withCtx(() => [createVNode("div", { class: "message-text" }, "I'm Lauren "), createVNode(ClientOnly)]),
							_: 1
						}),
						createVNode(AppSection_default, {
							title: "Interests",
							class: "bio-interests"
						}, {
							default: withCtx(() => [createVNode("div", { class: "interest-wrap" }, [createVNode("ul", { class: "interest-grid" }, [(openBlock(true), createBlock(Fragment, null, renderList("INTERESTS" in _ctx ? _ctx.INTERESTS : unref(INTERESTS), (item) => {
								return openBlock(), createBlock("li", {
									key: item.label,
									class: "interest-tile"
								}, [createVNode("span", {
									class: "interest-icons",
									"aria-hidden": "true"
								}, [createVNode(_component_font_awesome_icon, {
									icon: item.prependIcon,
									size: "xl"
								}, null, 8, ["icon"]), item.appendIcon ? (openBlock(), createBlock(_component_font_awesome_icon, {
									key: 0,
									icon: item.appendIcon,
									size: "xl"
								}, null, 8, ["icon"])) : createCommentVNode("", true)]), createVNode("span", { class: "interest-label" }, toDisplayString(item.label), 1)]);
							}), 128))])])]),
							_: 1
						}),
						createVNode(AppSection_default, {
							title: "Currently",
							class: "bio-currently"
						}, {
							default: withCtx(() => [createVNode("div", { class: "currently-list" }, [(openBlock(true), createBlock(Fragment, null, renderList("CURRENTLY" in _ctx ? _ctx.CURRENTLY : unref(CURRENTLY), (item) => {
								return openBlock(), createBlock(DetailRow_default, {
									key: item.label,
									label: item.label,
									value: item.value
								}, null, 8, ["label", "value"]);
							}), 128))])]),
							_: 1
						}),
						createVNode("div", { class: "col bio-cta" }, [createVNode("a", {
							href: ResumePdf,
							target: "_blank"
						}, [createVNode(AppButton_default, {
							variant: "accent",
							class: "resume-btn"
						}, {
							default: withCtx(() => [createTextVNode(" View Resume ")]),
							_: 1
						})])]),
						createVNode("div", {
							class: "bio-stickers",
							"aria-hidden": "true"
						}, [(openBlock(), createBlock(Fragment, null, renderList(ACCENT_STICKERS, (s) => {
							return createVNode(AppSticker_default, {
								key: s.id,
								class: ["accent-sticker", `accent-sticker--${s.id}`],
								shape: s.shape,
								color: s.color,
								tilt: s.tilt,
								style: { "--icon-scale": s.iconScale ?? 1 }
							}, {
								default: withCtx(() => [s.icon === "ts-mark" ? (openBlock(), createBlock(TsMark_default, { key: 0 })) : (openBlock(), createBlock(_component_font_awesome_icon, {
									key: 1,
									icon: s.icon,
									size: "2x"
								}, null, 8, ["icon"]))]),
								_: 2
							}, 1032, [
								"class",
								"shape",
								"color",
								"tilt",
								"style"
							]);
						}), 64))])
					];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="about-footer footer" data-v-a59749ae>`);
			_push(ssrRenderComponent(Footer_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<p data-v-a59749ae${_scopeId}>Questions? Comments? Magic the Gathering strategies? Interested in working together?</p>`);
						_push(ssrRenderNuxtLink(NuxtLink, { to: "/contact" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`Get in touch...`);
								else return [createTextVNode("Get in touch...")];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode("p", null, "Questions? Comments? Magic the Gathering strategies? Interested in working together?"), createVNode(NuxtLink, { to: "/contact" }, {
						default: withCtx(() => [createTextVNode("Get in touch...")]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div></section>`);
		};
	}
});
// app/pages/about.vue
var _sfc_setup = about_vue_vue_type_script_setup_true_lang_default.setup;
about_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/about.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var about_default = /*#__PURE__*/ _plugin_vue_export_helper_default(about_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-a59749ae"]]);

export { about_default as default };
//# sourceMappingURL=about-7CnbCp_c.mjs.map
