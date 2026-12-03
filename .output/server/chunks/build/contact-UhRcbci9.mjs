import { u as useSeoMeta, P as PageHeader_default, a as Panel_default, F as Footer_default } from './Footer-3SkdZVHu.mjs';
import { P as PROFILE, s as ssrRenderList, S as SOCIAL_LINKS, r as renderList } from './render-list-B6Ki1YcF.mjs';
import { A as AppSection_default } from './AppSection-D1723nQk.mjs';
import { _ as _plugin_vue_export_helper_default } from '../virtual/entry.mjs';
import { B as defineComponent, P as resolveComponent, E as ssrRenderAttrs, G as mergeProps, g as ssrRenderComponent, F as withCtx, j as createVNode, U as ssrRenderAttr, u as unref, H as ssrInterpolate, V as createTextVNode, T as toDisplayString, Q as openBlock, R as createBlock, O as Fragment, z as useSSRContext } from '../_/vue.mjs';
import 'nostics';
import 'unhead/plugins';
import 'unhead/utils';
import '../_/nitro.mjs';
import 'unhead/server';
import 'unhead/legacy';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'ipx';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'devalue';
import 'nostics/formatters/ansi';
import 'vue-router';
import '@fortawesome/fontawesome-svg-core';
import '@fortawesome/free-solid-svg-icons';
import '@fortawesome/free-regular-svg-icons';
import '@fortawesome/free-brands-svg-icons';

// app/components/YtMusicMark.vue
var _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	_push(`<svg${ssrRenderAttrs(mergeProps({
		class: "svg-inline--fa",
		viewBox: "0 0 24 24",
		"aria-hidden": "true",
		focusable: "false"
	}, _attrs))}><path fill="currentColor" fill-rule="evenodd" d="M12 1a11 11 0 1 0 0 22a11 11 0 1 0 0-22z
         M12 5.2a6.8 6.8 0 1 1 0 13.6a6.8 6.8 0 1 1 0-13.6z
         M12 6.4a5.6 5.6 0 1 0 0 11.2a5.6 5.6 0 1 0 0-11.2z
         M10 9.2v5.6l4.8-2.8z"></path></svg>`);
}
var _sfc_setup$1 = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/YtMusicMark.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var YtMusicMark_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(_sfc_main, [["ssrRender", _sfc_ssrRender]]), { __name: "YtMusicMark" });
// app/pages/contact.vue?vue&type=script&setup=true&lang.ts
var contact_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "contact",
	__ssrInlineRender: true,
	setup(__props) {
		useSeoMeta({
			title: `Contact | ${PROFILE.name}`,
			description: `Get in touch with ${PROFILE.name} — ${PROFILE.description}.`
		});
		const [emailLocal, emailDomain] = PROFILE.email.split("@");
		const FIND_ME_LINKS = [
			{
				label: "GitHub",
				icon: "fa-brands fa-github",
				href: SOCIAL_LINKS.github
			},
			{
				label: "LinkedIn",
				icon: "fa-brands fa-linkedin",
				href: SOCIAL_LINKS.linkedin
			},
			{
				label: "Figma",
				icon: "fa-brands fa-figma",
				href: SOCIAL_LINKS.figma
			},
			{
				label: "Twitter",
				icon: "fa-brands fa-twitter",
				href: SOCIAL_LINKS.twitter
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			const _component_font_awesome_icon = resolveComponent("font-awesome-icon");
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "contact" }, _attrs))} data-v-3ff70963>`);
			_push(ssrRenderComponent(PageHeader_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<div data-v-3ff70963${_scopeId}>Contact</div>`);
					else return [createVNode("div", null, "Contact")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Panel_default, { class: "contact-panel" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(AppSection_default, {
							"show-header": false,
							tone: "dark",
							class: "contact-message"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<h1 class="message-title" data-v-3ff70963${_scopeId}>Let&#39;s Build Something Awesome Together!</h1><h2 class="message-subtitle" data-v-3ff70963${_scopeId}>Get in Touch</h2><a target="_blank"${ssrRenderAttr("href", `mailto:${("PROFILE" in _ctx ? _ctx.PROFILE : unref(PROFILE)).email}?subject=Let's work together`)} class="email" data-v-3ff70963${_scopeId}>${ssrInterpolate(unref(emailLocal))}`);
									_push(ssrRenderComponent(_component_font_awesome_icon, { icon: "fa-solid fa-at" }, null, _parent, _scopeId));
									_push(`${ssrInterpolate(unref(emailDomain))}</a>`);
								} else return [
									createVNode("h1", { class: "message-title" }, "Let's Build Something Awesome Together!"),
									createVNode("h2", { class: "message-subtitle" }, "Get in Touch"),
									createVNode("a", {
										target: "_blank",
										href: `mailto:${("PROFILE" in _ctx ? _ctx.PROFILE : unref(PROFILE)).email}?subject=Let's work together`,
										class: "email"
									}, [
										createTextVNode(toDisplayString(unref(emailLocal)), 1),
										createVNode(_component_font_awesome_icon, { icon: "fa-solid fa-at" }),
										createTextVNode(toDisplayString(unref(emailDomain)), 1)
									], 8, ["href"])
								];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(AppSection_default, {
							title: "Find Me",
							class: "contact-links"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<ul class="link-grid" data-v-3ff70963${_scopeId}><!--[-->`);
									ssrRenderList(FIND_ME_LINKS, (link) => {
										_push(`<li data-v-3ff70963${_scopeId}><a${ssrRenderAttr("href", link.href)} target="_blank" rel="noopener" class="link-tile" data-v-3ff70963${_scopeId}>`);
										_push(ssrRenderComponent(_component_font_awesome_icon, {
											icon: link.icon,
											class: "link-icon",
											"aria-hidden": "true"
										}, null, _parent, _scopeId));
										_push(`<span class="link-label" data-v-3ff70963${_scopeId}>${ssrInterpolate(link.label)}</span></a></li>`);
									});
									_push(`<!--]--></ul>`);
								} else return [createVNode("ul", { class: "link-grid" }, [(openBlock(), createBlock(Fragment, null, renderList(FIND_ME_LINKS, (link) => {
									return createVNode("li", { key: link.label }, [createVNode("a", {
										href: link.href,
										target: "_blank",
										rel: "noopener",
										class: "link-tile"
									}, [createVNode(_component_font_awesome_icon, {
										icon: link.icon,
										class: "link-icon",
										"aria-hidden": "true"
									}, null, 8, ["icon"]), createVNode("span", { class: "link-label" }, toDisplayString(link.label), 1)], 8, ["href"])]);
								}), 64))])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(AppSection_default, {
						"show-header": false,
						tone: "dark",
						class: "contact-message"
					}, {
						default: withCtx(() => [
							createVNode("h1", { class: "message-title" }, "Let's Build Something Awesome Together!"),
							createVNode("h2", { class: "message-subtitle" }, "Get in Touch"),
							createVNode("a", {
								target: "_blank",
								href: `mailto:${("PROFILE" in _ctx ? _ctx.PROFILE : unref(PROFILE)).email}?subject=Let's work together`,
								class: "email"
							}, [
								createTextVNode(toDisplayString(unref(emailLocal)), 1),
								createVNode(_component_font_awesome_icon, { icon: "fa-solid fa-at" }),
								createTextVNode(toDisplayString(unref(emailDomain)), 1)
							], 8, ["href"])
						]),
						_: 1
					}), createVNode(AppSection_default, {
						title: "Find Me",
						class: "contact-links"
					}, {
						default: withCtx(() => [createVNode("ul", { class: "link-grid" }, [(openBlock(), createBlock(Fragment, null, renderList(FIND_ME_LINKS, (link) => {
							return createVNode("li", { key: link.label }, [createVNode("a", {
								href: link.href,
								target: "_blank",
								rel: "noopener",
								class: "link-tile"
							}, [createVNode(_component_font_awesome_icon, {
								icon: link.icon,
								class: "link-icon",
								"aria-hidden": "true"
							}, null, 8, ["icon"]), createVNode("span", { class: "link-label" }, toDisplayString(link.label), 1)], 8, ["href"])]);
						}), 64))])]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`<div class="contact-footer footer" data-v-3ff70963>`);
			_push(ssrRenderComponent(Footer_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<p data-v-3ff70963${_scopeId}>Let&#39;s chat! You can find me here as well: </p><div class="footer-icon-group" data-v-3ff70963${_scopeId}><a target="_blank" rel="noopener"${ssrRenderAttr("href", ("SOCIAL_LINKS" in _ctx ? _ctx.SOCIAL_LINKS : unref(SOCIAL_LINKS)).discord)} aria-label="Discord" data-v-3ff70963${_scopeId}>`);
						_push(ssrRenderComponent(_component_font_awesome_icon, {
							icon: "fa-brands fa-discord",
							size: "xl",
							class: "footer-icon"
						}, null, _parent, _scopeId));
						_push(`</a><a target="_blank" rel="noopener"${ssrRenderAttr("href", ("SOCIAL_LINKS" in _ctx ? _ctx.SOCIAL_LINKS : unref(SOCIAL_LINKS)).steam)} aria-label="Steam" data-v-3ff70963${_scopeId}>`);
						_push(ssrRenderComponent(_component_font_awesome_icon, {
							icon: "fa-brands fa-steam",
							size: "xl",
							class: "footer-icon"
						}, null, _parent, _scopeId));
						_push(`</a><a target="_blank" rel="noopener"${ssrRenderAttr("href", ("SOCIAL_LINKS" in _ctx ? _ctx.SOCIAL_LINKS : unref(SOCIAL_LINKS)).youtubeMusic)} aria-label="YouTube Music" data-v-3ff70963${_scopeId}>`);
						_push(ssrRenderComponent(YtMusicMark_default, { class: "fa-xl footer-icon" }, null, _parent, _scopeId));
						_push(`</a></div>`);
					} else return [createVNode("p", null, "Let's chat! You can find me here as well: "), createVNode("div", { class: "footer-icon-group" }, [
						createVNode("a", {
							target: "_blank",
							rel: "noopener",
							href: ("SOCIAL_LINKS" in _ctx ? _ctx.SOCIAL_LINKS : unref(SOCIAL_LINKS)).discord,
							"aria-label": "Discord"
						}, [createVNode(_component_font_awesome_icon, {
							icon: "fa-brands fa-discord",
							size: "xl",
							class: "footer-icon"
						})], 8, ["href"]),
						createVNode("a", {
							target: "_blank",
							rel: "noopener",
							href: ("SOCIAL_LINKS" in _ctx ? _ctx.SOCIAL_LINKS : unref(SOCIAL_LINKS)).steam,
							"aria-label": "Steam"
						}, [createVNode(_component_font_awesome_icon, {
							icon: "fa-brands fa-steam",
							size: "xl",
							class: "footer-icon"
						})], 8, ["href"]),
						createVNode("a", {
							target: "_blank",
							rel: "noopener",
							href: ("SOCIAL_LINKS" in _ctx ? _ctx.SOCIAL_LINKS : unref(SOCIAL_LINKS)).youtubeMusic,
							"aria-label": "YouTube Music"
						}, [createVNode(YtMusicMark_default, { class: "fa-xl footer-icon" })], 8, ["href"])
					])];
				}),
				_: 1
			}, _parent));
			_push(`</div></section>`);
		};
	}
});
// app/pages/contact.vue
var _sfc_setup = contact_vue_vue_type_script_setup_true_lang_default.setup;
contact_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/contact.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var contact_default = /*#__PURE__*/ _plugin_vue_export_helper_default(contact_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-3ff70963"]]);

export { contact_default as default };
//# sourceMappingURL=contact-UhRcbci9.mjs.map
