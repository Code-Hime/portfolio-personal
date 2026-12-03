import { s as ssrRenderNuxtLink, N as NuxtLink } from './nuxt-link-BlnUv3SV.mjs';
import { _ as _plugin_vue_export_helper_default, b as stateDiagnostics, u as useNuxtApp } from '../virtual/entry.mjs';
import { P as PROFILE, s as ssrRenderList, N as NAV_LINKS } from './render-list-B6Ki1YcF.mjs';
import { E as ssrRenderAttrs, G as mergeProps, g as ssrRenderComponent, Z as ssrRenderSlot, B as defineComponent, F as withCtx, H as ssrInterpolate, u as unref, V as createTextVNode, T as toDisplayString, j as createVNode, w as toRef, a1 as onScopeDispose, A as isRef, D as computed, q as getCurrentScope, z as useSSRContext } from '../_/vue.mjs';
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
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'nostics';
import 'devalue';
import 'nostics/formatters/ansi';
import 'vue-router';
import '@fortawesome/fontawesome-svg-core';
import '@fortawesome/free-solid-svg-icons';
import '@fortawesome/free-regular-svg-icons';
import '@fortawesome/free-brands-svg-icons';

// node_modules/nuxt/dist/app/composables/state.js
var useStateKeyPrefix = "$s";
function useState(...args) {
	const autoKey = typeof args[args.length - 1] === "string" ? args.pop() : void 0;
	if (typeof args[0] !== "string") args.unshift(autoKey);
	const [_key, init] = args;
	if (!_key || typeof _key !== "string") throw stateDiagnostics.NUXT_E7009({ key: _key });
	if (init !== void 0 && typeof init !== "function") throw stateDiagnostics.NUXT_E7007({ type: typeof init });
	const key = useStateKeyPrefix + _key;
	const nuxtApp = useNuxtApp();
	const state = toRef(nuxtApp.payload.state, key);
	if (init) {
		const inits = nuxtApp._state[key] ||= /* @__PURE__ */ new Map();
		const scope = getCurrentScope();
		if (!inits.has(scope)) {
			inits.set(scope, init);
			if (scope) onScopeDispose(() => {
				inits.delete(scope);
				if (!inits.size && nuxtApp._state[key] === inits) delete nuxtApp._state[key];
			});
		}
	}
	if (state.value === void 0 && init) {
		const initialValue = init();
		if (isRef(initialValue)) {
			nuxtApp.payload.state[key] = initialValue;
			return state;
		}
		state.value = initialValue;
	}
	return state;
}
// app/composables/useNavigation.ts
var useNavigation = () => {
	const isNavOpen = useState("nav-open", () => false);
	const toggleNav = () => {
		isNavOpen.value = !isNavOpen.value;
	};
	const closeNav = () => {
		isNavOpen.value = false;
	};
	const openNav = () => {
		isNavOpen.value = true;
	};
	return {
		isNavOpen,
		toggleNav,
		closeNav,
		openNav
	};
};
// app/components/MobileNav.vue?vue&type=script&setup=true&lang.ts
var MobileNav_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "MobileNav",
	__ssrInlineRender: true,
	setup(__props) {
		const { isNavOpen} = useNavigation();
		const isActive = computed(() => {
			return isNavOpen.value;
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({
				id: "mobile--nav",
				class: { "active": unref(isActive) }
			}, _attrs))} data-v-e1078a30>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, () => {
				_push(`<div class="mobile--nav-container" data-v-e1078a30><button type="button" class="mobile--nav-button" title="Menu" data-v-e1078a30><span class="mobile--nav-bar mobile--nav-bar--1" data-v-e1078a30></span><span class="mobile--nav-bar mobile--nav-bar--2" data-v-e1078a30></span><span class="mobile--nav-bar mobile--nav-bar--3" data-v-e1078a30></span></button></div>`);
			}, _push, _parent);
			_push(`</div>`);
		};
	}
});
// app/components/MobileNav.vue
var _sfc_setup$4 = MobileNav_vue_vue_type_script_setup_true_lang_default.setup;
MobileNav_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/MobileNav.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var MobileNav_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(MobileNav_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-e1078a30"]]), { __name: "MobileNav" });
// app/components/NavLinks.vue?vue&type=script&setup=true&lang.ts
var NavLinks_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "NavLinks",
	__ssrInlineRender: true,
	props: { variant: { default: "topnav" } },
	emits: ["linkClick"],
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			ssrRenderList("NAV_LINKS" in _ctx ? _ctx.NAV_LINKS : unref(NAV_LINKS), (link) => {
				_push(ssrRenderNuxtLink(NuxtLink, {
					key: link.to,
					to: link.to,
					class: ["nav-link", `nav-link--${__props.variant}`],
					onClick: ($event) => _ctx.$emit("linkClick")
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(link.label)}`);
						else return [createTextVNode(toDisplayString(link.label), 1)];
					}),
					_: 2
				}, _parent));
			});
			_push(`<!--]-->`);
		};
	}
});
// app/components/NavLinks.vue
var _sfc_setup$3 = NavLinks_vue_vue_type_script_setup_true_lang_default.setup;
NavLinks_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/NavLinks.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var NavLinks_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(NavLinks_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-3b962ad1"]]), { __name: "NavLinks" });
// app/components/SidebarNav.vue?vue&type=script&setup=true&lang.ts
var SidebarNav_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "SidebarNav",
	__ssrInlineRender: true,
	setup(__props) {
		const { isNavOpen} = useNavigation();
		const isPanelOpen = computed(() => {
			return isNavOpen.value;
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "sidebar" }, _attrs))} data-v-53d75086>`);
			if (unref(isPanelOpen)) _push(`<div class="sidebar-backdrop" data-v-53d75086></div>`);
			else _push(`<!---->`);
			if (unref(isPanelOpen)) {
				_push(`<div class="sidebar-panel shadow-box" data-v-53d75086>`);
				ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
				_push(`</div>`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/components/SidebarNav.vue
var _sfc_setup$2 = SidebarNav_vue_vue_type_script_setup_true_lang_default.setup;
SidebarNav_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/SidebarNav.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var SidebarNav_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(SidebarNav_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-53d75086"]]), { __name: "SidebarNav" });
// app/components/AppHeader.vue?vue&type=script&setup=true&lang.ts
var AppHeader_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AppHeader",
	__ssrInlineRender: true,
	setup(__props) {
		const { closeNav } = useNavigation();
		function closeSidebarPanel() {
			closeNav();
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<header${ssrRenderAttrs(_attrs)} data-v-9ab8e7d1><nav class="nav-group" data-v-9ab8e7d1><div class="accent-text nav-logo" data-v-9ab8e7d1>`);
			_push(ssrRenderNuxtLink(NuxtLink, {
				class: "logo",
				to: "/about"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(("PROFILE" in _ctx ? _ctx.PROFILE : unref(PROFILE)).name)}`);
					else return [createTextVNode(toDisplayString(("PROFILE" in _ctx ? _ctx.PROFILE : unref(PROFILE)).name), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(MobileNav_default, { class: "nav-mobile-toggle" }, null, _parent));
			_push(`<div class="nav-desktop-links" data-v-9ab8e7d1>`);
			_push(ssrRenderComponent(NavLinks_default, null, null, _parent));
			_push(`</div></nav>`);
			_push(ssrRenderComponent(SidebarNav_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="sidebar-panel-nav" data-v-9ab8e7d1${_scopeId}>`);
						_push(ssrRenderComponent(NavLinks_default, {
							variant: "sidebar",
							onLinkClick: closeSidebarPanel
						}, null, _parent, _scopeId));
						_push(`</div>`);
					} else return [createVNode("div", { class: "sidebar-panel-nav" }, [createVNode(NavLinks_default, {
						variant: "sidebar",
						onLinkClick: closeSidebarPanel
					})])];
				}),
				_: 1
			}, _parent));
			_push(`</header>`);
		};
	}
});
// app/components/AppHeader.vue
var _sfc_setup$1 = AppHeader_vue_vue_type_script_setup_true_lang_default.setup;
AppHeader_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppHeader.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var AppHeader_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(AppHeader_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-9ab8e7d1"]]), { __name: "AppHeader" });
// app/layouts/default.vue
var _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({
		id: "nav",
		class: "navbar"
	}, _attrs))}>`);
	_push(ssrRenderComponent(AppHeader_default, null, null, _parent));
	_push(`<div class="container-view">`);
	ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
	_push(`</div></div>`);
}
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var default_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["ssrRender", _sfc_ssrRender]]);

export { default_default as default };
//# sourceMappingURL=default-C6ahFYaf.mjs.map
