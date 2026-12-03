import { s as ssrRenderNuxtLink, N as NuxtLink } from './nuxt-link-BlnUv3SV.mjs';
import { u as useSeoMeta, P as PageHeader_default, F as Footer_default, a as Panel_default } from './Footer-3SkdZVHu.mjs';
import { P as PROFILE, s as ssrRenderList, a as PROJECTS, D as DESIGNS } from './render-list-B6Ki1YcF.mjs';
import { A as AppButton_default, _ as _sfc_main } from './AppButton-CcFVKQaB.mjs';
import { _ as _plugin_vue_export_helper_default } from '../virtual/entry.mjs';
import { B as defineComponent, E as ssrRenderAttrs, G as mergeProps, g as ssrRenderComponent, F as withCtx, j as createVNode, V as createTextVNode, u as unref, J as ref, H as ssrInterpolate, T as toDisplayString, P as resolveComponent, U as ssrRenderAttr, D as computed, z as useSSRContext } from '../_/vue.mjs';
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

// app/components/Card.vue?vue&type=script&setup=true&lang.ts
var Card_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Card",
	__ssrInlineRender: true,
	props: {
		projectName: { default: "Project Name" },
		descText: { default: "" },
		imageUrl: { default: "/" },
		imageAltText: { default: "No image loaded, placeholder image shown" },
		roleText: { default: "" }
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(Panel_default, mergeProps({ class: "card" }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="card-header" data-v-374a686b${_scopeId}><p class="header-text" data-v-374a686b${_scopeId}>${ssrInterpolate(__props.projectName)}</p></div><div class="roles" data-v-374a686b${_scopeId}><p class="roles-title" data-v-374a686b${_scopeId}>Role(s):</p><p data-v-374a686b${_scopeId}>${ssrInterpolate(__props.roleText)}</p></div><div class="thumb-img" data-v-374a686b${_scopeId}>`);
						_push(ssrRenderComponent(_sfc_main, {
							alt: __props.imageAltText,
							src: __props.imageUrl,
							format: "webp",
							loading: "lazy"
						}, null, _parent, _scopeId));
						_push(`</div><div class="desc-text" data-v-374a686b${_scopeId}><p data-v-374a686b${_scopeId}>${ssrInterpolate(__props.descText)}</p></div>`);
					} else return [
						createVNode("div", { class: "card-header" }, [createVNode("p", { class: "header-text" }, toDisplayString(__props.projectName), 1)]),
						createVNode("div", { class: "roles" }, [createVNode("p", { class: "roles-title" }, "Role(s):"), createVNode("p", null, toDisplayString(__props.roleText), 1)]),
						createVNode("div", { class: "thumb-img" }, [createVNode(_sfc_main, {
							alt: __props.imageAltText,
							src: __props.imageUrl,
							format: "webp",
							loading: "lazy"
						}, null, 8, ["alt", "src"])]),
						createVNode("div", { class: "desc-text" }, [createVNode("p", null, toDisplayString(__props.descText), 1)])
					];
				}),
				_: 1
			}, _parent));
		};
	}
});
// app/components/Card.vue
var _sfc_setup$2 = Card_vue_vue_type_script_setup_true_lang_default.setup;
Card_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/Card.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var Card_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(Card_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-374a686b"]]), { __name: "Card" });
// app/components/DesignEmbed.vue?vue&type=script&setup=true&lang.ts
var DesignEmbed_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "DesignEmbed",
	__ssrInlineRender: true,
	props: {
		title: {},
		embedUrl: {},
		previewImage: {}
	},
	setup(__props) {
		const props = __props;
		const active = ref(false);
		const loaded = ref(false);
		const frameTitle = computed(() => `${props.title} (interactive Figma prototype)`);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_font_awesome_icon = resolveComponent("font-awesome-icon");
			_push(`<figure${ssrRenderAttrs(mergeProps({ class: "design-card" }, _attrs))} data-v-0688d956><div class="design-frame" data-v-0688d956>`);
			if (unref(active)) {
				_push(`<!--[--><iframe${ssrRenderAttr("src", __props.embedUrl)}${ssrRenderAttr("title", unref(frameTitle))} allowfullscreen data-v-0688d956></iframe>`);
				if (!unref(loaded)) _push(`<div class="design-loading" role="status" data-v-0688d956><span class="spinner" aria-hidden="true" data-v-0688d956></span> Loading prototype… </div>`);
				else _push(`<!---->`);
				_push(`<!--]-->`);
			} else {
				_push(`<button type="button" class="design-preview"${ssrRenderAttr("aria-label", `Load ${unref(frameTitle)}`)} data-v-0688d956>`);
				if (__props.previewImage) _push(ssrRenderComponent(_sfc_main, {
					src: __props.previewImage,
					alt: "",
					class: "preview-img",
					format: "webp",
					loading: "lazy"
				}, null, _parent));
				else {
					_push(`<span class="preview-placeholder" aria-hidden="true" data-v-0688d956>`);
					_push(ssrRenderComponent(_component_font_awesome_icon, { icon: "fa-brands fa-figma" }, null, _parent));
					_push(`</span>`);
				}
				_push(`<span class="preview-cta" aria-hidden="true" data-v-0688d956>`);
				_push(ssrRenderComponent(_component_font_awesome_icon, { icon: "fa-solid fa-play" }, null, _parent));
				_push(` View prototype </span></button>`);
			}
			_push(`</div><figcaption class="design-title" data-v-0688d956>${ssrInterpolate(__props.title)}</figcaption></figure>`);
		};
	}
});
// app/components/DesignEmbed.vue
var _sfc_setup$1 = DesignEmbed_vue_vue_type_script_setup_true_lang_default.setup;
DesignEmbed_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/DesignEmbed.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var DesignEmbed_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(DesignEmbed_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-0688d956"]]), { __name: "DesignEmbed" });
// app/pages/portfolio.vue?vue&type=script&setup=true&lang.ts
var portfolio_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "portfolio",
	__ssrInlineRender: true,
	setup(__props) {
		useSeoMeta({
			title: `Portfolio | ${PROFILE.name}`,
			description: "Development and design work by Lauren Doss."
		});
		const currentSelection = ref("");
		function updateCurrentSelection(type) {
			currentSelection.value = currentSelection.value === type ? "" : type;
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "portfolio" }, _attrs))} data-v-5bf113a0>`);
			_push(ssrRenderComponent(PageHeader_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<div data-v-5bf113a0${_scopeId}>Portfolio</div>`);
					else return [createVNode("div", null, "Portfolio")];
				}),
				_: 1
			}, _parent));
			_push(`<div class="portfolio-header" data-v-5bf113a0><div class="header-text" data-v-5bf113a0>Explore my work as a </div><div class="work-btn-grp" data-v-5bf113a0>`);
			_push(ssrRenderComponent(AppButton_default, {
				variant: "accent",
				active: unref(currentSelection) === "dev",
				class: "work-btn",
				onClick: ($event) => updateCurrentSelection("dev")
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Developer`);
					else return [createTextVNode("Developer")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(AppButton_default, {
				active: unref(currentSelection) === "design",
				class: "work-btn",
				onClick: ($event) => updateCurrentSelection("design")
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Designer`);
					else return [createTextVNode("Designer")];
				}),
				_: 1
			}, _parent));
			_push(`</div></div>`);
			if (unref(currentSelection) !== "") {
				_push(`<div class="portfolio-body" data-v-5bf113a0>`);
				if (unref(currentSelection) === "dev") {
					_push(`<div class="dev-work work-container" data-v-5bf113a0><!--[-->`);
					ssrRenderList("PROJECTS" in _ctx ? _ctx.PROJECTS : unref(PROJECTS), (project) => {
						_push(ssrRenderComponent(Card_default, {
							key: project.projectName,
							"project-name": project.projectName,
							"image-url": project.imageUrl,
							"image-alt-text": project.imageAltText,
							"desc-text": project.descText,
							"role-text": project.roleText
						}, null, _parent));
					});
					_push(`<!--]--></div>`);
				} else _push(`<!---->`);
				if (unref(currentSelection) === "design") {
					_push(`<div class="design-work work-container" data-v-5bf113a0><!--[-->`);
					ssrRenderList("DESIGNS" in _ctx ? _ctx.DESIGNS : unref(DESIGNS), (design) => {
						_push(ssrRenderComponent(DesignEmbed_default, {
							key: design.title,
							title: design.title,
							"embed-url": design.embedUrl,
							"preview-image": design.previewImage
						}, null, _parent));
					});
					_push(`<!--]--></div>`);
				} else _push(`<!---->`);
				_push(`</div>`);
			} else _push(`<!---->`);
			_push(`<div class="portfolio-footer footer" data-v-5bf113a0>`);
			_push(ssrRenderComponent(Footer_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<p data-v-5bf113a0${_scopeId}>Always more in the works! Like what you see?</p>`);
						_push(ssrRenderNuxtLink(NuxtLink, { to: "/contact" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`Let me know...`);
								else return [createTextVNode("Let me know...")];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode("p", null, "Always more in the works! Like what you see?"), createVNode(NuxtLink, { to: "/contact" }, {
						default: withCtx(() => [createTextVNode("Let me know...")]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div></section>`);
		};
	}
});
// app/pages/portfolio.vue
var _sfc_setup = portfolio_vue_vue_type_script_setup_true_lang_default.setup;
portfolio_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/portfolio.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var portfolio_default = /*#__PURE__*/ _plugin_vue_export_helper_default(portfolio_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-5bf113a0"]]);

export { portfolio_default as default };
//# sourceMappingURL=portfolio-Dj-SyyJL.mjs.map
