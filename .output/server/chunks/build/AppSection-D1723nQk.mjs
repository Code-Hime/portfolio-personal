import { _ as _plugin_vue_export_helper_default } from '../virtual/entry.mjs';
import { B as defineComponent, E as ssrRenderAttrs, G as mergeProps, H as ssrInterpolate, Y as ssrRenderClass, Z as ssrRenderSlot, z as useSSRContext } from '../_/vue.mjs';

// app/components/AppSection.vue?vue&type=script&setup=true&lang.ts
var AppSection_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AppSection",
	__ssrInlineRender: true,
	props: {
		title: {},
		showHeader: {
			type: Boolean,
			default: true
		},
		tone: { default: "light" }
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: ["app-section col border-sm", { "app-section--dark": __props.tone === "dark" }] }, _attrs))} data-v-63b7eec7>`);
			if (__props.showHeader) {
				_push(`<div class="app-section-header" data-v-63b7eec7>`);
				if (__props.title) _push(`<div class="app-section-head-text" data-v-63b7eec7>${ssrInterpolate(__props.title)}:</div>`);
				else _push(`<!---->`);
				_push(`</div>`);
			} else _push(`<!---->`);
			_push(`<div class="${ssrRenderClass([{ "app-section-content--no-header": !__props.showHeader }, "app-section-content"])}" data-v-63b7eec7>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</div></div>`);
		};
	}
});
// app/components/AppSection.vue
var _sfc_setup = AppSection_vue_vue_type_script_setup_true_lang_default.setup;
AppSection_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppSection.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var AppSection_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(AppSection_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-63b7eec7"]]), { __name: "AppSection" });

export { AppSection_default as A };
//# sourceMappingURL=AppSection-D1723nQk.mjs.map
