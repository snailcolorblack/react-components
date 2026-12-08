import { Fragment as e, jsx as t, jsxs as n } from "react/jsx-runtime";
import { Fragment as r, cloneElement as i, createContext as a, createElement as o, use as s, useCallback as c, useEffect as l, useId as u, useImperativeHandle as d, useLayoutEffect as f, useMemo as p, useRef as m, useState as h } from "react";
import { createPortal as g, useFormStatus as _ } from "react-dom";
var v = {
	text: "_text_t63my_11",
	h1: "_h1_t63my_55",
	h2: "_h2_t63my_60",
	h3: "_h3_t63my_65",
	h4: "_h4_t63my_70",
	h5: "_h5_t63my_75",
	h6: "_h6_t63my_79",
	p: "_p_t63my_83",
	caption: "_caption_t63my_104",
	note: "_note_t63my_108",
	lead: "_lead_t63my_112",
	subtitle: "_subtitle_t63my_116",
	inheritable: "_inheritable_t63my_122"
}, y = {
	h1: v.h1,
	h2: v.h2,
	h3: v.h3,
	h4: v.h4,
	h5: v.h5,
	h6: v.h6,
	p: v.p,
	caption: v.caption,
	note: v.note,
	lead: v.lead,
	subtitle: v.subtitle,
	inheritable: v.inheritable
}, b = {
	h1: "h1",
	h2: "h2",
	h3: "h3",
	h4: "h4",
	h5: "h5",
	h6: "h6",
	p: "p",
	span: "p",
	div: "p",
	li: "p",
	strong: "p",
	em: "p",
	label: "p",
	legend: "p",
	blockquote: "p",
	small: "note",
	figcaption: "caption"
}, x = {
	h1: "h1",
	h2: "h2",
	h3: "h3",
	h4: "h4",
	h5: "h5",
	h6: "h6",
	p: "p",
	caption: "p",
	note: "p",
	lead: "p",
	subtitle: "p",
	inheritable: "span"
};
function S({ as: e, variant: n, className: r = "", ...i }) {
	let a = e ?? (n ? x[n] : "p"), o = n ?? b[a], s = [
		v.text,
		y[o],
		r
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ t(a, {
		...i,
		className: s
	});
}
var C = {
	accordion: "_accordion_6ahxt_5",
	accordion_header: "_accordion_header_6ahxt_27",
	accordion_header__title: "_accordion_header__title_6ahxt_41",
	icon: "_icon_6ahxt_56",
	icon_default: "_icon_default_6ahxt_67",
	accordion_content: "_accordion_content_6ahxt_151"
};
//#endregion
//#region src/components/Accordion/Accordion.tsx
function w({ className: e = "", children: n, ...r }) {
	let i = [C.accordion, e].filter(Boolean).join(" ");
	return /* @__PURE__ */ t("details", {
		className: i,
		...r,
		children: n
	});
}
function T({ icon: e, as: r = "span", className: i = "", children: a, ...o }) {
	let s = [C.accordion_header, i].filter(Boolean).join(" ");
	return /* @__PURE__ */ n("summary", {
		className: s,
		...o,
		children: [/* @__PURE__ */ t(S, {
			as: r,
			className: C.accordion_header__title,
			children: a
		}), /* @__PURE__ */ t("div", {
			className: [C.icon, e === void 0 && C.icon_default].filter(Boolean).join(" "),
			"aria-hidden": "true",
			children: e
		})]
	});
}
function E({ className: e = "", children: n, ...r }) {
	let i = [C.accordion_content, e].filter(Boolean).join(" ");
	return /* @__PURE__ */ t("div", {
		className: i,
		...r,
		children: n
	});
}
w.Header = T, w.Content = E;
var D = {
	alert: "_alert_1dm3v_15",
	icon: "_icon_1dm3v_63",
	word: "_word_1dm3v_79"
};
//#endregion
//#region src/components/Alert/Alert.tsx
function O({ variant: e, label: r, live: i = !1, icon: a, className: o = "", children: s, ...c }) {
	let l = i ? e === "ERROR" ? "alert" : "status" : void 0, u = [D.alert, o].filter(Boolean).join(" ");
	return /* @__PURE__ */ n("div", {
		role: l,
		...c,
		"data-variant": e,
		className: u,
		children: [
			a !== void 0 && /* @__PURE__ */ t("span", {
				className: D.icon,
				"aria-hidden": "true",
				children: a
			}),
			r !== void 0 && /* @__PURE__ */ n("span", {
				className: D.word,
				children: [r, " "]
			}),
			s
		]
	});
}
//#endregion
//#region src/components/Button/Button.command.ts
var k = typeof window > "u" || "CommandEvent" in window;
function A(e, t, n) {
	if (k || !e || !t) return;
	let r = document.getElementById(t);
	r !== null && (e.startsWith("--") ? r.dispatchEvent(Object.assign(new Event("command", { cancelable: !0 }), {
		command: e,
		source: n
	})) : r instanceof HTMLDialogElement ? (e === "show-modal" && !r.open && r.showModal(), e === "close" && r.open && r.close(), e === "request-close" && r.open && (r.requestClose ? r.requestClose() : r.close())) : (e === "toggle-popover" && r.togglePopover(), e === "show-popover" && !r.matches(":popover-open") && r.showPopover(), e === "hide-popover" && r.matches(":popover-open") && r.hidePopover()));
}
var j = {
	button: "_button_o678j_1",
	default: "_default_o678j_64",
	contrast: "_contrast_o678j_68",
	outline: "_outline_o678j_77",
	inline: "_inline_o678j_103",
	full: "_full_o678j_124",
	fill: "_fill_o678j_128",
	label: "_label_o678j_213",
	spinner: "_spinner_o678j_223",
	"button-spin": "_button-spin_o678j_1"
}, M = {
	DEFAULT: j.default,
	CONTRAST: j.contrast,
	OUTLINE: j.outline,
	INLINE: j.inline
}, N = {
	FIT: j.fill,
	FULL: j.full
};
function P(e) {
	let r = _(), { as: i = "button", className: a = "", size: o = "FIT", variant: s = "DEFAULT", active: c = !1, loading: l, onClick: u, children: d, ...f } = e, p = i, m = [
		j.button,
		M[s],
		N[o],
		a
	].filter(Boolean).join(" "), h = i === "a" ? void 0 : f.type ?? "button", g = l ?? (h === "submit" && r.pending), v = c ? F(i, f) : void 0;
	return /* @__PURE__ */ n(p, {
		...f,
		...v,
		type: h,
		"aria-disabled": g || f["aria-disabled"] || void 0,
		"aria-busy": g || f["aria-busy"] || void 0,
		"data-state": c ? "active" : f["data-state"],
		className: m,
		onClick: y,
		children: [/* @__PURE__ */ t("span", {
			className: j.label,
			children: d
		}), g && /* @__PURE__ */ t("span", {
			className: j.spinner,
			"aria-hidden": "true"
		})]
	});
	function y(e) {
		g ? e.preventDefault() : (u?.(e), e.defaultPrevented || A(f.command, f.commandfor, e.currentTarget));
	}
}
function F(e, t) {
	if ((t["aria-pressed"] ?? t["aria-current"] ?? t["aria-selected"]) === void 0) return e === "a" ? { "aria-current": !0 } : { "aria-pressed": !0 };
}
var I = {
	breadcrumbs: "_breadcrumbs_14xk8_8",
	list: "_list_14xk8_40",
	item: "_item_14xk8_50",
	link: "_link_14xk8_61",
	text: "_text_14xk8_89",
	current: "_current_14xk8_104",
	label: "_label_14xk8_82",
	icon: "_icon_14xk8_120",
	separator: "_separator_14xk8_141",
	more: "_more_14xk8_151"
}, L = [I.link, I.more].join(" "), R = [I.text, I.current].join(" ");
function z({ items: i, collapse: a = "fit", head: o = 1, tail: s = 2, separator: c = "/", label: l, labels: u, onNavigate: d, className: f = "", ...p }) {
	let [m, g] = h(!1), _ = i.length, v = typeof a == "number", { from: y, to: b } = a === !1 ? {
		from: 0,
		to: 0
	} : B(_, v ? a : o + s, o, s), x = b > y, S = (e) => x && e >= y && e < b, C = (e) => a !== !1 && !S(e) && e !== 0 && e !== _ - 1, w = x ? y : i.findIndex((e, t) => C(t)), T = [I.breadcrumbs, f].filter(Boolean).join(" ");
	return _ === 0 ? null : /* @__PURE__ */ t("nav", {
		...p,
		"aria-label": l,
		"data-open": m ? "" : void 0,
		className: T,
		children: /* @__PURE__ */ t("ol", {
			className: I.list,
			children: i.map((e, i) => /* @__PURE__ */ n(r, { children: [i === w && w > 0 && /* @__PURE__ */ n("li", {
				className: I.item,
				"data-when": x ? v ? void 0 : "mid" : "narrow",
				children: [/* @__PURE__ */ t(P, {
					variant: "INLINE",
					className: L,
					"aria-expanded": m,
					"aria-label": m ? u.collapse : u.expand,
					onClick: () => g((e) => !e),
					children: /* @__PURE__ */ t("span", {
						"aria-hidden": "true",
						children: "…"
					})
				}), D()]
			}), /* @__PURE__ */ n("li", {
				className: I.item,
				"data-cut": v && S(i) ? "" : void 0,
				"data-mid": !v && S(i) ? "" : void 0,
				"data-far": C(i) ? "" : void 0,
				children: [E(e, i), i < _ - 1 && D()]
			})] }, i))
		})
	});
	function E(r, i) {
		let a = /* @__PURE__ */ n(e, { children: [r.icon !== void 0 && /* @__PURE__ */ t("span", {
			className: I.icon,
			"aria-hidden": "true",
			children: r.icon
		}), /* @__PURE__ */ t("span", {
			className: I.label,
			children: r.label
		})] });
		return i === _ - 1 ? /* @__PURE__ */ t("span", {
			className: R,
			"aria-label": r["aria-label"],
			"aria-current": "page",
			children: a
		}) : r.href === void 0 ? /* @__PURE__ */ t("span", {
			className: I.text,
			"aria-label": r["aria-label"],
			children: a
		}) : /* @__PURE__ */ t(P, {
			as: "a",
			variant: "INLINE",
			href: r.href,
			"aria-label": r["aria-label"],
			className: I.link,
			onClick: (e) => d?.(r, i, e),
			children: a
		});
	}
	function D() {
		return /* @__PURE__ */ t("span", {
			className: I.separator,
			"aria-hidden": "true",
			children: c
		});
	}
}
function B(e, t, n, r) {
	let i = Math.max(Math.min(n, e), 0), a = Math.max(Math.min(r, e - i), 1), o = i, s = e - a;
	return e <= t || s - o < 2 ? {
		from: 0,
		to: 0
	} : {
		from: o,
		to: s
	};
}
//#endregion
//#region src/components/Scroll/Scroll.wheel.ts
var V = 16, ee = 300, te = 140, H = /* @__PURE__ */ new WeakMap();
function U(e) {
	return c((t) => {
		if (ce(e, t), t !== null) return t.addEventListener("wheel", ne, { passive: !1 }), () => {
			t.removeEventListener("wheel", ne), ce(e, null);
		};
	}, [e]);
}
function ne(e) {
	let t = e.currentTarget;
	if (t.dataset.axis === "block") return;
	let n = t.scrollWidth - t.clientWidth;
	if (n < 1 || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;
	let r = e.deltaY > 0;
	(r ? n - Math.abs(t.scrollLeft) < 1 : Math.abs(t.scrollLeft) < 1) && t.dataset.trap === void 0 || (e.preventDefault(), t.dataset.mode === "fixed" ? ae(t, r) : re(t, se(e, t)));
}
function re(e, t) {
	let n = e.scrollWidth - e.clientWidth, r = getComputedStyle(e).direction === "rtl", i = H.get(e), a = performance.now(), o = i !== void 0 && a - i.at < ee ? i.left : e.scrollLeft, s = Math.min(Math.max(o + t, r ? -n : 0), r ? 0 : n);
	i?.raf !== void 0 && cancelAnimationFrame(i.raf), matchMedia("(prefers-reduced-motion: reduce)").matches ? (H.set(e, {
		at: a,
		left: s,
		index: -1
	}), e.scrollTo({
		left: s,
		behavior: "instant"
	})) : H.set(e, {
		at: a,
		left: s,
		index: -1,
		from: e.scrollLeft,
		start: a,
		raf: requestAnimationFrame(() => ie(e))
	});
}
function ie(e) {
	let t = H.get(e);
	if (t?.from === void 0 || t.start === void 0) return;
	let n = Math.min((performance.now() - t.start) / te, 1), r = 1 - (1 - n) ** 3;
	e.scrollTo({
		left: t.from + (t.left - t.from) * r,
		behavior: "instant"
	}), n < 1 ? H.set(e, {
		...t,
		raf: requestAnimationFrame(() => ie(e))
	}) : H.set(e, {
		...t,
		raf: void 0
	});
}
function ae(e, t) {
	let n = Array.from(e.children);
	if (n.length === 0) return;
	let r = H.get(e), i = r !== void 0 && r.index >= 0 && Date.now() - r.at < ee ? r.index : oe(e, n), a = Math.min(Math.max(i + (t ? 1 : -1), 0), n.length - 1);
	H.set(e, {
		at: Date.now(),
		left: e.scrollLeft,
		index: a
	}), n[a].scrollIntoView({
		block: "nearest",
		inline: "start",
		behavior: "smooth"
	});
}
function oe(e, t) {
	let n = getComputedStyle(e).direction === "rtl", r = (e) => n ? e.right : e.left, i = r(e.getBoundingClientRect()), a = 0, o = Infinity;
	for (let [e, n] of t.entries()) {
		let t = Math.abs(r(n.getBoundingClientRect()) - i);
		t < o && (o = t, a = e);
	}
	return a;
}
function se(e, t) {
	return e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * V : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * t.clientWidth : e.deltaY;
}
function ce(e, t) {
	typeof e == "function" ? e(t) : e && (e.current = t);
}
var W = {
	group: "_group_wib9j_41",
	line: "_line_wib9j_84",
	pill: "_pill_wib9j_100",
	item: "_item_wib9j_115",
	input: "_input_wib9j_158",
	indicator: "_indicator_wib9j_205",
	field: "_field_wib9j_295",
	legend: "_legend_wib9j_305",
	hiddenLegend: "_hiddenLegend_wib9j_319"
}, le = {
	LINE: W.line,
	PILL: W.pill
};
function ue({ as: e, variant: r, pill: i, className: a = "", style: o, children: s, ref: c, ...l }) {
	let u = U(c), d = e ?? "div", f = [
		W.group,
		le[r],
		a
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ n(d, {
		...l,
		ref: u,
		className: f,
		style: {
			...o,
			"--group-pill": i
		},
		children: [/* @__PURE__ */ t("span", {
			className: W.indicator,
			role: "presentation",
			"aria-hidden": "true"
		}), s]
	});
}
//#endregion
//#region src/components/ButtonGroup/ButtonGroup.tsx
var de = a(null);
function fe({ label: e, showLabel: r = !1, variant: i = "PILL", name: a, value: o, defaultValue: s, onChange: c, className: l = "", children: d, ...f }) {
	let m = u(), h = p(() => ({
		name: a ?? m,
		value: o,
		defaultValue: s,
		onChange: c
	}), [
		a,
		m,
		o,
		s,
		c
	]), g = [W.field, l].filter(Boolean).join(" ");
	return /* @__PURE__ */ t(de, {
		value: h,
		children: /* @__PURE__ */ n("fieldset", {
			...f,
			className: g,
			children: [/* @__PURE__ */ t("legend", {
				className: r ? W.legend : W.hiddenLegend,
				children: e
			}), /* @__PURE__ */ t(ue, {
				variant: i,
				pill: `--pill-${m.replace(/[^\w-]/g, "-")}`,
				children: d
			})]
		})
	});
}
function pe({ value: e, children: r, className: i = "", onChange: a, ...o }) {
	let c = s(de);
	if (c === null) throw Error("ButtonGroup.Item должен лежать внутри <ButtonGroup>");
	let l = c, u = l.value !== void 0, d = [W.item, i].filter(Boolean).join(" ");
	return /* @__PURE__ */ n("label", {
		className: d,
		children: [/* @__PURE__ */ t("input", {
			...o,
			type: "radio",
			name: l.name,
			value: e,
			checked: u ? l.value === e : void 0,
			defaultChecked: u ? void 0 : l.defaultValue === e,
			className: W.input,
			onChange: f
		}), r]
	});
	function f(t) {
		a?.(t), t.currentTarget.checked && l.onChange?.(e);
	}
}
fe.Item = pe;
//#endregion
//#region src/components/Field/Field.validity.ts
var me = he(":user-invalid");
function he(e) {
	try {
		return document.createElement("input").matches(e), !0;
	} catch {
		return !1;
	}
}
function ge(e) {
	return e.validity.valid ? !1 : !me || e.matches(":user-invalid");
}
function _e(e) {
	let [t, n] = h(""), r = e ?? (t === "" ? void 0 : t);
	return {
		message: r,
		invalid: r !== void 0,
		report: i,
		settle: a,
		clear: o,
		drop: s
	};
	function i(e) {
		e.preventDefault(), n(e.currentTarget.validationMessage);
	}
	function a(e) {
		let t = e.currentTarget;
		n(ge(t) ? t.validationMessage : "");
	}
	function o(e) {
		e !== null && e.validity.valid && n("");
	}
	function s() {
		n("");
	}
}
var G = {
	group: "_group_1xp4k_26",
	message: "_message_1xp4k_37",
	control: "_control_1xp4k_47",
	input: "_input_1xp4k_70",
	checkbox: "_checkbox_1xp4k_105",
	radio: "_radio_1xp4k_131",
	label: "_label_1xp4k_157",
	chip: "_chip_1xp4k_175"
}, ve = {
	DEFAULT: "",
	CHIP: G.chip
};
function ye({ variant: e = "DEFAULT", indeterminate: r = !1, error: i, children: a, className: o = "", style: s, ref: d, onBlur: f, onChange: p, onInvalid: h, ...g }) {
	let _ = m(null), v = u(), y = _e(i), b = c((e) => {
		_.current = e, typeof d == "function" ? d(e) : d && (d.current = e);
	}, [d]), x = `${v}-error`, S = [
		G.control,
		G.checkbox,
		ve[e],
		o
	].filter(Boolean).join(" "), C = [g["aria-describedby"], y.invalid && x].filter(Boolean).join(" ") || void 0;
	return l(() => {
		_.current && (_.current.indeterminate = r);
	}, [r]), /* @__PURE__ */ n("span", {
		className: G.group,
		"data-invalid": y.invalid || void 0,
		children: [/* @__PURE__ */ n("label", {
			className: S,
			style: s,
			children: [/* @__PURE__ */ t("input", {
				...g,
				ref: b,
				type: "checkbox",
				"aria-describedby": C,
				"aria-invalid": y.invalid || void 0,
				className: G.input,
				onBlur: w,
				onChange: E,
				onInvalid: T
			}), /* @__PURE__ */ t("span", {
				className: G.label,
				children: a
			})]
		}), /* @__PURE__ */ t("span", {
			id: x,
			className: G.message,
			"aria-live": "polite",
			children: y.message
		})]
	});
	function w(e) {
		y.settle(e), f?.(e);
	}
	function T(e) {
		y.report(e), h?.(e);
	}
	function E(e) {
		y.clear(e.currentTarget), p?.(e);
	}
}
var be = {
	wrapper: "_wrapper_1r3l6_8",
	card: "_card_1r3l6_51",
	plain: "_plain_1r3l6_64"
}, xe = {
	CARD: be.card,
	PLAIN: be.plain
};
function Se(e) {
	let { as: n, variant: r = "CARD", className: i = "", ...a } = e, o = n ?? "div", s = n === "button" ? a.type ?? "button" : a.type, c = [
		be.wrapper,
		xe[r],
		i
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ t(o, {
		...a,
		type: s,
		className: c
	});
}
var Ce = {
	container: "_container_1a0ug_9",
	wide: "_wide_1a0ug_43",
	normal: "_normal_1a0ug_50",
	phone: "_phone_1a0ug_57"
}, we = {
	WIDE: Ce.wide,
	NORMAL: Ce.normal,
	PHONE: Ce.phone
};
function Te(e) {
	let { size: n = "NORMAL", className: r = "", ...i } = e, a = [
		Ce.container,
		we[n],
		r
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ t(Se, {
		...i,
		variant: "PLAIN",
		className: a
	});
}
//#endregion
//#region src/hooks/useLinger.ts
function Ee(e, t) {
	let [n, r] = h(e), [i, a] = h(e === !0);
	return n !== e && (r(e), e === !0 && a(!0)), l(() => {
		if (e !== !1 || !i) return;
		let n = !0, r = requestAnimationFrame(() => {
			let e = t.current?.getAnimations?.({ subtree: !0 }) ?? [];
			e.length === 0 ? n && a(!1) : Promise.allSettled(e.map((e) => e.finished)).then(() => {
				n && a(!1);
			});
		});
		return () => {
			n = !1, cancelAnimationFrame(r);
		};
	}, [
		e,
		i,
		t
	]), e === void 0 || e || i;
}
var De = { dialog: "_dialog_kq03p_1" }, Oe = typeof HTMLDialogElement < "u" && "closedBy" in HTMLDialogElement.prototype;
function ke({ className: e = "", open: n, label: r, closedBy: i = "any", ref: a, children: o, ...s }) {
	let u = m(null), d = c((e) => {
		u.current = e, typeof a == "function" ? a(e) : a && (a.current = e);
	}, [a]), f = Ee(n, u), p = [De.dialog, e].filter(Boolean).join(" ");
	return l(() => {
		let e = u.current;
		e && n !== void 0 && (n && !e.open && e.showModal(), !n && e.open && e.close());
	}, [n]), /* @__PURE__ */ t("dialog", {
		...s,
		ref: d,
		"aria-label": typeof r == "string" ? r : s["aria-label"],
		closedby: i,
		className: p,
		onClick: h,
		children: f && o
	});
	function h(e) {
		if (s.onClick?.(e), Oe || i !== "any" || e.defaultPrevented || e.target !== e.currentTarget) return;
		let { top: t, right: n, bottom: r, left: a } = e.currentTarget.getBoundingClientRect();
		(e.clientY < t || e.clientY > r || e.clientX < a || e.clientX > n) && e.currentTarget.close();
	}
}
//#endregion
//#region src/components/Drawer/Drawer.drag.ts
var Ae = .4, je = .5;
function Me(e, t) {
	return e >= 0 || t ? e : 0;
}
function Ne({ distance: e, speed: t, size: n, step: r, steps: i }) {
	let a = Math.abs(t) >= je, o = a ? t > 0 : e > 0, s = Math.abs(e) >= n * Ae;
	return !a && !s ? {
		close: !1,
		index: r
	} : o ? r === 0 ? { close: !0 } : {
		close: !1,
		index: r - 1
	} : {
		close: !1,
		index: Math.min(r + 1, i - 1)
	};
}
var Pe = {
	drawer: "_drawer_17oe1_9",
	body: "_body_17oe1_220",
	handle: "_handle_17oe1_239",
	bar: "_bar_17oe1_276"
}, Fe = {
	bottom: {
		axis: "block",
		sign: 1
	},
	top: {
		axis: "block",
		sign: -1
	},
	start: {
		axis: "inline",
		sign: -1
	},
	end: {
		axis: "inline",
		sign: 1
	}
};
function Ie({ open: e, onClose: r, side: i = "bottom", variant: a = "HANDLE", snap: o = ["auto"], defaultSnap: s = 0, onSnapChange: c, drag: l = "touch", label: u, labels: d, className: f = "", style: p, children: g, ..._ }) {
	let [v, y] = h(Math.min(Math.max(s, 0), o.length - 1)), b = m(null), x = m(null), S = m(null), C = m(!1), { axis: w, sign: T } = Fe[i], E = [Pe.drawer, f].filter(Boolean).join(" "), D = Le(o[Math.min(v, o.length - 1)] ?? "auto"), O = o.map(Le), k = o.length > 1 && O.every((e) => e !== "auto"), A = k ? O[O.length - 1] : void 0, j = {
		...p,
		"--drawer-size": D,
		"--drawer-full": A,
		"--drawer-rest": A === void 0 || A === D ? void 0 : `calc(${A} - ${D})`,
		"--drawer-max": (A ?? D) === "100%" ? "100%" : void 0
	};
	return /* @__PURE__ */ n(ke, {
		..._,
		ref: b,
		open: e,
		onClose: M,
		label: u,
		closedBy: "any",
		"data-side": i,
		"data-variant": a,
		"data-partial": k && v < o.length - 1 ? "" : void 0,
		className: E,
		style: j,
		children: [a === "HANDLE" && /* @__PURE__ */ t("button", {
			type: "button",
			className: Pe.handle,
			"aria-label": d.handle,
			title: d.hint,
			onPointerDown: P,
			onPointerMove: I,
			onPointerUp: L,
			onPointerCancel: L,
			onKeyDown: R,
			onClick: z,
			children: /* @__PURE__ */ t("span", {
				className: Pe.bar,
				"aria-hidden": "true"
			})
		}), /* @__PURE__ */ t("div", {
			ref: x,
			className: Pe.body,
			onPointerDown: P,
			onPointerMove: I,
			onPointerUp: L,
			onPointerCancel: L,
			children: g
		})]
	});
	function M() {
		y(Math.min(Math.max(s, 0), o.length - 1)), r();
	}
	function N(e) {
		return l === !1 ? !1 : l === !0 || e.pointerType === "touch";
	}
	function P(e) {
		N(e) && (e.currentTarget.classList.contains(Pe.handle) || F(x.current)) && (S.current = {
			from: V(e),
			time: e.timeStamp,
			distance: 0
		}, C.current = !1, e.currentTarget.setPointerCapture(e.pointerId), b.current?.setAttribute("data-dragging", ""));
	}
	function F(e) {
		if (e === null) return !0;
		let t = w === "block" ? {
			start: e.scrollTop,
			total: e.scrollHeight,
			visible: e.clientHeight
		} : {
			start: Math.abs(e.scrollLeft),
			total: e.scrollWidth,
			visible: e.clientWidth
		};
		return T > 0 ? t.start <= 0 : t.start + t.visible >= t.total - 1;
	}
	function I(e) {
		let t = S.current;
		if (t === null) return;
		let n = Me((V(e) - t.from) * T, v < o.length - 1);
		t.distance = n, Math.abs(n) > 4 && (C.current = !0), b.current?.style.setProperty("--drawer-drag", `${n * T}px`);
	}
	function L(e) {
		let t = S.current;
		if (t === null) return;
		S.current = null, b.current?.removeAttribute("data-dragging"), b.current?.style.removeProperty("--drawer-drag");
		let n = b.current?.getBoundingClientRect(), r = n === void 0 ? 1 : w === "block" ? Math.min(n.bottom, window.innerHeight) - Math.max(n.top, 0) : Math.min(n.right, window.innerWidth) - Math.max(n.left, 0), i = Math.max(e.timeStamp - t.time, 1), a = Ne({
			distance: t.distance,
			speed: t.distance / i,
			size: r,
			step: v,
			steps: o.length
		});
		a.close ? M() : B(a.index);
	}
	function R(e) {
		let t = w === "block" ? "ArrowUp" : T > 0 ? "ArrowLeft" : "ArrowRight", n = w === "block" ? "ArrowDown" : T > 0 ? "ArrowRight" : "ArrowLeft";
		if (e.key !== t && e.key !== n) return;
		e.preventDefault();
		let r = e.key === t ? v + 1 : v - 1;
		r < 0 ? M() : B(Math.min(r, o.length - 1));
	}
	function z() {
		C.current ? C.current = !1 : o.length < 2 ? M() : B((v + 1) % o.length);
	}
	function B(e) {
		e !== v && (y(e), c?.(e, o[e]));
	}
	function V(e) {
		return w === "block" ? e.clientY : e.clientX;
	}
}
function Le(e) {
	return e === "full" ? "100%" : e;
}
//#endregion
//#region src/components/Popover/Popover.fallback.ts
var K = 8, Re = /* @__PURE__ */ new Set();
function ze(e) {
	return e.style.getPropertyValue("--popover-area") || e.style.getPropertyValue("--tooltip-area");
}
function Be(e) {
	let t = e.style.getPropertyValue("--popover-anchor");
	return (t ? document.querySelector(`[data-anchor-name="${t}"]`) : null) ?? document.querySelector(`[popovertarget="${e.id}"], [commandfor="${e.id}"], [aria-describedby~="${e.id}"], [aria-labelledby~="${e.id}"]`);
}
function Ve(e, t, n) {
	return Math.max(K, Math.min(e, n - t - K));
}
function He(e) {
	let t = Be(e)?.getBoundingClientRect();
	if (t === void 0) return;
	e.style.setProperty("--anchor-width", `${t.width}px`);
	let { offsetWidth: n, offsetHeight: r } = e, [i] = ze(e).split(" "), a = i.startsWith("inline") && t.right + n + K > innerWidth && t.left - n - K < 0 ? "block-end" : i, o, s, c = 0, l = 0;
	if (a.startsWith("block")) {
		let e = t.bottom + r + K <= innerHeight, i = t.top - r - K >= 0, c = a === "block-end" ? e || !i : !i && e;
		o = Ve(t.left, n, innerWidth), e || i ? (l = c ? 1 : -1, s = c ? t.bottom : t.top - r) : s = Ve(t.bottom, r, innerHeight);
	} else {
		let e = t.right + n + K <= innerWidth, i = t.left - n - K >= 0, l = a === "inline-end" ? e || !i : !i && e;
		c = l ? 1 : -1, o = l ? t.right : t.left - n, s = Ve(t.top, r, innerHeight);
	}
	e.style.setProperty("--anchor-x", `${o}px`), e.style.setProperty("--anchor-y", `${s}px`), e.style.setProperty("--anchor-sign-x", String(c)), e.style.setProperty("--anchor-sign-y", String(l));
}
var Ue = !1;
function We() {
	if (Ue || (Ue = !0, typeof document > "u" || typeof CSS > "u" || !CSS.supports || CSS.supports("position-area", "block-end"))) return;
	document.addEventListener("toggle", (e) => {
		let t = e.target;
		t.matches("[popover]") && ze(t) && (e.newState === "open" ? (Re.add(t), He(t)) : Re.delete(t));
	}, !0);
	let e = () => Re.forEach(He);
	addEventListener("scroll", e, {
		capture: !0,
		passive: !0
	}), addEventListener("resize", e);
}
var Ge = { popover: "_popover_49zjh_14" }, Ke = {
	"block-end": {
		area: "block-end span-inline-end",
		origin: "top center",
		block: "var(--popover-gap) 0",
		inline: "0"
	},
	"block-start": {
		area: "block-start span-inline-end",
		origin: "bottom center",
		block: "0 var(--popover-gap)",
		inline: "0"
	},
	"inline-end": {
		area: "inline-end span-block-end",
		origin: "center left",
		block: "0",
		inline: "var(--popover-gap) 0"
	},
	"inline-start": {
		area: "inline-start span-block-end",
		origin: "center right",
		block: "0",
		inline: "0 var(--popover-gap)"
	}
};
function qe({ id: e, popover: n = "auto", label: r, role: i, placement: a = "block-end", anchor: o, className: s = "", style: c, ...u }) {
	l(We, []);
	let d = {
		...c,
		"--popover-area": Ke[a].area,
		"--popover-origin": Ke[a].origin,
		"--popover-margin-block": Ke[a].block,
		"--popover-margin-inline": Ke[a].inline,
		...o ? { "--popover-anchor": o } : null
	}, f = i ?? (r === void 0 ? void 0 : "group"), p = [Ge.popover, s].filter(Boolean).join(" ");
	return /* @__PURE__ */ t("div", {
		...u,
		id: e,
		popover: n,
		role: f,
		"aria-label": r,
		className: p,
		style: d
	});
}
//#endregion
//#region src/components/focusable.ts
var Je = ":is(a[href], area[href], button, input, select, textarea, summary, details, [tabindex], [contenteditable], audio[controls], video[controls], iframe):not(:disabled, [type=\"hidden\"], [tabindex^=\"-\"], [contenteditable=\"false\"], [inert], [inert] *)";
function Ye(e) {
	return e.matches(":is(a[href], area[href], button, input, select, textarea, summary, details, [tabindex], [contenteditable], audio[controls], video[controls], iframe):not(:disabled, [type=\"hidden\"], [tabindex^=\"-\"], [contenteditable=\"false\"], [inert], [inert] *)") ? e.checkVisibility?.() ?? !0 : !1;
}
//#endregion
//#region src/components/Scroll/Scroll.fallback.ts
var Xe = (e) => typeof CSS > "u" || !CSS.supports || e(CSS), Ze = Xe((e) => e.supports("animation-timeline", "scroll()")), Qe = Xe((e) => e.supports("selector(::scroll-button(*))"));
function $e(e, t, n) {
	return e.getPropertyValue(t).trim().replace(/^['"]|['"]$/g, "") || n;
}
function et(e, t, n, r) {
	let [i, a] = h({
		start: !0,
		end: !1,
		startLabel: "",
		endLabel: ""
	}), o = n && !Ze, s = r && !Qe;
	return l(() => {
		let n = e.current;
		if (n === null || !(o || s)) return;
		function r() {
			let e = n, r = Math.abs(t === "block" ? e.scrollTop : e.scrollLeft), i = t === "block" ? e.scrollHeight - e.clientHeight : e.scrollWidth - e.clientWidth, c = Math.max(0, i - r);
			if (o) {
				let t = parseFloat(getComputedStyle(e).getPropertyValue("--scroll-fade")) || 1;
				e.style.setProperty("--scroll-fade-start", String(1 - Math.min(r / t, 1))), e.style.setProperty("--scroll-fade-end", String(1 - Math.min(c / t, 1)));
			}
			if (s) {
				let t = r <= .5, n = c <= .5, i = getComputedStyle(e), o = $e(i, "--scroll-arrow-start-label", ""), s = $e(i, "--scroll-arrow-end-label", "");
				a((e) => e.start === t && e.end === n && e.startLabel === o && e.endLabel === s ? e : {
					start: t,
					end: n,
					startLabel: o,
					endLabel: s
				});
			}
		}
		r(), n.addEventListener("scroll", r, { passive: !0 });
		let i = new ResizeObserver(r);
		return i.observe(n), () => {
			n.removeEventListener("scroll", r), i.disconnect();
		};
	}, [
		e,
		t,
		o,
		s
	]), {
		edges: i,
		needArrows: s
	};
}
function tt(e, t, n) {
	if (t === "block") {
		e.scrollBy({ top: e.clientHeight * .85 * n });
		return;
	}
	let r = getComputedStyle(e).direction === "rtl" ? -1 : 1;
	e.scrollBy({ left: e.clientWidth * .85 * n * r });
}
var nt = {
	scroll: "_scroll_1rkn1_12",
	"scroll-fade-start": "_scroll-fade-start_1rkn1_1",
	"scroll-fade-end": "_scroll-fade-end_1rkn1_1",
	arrow: "_arrow_1rkn1_335"
}, rt = /* @__PURE__ */ new Set(["div", "span"]);
function it({ as: r, axis: i = "inline", direction: a, mode: o = "smooth", label: s, trap: l = !1, fade: d = !1, arrows: p = !1, startLabel: g, endLabel: _, bleed: v = !1, bar: y = !0, className: b = "", children: x, ref: S, ...C }) {
	let [w, T] = h(!1), E = m(null), D = U(c((e) => {
		E.current = e, typeof S == "function" ? S(e) : S && (S.current = e);
	}, [S])), { edges: O, needArrows: k } = et(E, i, d, p), A = `--scroll-${u().replace(/[^a-z0-9]/gi, "")}`;
	f(() => {
		let e = E.current;
		e !== null && (k ? (e.style.setProperty("anchor-name", A), e.style.setProperty("--scroll-anchor", A)) : (e.style.removeProperty("anchor-name"), e.style.removeProperty("--scroll-anchor")));
	}, [k, A]);
	let j = r ?? "div", M = typeof j == "string" ? j : "", N = C, P = [nt.scroll, b].filter(Boolean).join(" ");
	return f(() => {
		let e = E.current;
		if (e === null) return;
		let t = [...e.querySelectorAll(Je)].some((e) => !e.hasAttribute("data-scroll-arrow"));
		T(!t);
	}, [x]), f(() => {
		let e = E.current;
		if (e === null || v === !1) return;
		if (typeof v == "string") {
			e.style.setProperty("--scroll-bleed", v);
			return;
		}
		let t = e.parentElement;
		if (t === null) return;
		let n = getComputedStyle(t), r = i === "block" ? n.paddingTop : n.direction === "rtl" ? n.paddingRight : n.paddingLeft;
		e.style.setProperty("--scroll-bleed", r);
	}, [
		i,
		v,
		x
	]), f(() => {
		let e = E.current;
		e !== null && p && (e.style.setProperty("--scroll-arrow-start-label", JSON.stringify(g)), e.style.setProperty("--scroll-arrow-end-label", JSON.stringify(_)));
	}, [
		p,
		g,
		_
	]), /* @__PURE__ */ n(j, {
		...C,
		ref: D,
		"data-axis": i,
		"data-direction": a,
		"data-mode": o,
		"data-trap": l || void 0,
		"data-fade": d || void 0,
		"data-arrows": p || void 0,
		"data-bleed": v === !1 ? void 0 : "",
		"data-bar": y ? void 0 : "none",
		tabIndex: w ? N.tabIndex ?? 0 : N.tabIndex,
		role: w && rt.has(M) ? N.role ?? "group" : N.role,
		"aria-label": s === void 0 ? N["aria-label"] : s,
		className: P,
		children: [x, k && /* @__PURE__ */ n(e, { children: [/* @__PURE__ */ t("button", {
			type: "button",
			className: nt.arrow,
			"data-axis": i,
			"data-scroll-arrow": "",
			"data-side": "start",
			disabled: O.start,
			"aria-label": O.startLabel,
			onClick: () => {
				E.current && tt(E.current, i, -1);
			}
		}), /* @__PURE__ */ t("button", {
			type: "button",
			className: nt.arrow,
			"data-axis": i,
			"data-scroll-arrow": "",
			"data-side": "end",
			disabled: O.end,
			"aria-label": O.endLabel,
			onClick: () => {
				E.current && tt(E.current, i, 1);
			}
		})] })]
	});
}
var q = {
	menu: "_menu_s6x4z_13",
	list: "_list_s6x4z_60",
	item: "_item_s6x4z_115",
	danger: "_danger_s6x4z_162",
	icon: "_icon_s6x4z_37",
	label: "_label_s6x4z_187",
	separator: "_separator_s6x4z_192"
}, at = "[role=\"menuitem\"]";
function ot({ trigger: a, items: o, triggerProps: s, children: c, placement: l = "block-end", id: d, className: f = "", onKeyDown: p, onToggle: h, "aria-label": g, "aria-labelledby": _, ...v }) {
	let y = u(), b = m(null), x = m(null), S = m(!0), C = d ?? y, w = `${C}-list`, T = (c ? c.props.id : s?.id) ?? `${C}-trigger`, E = g !== void 0 || _ !== void 0, D = {
		id: T,
		popoverTarget: C,
		"aria-haspopup": "menu",
		onClick: j
	}, O = [q.menu, f].filter(Boolean).join(" ");
	return /* @__PURE__ */ n(e, { children: [c ? i(c, D) : /* @__PURE__ */ t(P, {
		...s,
		...D,
		children: a
	}), /* @__PURE__ */ t(qe, {
		...v,
		id: C,
		ref: b,
		role: "presentation",
		placement: l,
		className: O,
		onToggle: M,
		children: /* @__PURE__ */ t(it, {
			axis: "block",
			fade: !0,
			trap: !0,
			id: w,
			ref: x,
			role: "menu",
			tabIndex: -1,
			"aria-label": g,
			"aria-labelledby": E ? _ : T,
			className: q.list,
			onKeyDown: N,
			children: o.map(k)
		})
	})] });
	function k(i, a) {
		let o = {
			role: "menuitem",
			tabIndex: -1,
			"aria-disabled": i.disabled || void 0,
			className: [
				q.item,
				i.danger && q.danger,
				i.className
			].filter(Boolean).join(" "),
			style: i.style,
			onClick: (e) => A(i, e)
		}, s = /* @__PURE__ */ t("div", {
			role: "separator",
			className: q.separator
		}), c = /* @__PURE__ */ n(e, { children: [
			i.startIcon && /* @__PURE__ */ t("span", {
				className: q.icon,
				"aria-hidden": "true",
				children: i.startIcon
			}),
			/* @__PURE__ */ t("span", {
				className: q.label,
				children: i.label
			}),
			i.endIcon && /* @__PURE__ */ t("span", {
				className: q.icon,
				"aria-hidden": "true",
				children: i.endIcon
			})
		] });
		return /* @__PURE__ */ n(r, { children: [
			i.separator === "before" && s,
			i.href === void 0 ? /* @__PURE__ */ t("button", {
				...o,
				type: "button",
				children: c
			}) : /* @__PURE__ */ t("a", {
				...o,
				href: i.href,
				target: i.target,
				rel: i.rel,
				download: i.download,
				children: c
			}),
			i.separator === "after" && s
		] }, i.id ?? a);
	}
	function A(e, t) {
		e.disabled ? t.preventDefault() : (e.onSelect?.(t), !t.defaultPrevented && b.current?.hidePopover());
	}
	function j(e) {
		(c ? c.props : s)?.onClick?.(e), S.current = e.detail === 0;
	}
	function M(e) {
		h?.(e), e.newState === "open" && (S.current ? F()[0] : x.current)?.focus();
	}
	function N(e) {
		if (p?.(e), e.defaultPrevented) return;
		let t = F(), n = t.indexOf(document.activeElement), r = t.length - 1, i = {
			ArrowDown: n >= r ? 0 : n + 1,
			ArrowUp: n <= 0 ? r : n - 1,
			Home: 0,
			End: r
		}[e.key];
		i === void 0 ? e.key === "Tab" && b.current?.hidePopover() : (e.preventDefault(), t[i]?.focus());
	}
	function F() {
		return Array.from(x.current?.querySelectorAll(at) ?? []);
	}
}
var st = {
	fieldset: "_fieldset_akq5n_8",
	block: "_block_akq5n_29",
	inline: "_inline_akq5n_34",
	legend: "_legend_akq5n_49",
	hiddenLegend: "_hiddenLegend_akq5n_61"
}, ct = {
	block: st.block,
	inline: st.inline
};
function lt({ legend: e, showLegend: r = !1, orientation: i = "block", className: a = "", children: o, ...s }) {
	let c = [
		st.fieldset,
		ct[i],
		a
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ n("fieldset", {
		...s,
		className: c,
		children: [/* @__PURE__ */ t("legend", {
			className: r ? st.legend : st.hiddenLegend,
			children: e
		}), o]
	});
}
//#endregion
//#region src/components/Flow/Flow.context.ts
var ut = a(void 0);
function dt() {
	let e = s(ut);
	if (e === void 0) throw Error("useFlow: вызывается только внутри <Flow>.");
	return e;
}
//#endregion
//#region src/components/Flow/Flow.draft.ts
function ft(e) {
	if (e !== void 0) try {
		let t = localStorage.getItem(e);
		if (t === null) return;
		let n = JSON.parse(t);
		return typeof n?.step != "string" || !Array.isArray(n.reached) ? void 0 : n;
	} catch {
		return;
	}
}
function pt(e, t) {
	if (e !== void 0) try {
		localStorage.setItem(e, JSON.stringify(t));
	} catch {}
}
function mt(e) {
	if (e !== void 0) try {
		localStorage.removeItem(e);
	} catch {}
}
//#endregion
//#region src/components/Flow/Flow.url.ts
function ht(e) {
	if (typeof window < "u") return new URLSearchParams(window.location.search).get(e) ?? void 0;
}
function gt(e, t, n = !1) {
	if (typeof window > "u") return;
	let r = new URL(window.location.href);
	if (r.searchParams.get(e) === t && !n) return;
	r.searchParams.set(e, t);
	let i = {
		...window.history.state,
		flowStep: t
	};
	n ? window.history.replaceState(i, "", r) : window.history.pushState(i, "", r);
}
function _t(e, t) {
	if (typeof window > "u") return () => {};
	let n = () => t(ht(e));
	return window.addEventListener("popstate", n), () => window.removeEventListener("popstate", n);
}
//#endregion
//#region src/components/Flow/Flow.tsx
var vt = 300;
function yt({ steps: n, initial: r, draft: i, param: a = "step", onFinish: s, onStepChange: u, layout: d, fallback: f = null }) {
	let [g] = h(() => bt(n, r, i, a)), [_, v] = h(g.data), [y, b] = h(g.name), [x, S] = h(g.reached), [C, w] = h(!1), [T, E] = h(void 0), [D, O] = h(void 0), k = m(_), A = m(void 0), j = c((e) => {
		k.current = typeof e == "function" ? e(k.current) : e, v(k.current);
	}, []), M = m(!1), N = p(() => n.filter((e) => e.result !== !0 && (e.when === void 0 || e.when(_))), [n, _]), P = p(() => n.find((e) => e.result === !0), [n]), F = c(function(e, t) {
		e !== void 0 && (b(e.name), S((t) => t.includes(e.name) ? t : [...t, e.name]), gt(a, e.name, t), u?.(e.name, k.current));
	}, [a, u]), I = N[0], L = Math.max(N.findIndex((e) => e.name === y), 0), R = (y === P?.name ? P : void 0) ?? N[L] ?? I, z = {
		finish: te,
		setData: j
	}, B = {
		step: R,
		steps: N,
		reached: x,
		currentStepIndex: L,
		stepsLength: N.length,
		data: _,
		setData: j,
		goNextStep: V,
		goPrevStep: ee,
		goToStep: H,
		pending: C,
		error: T,
		isFirst: L === 0,
		isLast: L === N.length - 1,
		status: D,
		finish: te,
		clearDraft: () => mt(i)
	};
	return l(() => {
		k.current = _;
	}, [_]), l(() => {
		R !== void 0 && ht(a) !== R.name && gt(a, R.name, !0);
	}, [a, R]), l(() => _t(a, (e) => {
		let t = N.find((t) => t.name === e && x.includes(t.name));
		t === void 0 ? gt(a, R.name, !0) : (b(t.name), u?.(t.name, k.current));
	}), [
		a,
		N,
		x,
		R,
		u
	]), l(() => {
		if (i !== void 0 && y !== void 0 && D === void 0) return clearTimeout(A.current), A.current = setTimeout(() => pt(i, {
			data: _,
			step: y,
			reached: x
		}), vt), () => clearTimeout(A.current);
	}, [
		i,
		_,
		y,
		x,
		D
	]), R === void 0 ? /* @__PURE__ */ t(e, { children: f }) : /* @__PURE__ */ t(ut.Provider, {
		value: B,
		children: d === void 0 || R.result === !0 ? o(R.component) : /* @__PURE__ */ t(d, { children: o(R.component) })
	});
	async function V() {
		if (C) return !1;
		E(void 0);
		let e = R, t = L === N.length - 1;
		if (M.current = !1, e.onLeave !== void 0 || t && s !== void 0) {
			w(!0);
			try {
				if (e.onLeave !== void 0 && await e.onLeave(k.current, z) === !1) return !1;
				!M.current && t && s !== void 0 && await s(k.current, z);
			} catch (e) {
				return E(e), !1;
			} finally {
				w(!1);
			}
		}
		if (M.current) return !0;
		if (t) return P === void 0 ? mt(i) : te(!0), !0;
		let r = n.filter((e) => e.when === void 0 || e.when(k.current)), a = r.findIndex((t) => t.name === e.name);
		return F(r[a + 1] ?? r.at(-1), !1), !0;
	}
	function ee() {
		L !== 0 && (E(void 0), typeof window < "u" && window.history.state?.flowStep === R.name ? window.history.back() : F(N[L - 1], !1));
	}
	function te(e, t) {
		M.current = !0, O({
			ok: e,
			reason: t
		}), E(void 0), mt(i), P !== void 0 && (b(P.name), gt(a, P.name, !0), u?.(P.name, k.current));
	}
	function H(e) {
		let t = N.find((t) => t.name === e);
		t !== void 0 && x.includes(e) && (E(void 0), F(t, !1));
	}
}
function bt(e, t, n, r) {
	let i = ft(n), a = i?.data ?? t, o = e.filter((e) => e.when === void 0 || e.when(a)), s = ht(r) ?? i?.step, c = (o.find((e) => e.name === s && (i?.reached.includes(e.name) ?? !1)) ?? o[0])?.name, l = i?.reached ?? [];
	return {
		data: a,
		name: c,
		reached: c !== void 0 && !l.includes(c) ? [...l, c] : l
	};
}
//#endregion
//#region src/components/Form/Form.context.ts
var xt = a(void 0);
//#endregion
//#region src/components/Form/Form.values.ts
function St(e) {
	let t = new FormData(e), n = {};
	for (let [e, r] of t.entries()) {
		let t = n[e];
		n[e] = t === void 0 ? r : Array.isArray(t) ? [...t, r] : [t, r];
	}
	return n;
}
function Ct(e, t) {
	let n = e.querySelector(`[name="${CSS.escape(t)}"]`);
	if (n !== null && Ye(n)) return n;
	if (n !== null) {
		let e = n.closest("label, fieldset, [data-field]")?.querySelector(Je);
		if (e != null) return e;
	}
	return [...e.querySelectorAll("[aria-invalid=\"true\"]")].find(Ye);
}
//#endregion
//#region src/components/Form/Form.tsx
function wt({ validate: e, onSubmit: n, onInvalid: r, onError: i, errors: a, focusInvalid: o = !0, resetOnSubmit: s = !1, native: c = !1, variant: u = "PLAIN", children: d, noValidate: f, onInput: p, ...g }) {
	let [_, v] = h({}), [y, b] = h(!1), [x, S] = h(!1), C = m(!1), w = m(void 0), T = m(void 0), E = {
		errors: {
			..._,
			...a
		},
		pending: y,
		submitted: x
	};
	return l(() => {
		let e = T.current;
		T.current = void 0, e !== void 0 && w.current !== void 0 && Ct(w.current, e)?.focus();
	}, [_]), /* @__PURE__ */ t(xt.Provider, {
		value: E,
		children: /* @__PURE__ */ t(Se, {
			...g,
			as: "form",
			variant: u,
			noValidate: f ?? !c,
			onSubmit: D,
			onInput: O,
			children: typeof d == "function" ? d(E) : d
		})
	});
	async function D(t) {
		if (t.preventDefault(), C.current) return;
		let a = t.currentTarget, l = {
			setErrors: v,
			reset: () => a.reset(),
			form: a
		};
		if (w.current = a, S(!0), c && !a.checkValidity()) {
			o && a.querySelector(":invalid")?.focus();
			return;
		}
		let u = St(a);
		C.current = !0, b(!0);
		try {
			let t = await e?.(u);
			if (t !== void 0 && Object.keys(t).length > 0) {
				v(t), o && (T.current = Object.keys(t)[0]), r?.(t, u);
				return;
			}
			v({}), await n?.(u, l), s && a.reset();
		} catch (e) {
			if (i === void 0) throw e;
			i(e, l);
		} finally {
			C.current = !1, b(!1);
		}
	}
	function O(e) {
		let t = e.target.name;
		t !== void 0 && t !== "" && _[t] !== void 0 && v((e) => {
			let n = { ...e };
			return delete n[t], n;
		}), p?.(e);
	}
}
//#endregion
//#region src/components/Field/Field.focus.ts
function Tt(e, t) {
	let n = e.currentTarget.querySelector(`.${t}`);
	n !== null && e.target !== n && document.activeElement === n && e.preventDefault();
}
function Et(e) {
	return [...e].filter((e) => e === "#").length;
}
function Dt(e, t) {
	if (!t) return e;
	let n = new RegExp(t.source, t.flags.replace(/[gy]/g, ""));
	return [...e].filter((e) => n.test(e)).join("");
}
function Ot(e, t, n) {
	if (!t) return e;
	let r = n && new RegExp(n.source, n.flags.replace(/[gy]/g, "")), i = "", a = 0;
	for (let n of e) if (a < t.length && t[a] !== "#" && t[a] === n) a += 1;
	else if (!r || r.test(n)) {
		for (; a < t.length && t[a] !== "#";) a += 1;
		if (a >= t.length) break;
		i += n, a += 1;
	}
	return i;
}
function kt(e, t) {
	if (!t) return {
		view: e,
		at: [...e].map((e, t) => t)
	};
	let n = "", r = "", i = 0, a = [];
	for (let o of t) if (o !== "#") r += o;
	else {
		if (i >= e.length) break;
		n += r, a.push(n.length), n += e[i], r = "", i += 1;
	}
	return {
		view: n,
		at: a
	};
}
function At(e, t, n) {
	let r = Dt(Ot(e, t, n), n);
	return kt(t ? r.slice(0, Et(t)) : r, t);
}
var J = {
	group: "_group_1cy9r_25",
	field: "_field_1cy9r_31",
	control: "_control_1cy9r_10",
	label: "_label_1cy9r_146",
	row: "_row_1cy9r_232",
	message: "_message_1cy9r_291",
	srOnly: "_srOnly_1cy9r_303"
}, jt = {
	field: "_field_1vqw8_8",
	control: "_control_1vqw8_15",
	affix: "_affix_1vqw8_25"
};
//#endregion
//#region src/components/Input/Input.tsx
function Mt(e) {
	return typeof e == "string" || typeof e == "number" ? String(e) : "";
}
var Nt = /* @__PURE__ */ new Set([
	"text",
	"search",
	"tel",
	"url",
	"password"
]), Pt = [J.field, jt.field].join(" "), Ft = [J.control, jt.control].join(" ");
function It({ label: e, name: r, value: i, defaultValue: a, onChange: o, mask: s, format: c, prefix: l, suffix: d, affixInValue: f = !1, error: p, className: g = "", style: _, id: v, onBlur: y, onInvalid: b, ...x }) {
	let [S, C] = h(() => String(a ?? "")), w = m(null), T = u(), E = _e(p), D = v ?? T, O = `${D}-prefix`, k = `${D}-suffix`, A = `${D}-error`, j = f ? Mt(l) : "", M = f ? Mt(d) : "", N = At(L(i === void 0 ? S : String(i)), s, c).view, P = f && (l !== void 0 || d !== void 0), F = [
		l !== void 0 && O,
		d !== void 0 && k,
		x["aria-describedby"],
		E.invalid && A
	].filter(Boolean).join(" ") || void 0, I = [J.group, g].filter(Boolean).join(" ");
	return /* @__PURE__ */ n("span", {
		className: I,
		style: _,
		children: [/* @__PURE__ */ n("label", {
			"data-filled": N !== "" || l !== void 0 || void 0,
			"data-invalid": E.invalid || void 0,
			className: Pt,
			onMouseDown: (e) => Tt(e, J.control),
			children: [
				/* @__PURE__ */ t("span", {
					className: J.label,
					children: e
				}),
				/* @__PURE__ */ n("span", {
					className: J.row,
					children: [
						l !== void 0 && /* @__PURE__ */ t("span", {
							id: O,
							className: jt.affix,
							"aria-hidden": "true",
							children: l
						}),
						/* @__PURE__ */ t("input", {
							...x,
							ref: w,
							id: D,
							name: P ? void 0 : r,
							value: N,
							"aria-describedby": F,
							"aria-invalid": E.invalid || void 0,
							className: Ft,
							onBlur: z,
							onChange: V,
							onInvalid: B
						}),
						d !== void 0 && /* @__PURE__ */ t("span", {
							id: k,
							className: jt.affix,
							"aria-hidden": "true",
							children: d
						})
					]
				}),
				P && r !== void 0 && /* @__PURE__ */ t("input", {
					type: "hidden",
					name: r,
					value: R(N)
				})
			]
		}), /* @__PURE__ */ t("span", {
			id: A,
			className: J.message,
			"aria-live": "polite",
			children: E.message
		})]
	});
	function L(e) {
		let t = e;
		return j !== "" && t.startsWith(j) && (t = t.slice(j.length)), M !== "" && t.endsWith(M) && (t = t.slice(0, t.length - M.length)), t;
	}
	function R(e) {
		return e === "" ? "" : `${j}${e}${M}`;
	}
	function z(e) {
		E.settle(e), y?.(e);
	}
	function B(e) {
		E.report(e), b?.(e);
	}
	function V(e) {
		let t = e.currentTarget, n = t.value, r = Dt(Ot(n.slice(0, t.selectionStart ?? n.length), s, c), c).length, a = Dt(Ot(n, s, c), c), l = At(s ? a.slice(0, Et(s)) : a, s, c);
		if (i === void 0 && C(l.view), o?.(f ? R(l.view) : l.view, s ? Ot(l.view, s, c) : l.view), l.view !== n && (t.value = l.view), E.clear(t), l.view === n || !Nt.has(t.type)) return;
		let u = r === 0 ? 0 : (l.at[r - 1] ?? l.view.length - 1) + 1;
		t.setSelectionRange(u, u);
	}
}
var Y = {
	viewer: "_viewer_eyjj4_9",
	toolbar: "_toolbar_eyjj4_24",
	action: "_action_eyjj4_30",
	tree: "_tree_eyjj4_58",
	row: "_row_eyjj4_81",
	children: "_children_eyjj4_95",
	node: "_node_eyjj4_106",
	peek: "_peek_eyjj4_174",
	count: "_count_eyjj4_178",
	name: "_name_eyjj4_192",
	colon: "_colon_eyjj4_196",
	comma: "_comma_eyjj4_197",
	brace: "_brace_eyjj4_198",
	value: "_value_eyjj4_202"
};
//#endregion
//#region src/components/JsonViewer/JsonViewer.tsx
function Lt({ value: e, defaultDepth: r = 1, toolbar: i = !0, lazy: a = !0, labels: o, count: s, className: c = "", ...l }) {
	let [d, f] = h(r), [p, m] = h(0), [g, _] = h(!1), v = u(), y = [Y.viewer, c].filter(Boolean).join(" ");
	return /* @__PURE__ */ n("div", {
		...l,
		className: y,
		children: [i && /* @__PURE__ */ n("div", {
			className: Y.toolbar,
			children: [
				/* @__PURE__ */ t("button", {
					type: "button",
					className: Y.action,
					onClick: () => b(Infinity),
					children: o.expand
				}),
				/* @__PURE__ */ t("button", {
					type: "button",
					className: Y.action,
					onClick: () => b(0),
					children: o.collapse
				}),
				/* @__PURE__ */ t("button", {
					type: "button",
					className: Y.action,
					onClick: x,
					children: g ? o.copied : o.copy
				})
			]
		}), /* @__PURE__ */ t("pre", {
			className: Y.tree,
			id: v,
			children: /* @__PURE__ */ t(Rt, {
				value: e,
				depth: 0,
				open: 0 < d,
				openTo: d,
				last: !0,
				lazy: a,
				count: s
			}, p)
		})]
	});
	function b(e) {
		f(e), m((e) => e + 1);
	}
	async function x() {
		try {
			await navigator.clipboard.writeText(JSON.stringify(e, null, 4)), _(!0), setTimeout(() => _(!1), 1500);
		} catch {}
	}
}
function Rt({ name: e, value: r, depth: i, open: a, openTo: o, last: s, lazy: c, count: l }) {
	let [u, d] = h(a), f = Array.isArray(r) ? "array" : "object", p = typeof r == "object" && r ? Object.entries(r) : void 0;
	if (p === void 0) return /* @__PURE__ */ n("div", {
		className: Y.row,
		children: [
			e !== void 0 && /* @__PURE__ */ n("span", {
				className: Y.name,
				children: [
					"\"",
					e,
					"\""
				]
			}),
			e !== void 0 && /* @__PURE__ */ t("span", {
				className: Y.colon,
				children: ": "
			}),
			/* @__PURE__ */ t("span", {
				className: Y.value,
				"data-type": r === null ? "null" : typeof r,
				children: typeof r == "string" ? `"${r}"` : String(r)
			}),
			!s && /* @__PURE__ */ t("span", {
				className: Y.comma,
				children: ","
			})
		]
	});
	let [m, g] = f === "array" ? ["[", "]"] : ["{", "}"];
	return p.length === 0 ? /* @__PURE__ */ n("div", {
		className: Y.row,
		children: [
			e !== void 0 && /* @__PURE__ */ n("span", {
				className: Y.name,
				children: [
					"\"",
					e,
					"\""
				]
			}),
			e !== void 0 && /* @__PURE__ */ t("span", {
				className: Y.colon,
				children: ": "
			}),
			/* @__PURE__ */ n("span", {
				className: Y.brace,
				children: [m, g]
			}),
			!s && /* @__PURE__ */ t("span", {
				className: Y.comma,
				children: ","
			})
		]
	}) : /* @__PURE__ */ n("details", {
		className: Y.node,
		open: a,
		onToggle: c ? ((e) => d(e.currentTarget.open)) : void 0,
		children: [
			/* @__PURE__ */ n("summary", {
				className: Y.row,
				children: [
					e !== void 0 && /* @__PURE__ */ n("span", {
						className: Y.name,
						children: [
							"\"",
							e,
							"\""
						]
					}),
					e !== void 0 && /* @__PURE__ */ t("span", {
						className: Y.colon,
						children: ": "
					}),
					/* @__PURE__ */ t("span", {
						className: Y.brace,
						children: m
					}),
					/* @__PURE__ */ n("span", {
						className: Y.peek,
						children: [
							/* @__PURE__ */ t("span", {
								className: Y.count,
								children: l(p.length, f)
							}),
							/* @__PURE__ */ t("span", {
								className: Y.brace,
								children: g
							}),
							!s && /* @__PURE__ */ t("span", {
								className: Y.comma,
								children: ","
							})
						]
					})
				]
			}),
			(u || !c) && /* @__PURE__ */ t("div", {
				className: Y.children,
				children: p.map(([e, n], r) => /* @__PURE__ */ t(Rt, {
					name: f === "array" ? void 0 : e,
					value: n,
					depth: i + 1,
					open: i + 1 < o,
					openTo: o,
					last: r === p.length - 1,
					lazy: c,
					count: l
				}, e))
			}),
			/* @__PURE__ */ n("div", {
				className: Y.row,
				children: [/* @__PURE__ */ t("span", {
					className: Y.brace,
					children: g
				}), !s && /* @__PURE__ */ t("span", {
					className: Y.comma,
					children: ","
				})]
			})
		]
	});
}
var X = {
	pagination: "_pagination_8oefg_8",
	status: "_status_8oefg_47",
	list: "_list_8oefg_59",
	item: "_item_8oefg_69",
	page: "_page_8oefg_80",
	arrow: "_arrow_8oefg_98",
	icon: "_icon_8oefg_104",
	previous: "_previous_8oefg_122",
	first: "_first_8oefg_123",
	next: "_next_8oefg_127",
	last: "_last_8oefg_128",
	gap: "_gap_8oefg_146"
};
//#endregion
//#region src/components/Pagination/Pagination.tsx
function zt({ page: e, total: r, href: i, onChange: a, siblings: o = 2, boundaries: s = 1, arrows: c = !0, edges: l = !0, status: d = !0, label: f, labels: p, firstIcon: m, previousIcon: h, nextIcon: g, lastIcon: _, className: v = "", ...y }) {
	let b = u(), x = Math.min(Math.max(Math.round(e), 1), Math.max(r, 1)), S = Bt(x, r, o, s), C = typeof d == "function" ? d(x, r) : p.status(x, r), w = [X.pagination, v].filter(Boolean).join(" ");
	return r < 2 ? null : /* @__PURE__ */ n("nav", {
		...y,
		"aria-label": f,
		"aria-describedby": d === !1 ? y["aria-describedby"] : b,
		className: w,
		children: [d !== !1 && /* @__PURE__ */ t("span", {
			id: b,
			className: X.status,
			children: C
		}), /* @__PURE__ */ n("ul", {
			className: X.list,
			children: [
				l && /* @__PURE__ */ t("li", {
					className: X.item,
					children: T(1, p.first, X.first, m)
				}),
				c && /* @__PURE__ */ t("li", {
					className: X.item,
					children: T(x - 1, p.previous, X.previous, h)
				}),
				S.map((e, n) => /* @__PURE__ */ t("li", {
					className: X.item,
					"data-far": e.kind === "page" && e.far ? "" : void 0,
					"data-when": e.kind === "gap" ? e.when : void 0,
					children: e.kind === "gap" ? /* @__PURE__ */ t("span", {
						className: X.gap,
						"aria-hidden": "true",
						children: "…"
					}) : E(e.page, !1, {
						variant: e.page === x ? "OUTLINE" : "INLINE",
						"aria-label": p.page(e.page),
						"aria-current": e.page === x ? "page" : void 0,
						className: X.page
					}, e.page)
				}, e.kind === "page" ? e.page : `gap-${n}`)),
				c && /* @__PURE__ */ t("li", {
					className: X.item,
					children: T(x + 1, p.next, X.next, g)
				}),
				l && /* @__PURE__ */ t("li", {
					className: X.item,
					children: T(r, p.last, X.last, _)
				})
			]
		})]
	});
	function T(e, n, i, a) {
		return E(e, e < 1 || e > r || e === x, {
			variant: "INLINE",
			"aria-label": n,
			className: [
				X.page,
				X.arrow,
				i
			].join(" ")
		}, /* @__PURE__ */ t("span", {
			className: X.icon,
			"aria-hidden": "true",
			children: a
		}));
	}
	function E(e, n, r, a) {
		let o = (t) => D(e, t);
		return n ? /* @__PURE__ */ t(P, {
			...r,
			disabled: !0,
			onClick: o,
			children: a
		}) : i === void 0 ? /* @__PURE__ */ t(P, {
			...r,
			onClick: o,
			children: a
		}) : /* @__PURE__ */ t(P, {
			...r,
			as: "a",
			href: i(e),
			onClick: o,
			children: a
		});
	}
	function D(e, t) {
		e === x || e < 1 || e > r ? t.preventDefault() : a?.(e, t);
	}
}
function Bt(e, t, n, r) {
	let i = [], a = Math.max(r, 0), o = Math.max(n, 0), s = o > 1 ? o - 1 : o, c = Math.min(a, t), l = t - a + 1, u = (t) => Math.max(c + 1, e - t), d = (t) => Math.min(l - 1, e + t);
	for (let e = 1; e <= c; e++) i.push({
		kind: "page",
		page: e
	});
	u(o) > c + 1 ? i.push({
		kind: "gap",
		when: "always"
	}) : u(s) > c + 1 && i.push({
		kind: "gap",
		when: "narrow"
	});
	for (let e = u(o); e <= d(o); e++) {
		if (e <= c || e >= l) continue;
		let t = e < u(s) || e > d(s);
		i.push(t ? {
			kind: "page",
			page: e,
			far: t
		} : {
			kind: "page",
			page: e
		});
	}
	d(o) < l - 1 ? i.push({
		kind: "gap",
		when: "always"
	}) : d(s) < l - 1 && i.push({
		kind: "gap",
		when: "narrow"
	});
	for (let e = Math.max(l, c + 1); e <= t; e++) i.push({
		kind: "page",
		page: e
	});
	return i;
}
var Vt = {
	progress: "_progress_f2iap_27",
	bar: "_bar_f2iap_62",
	line: "_line_f2iap_133",
	circle: "_circle_f2iap_202",
	label: "_label_f2iap_215",
	value: "_value_f2iap_216",
	"progress-slide": "_progress-slide_f2iap_1",
	"progress-spin": "_progress-spin_f2iap_1"
}, Ht = {
	LINE: Vt.line,
	CIRCLE: Vt.circle
};
function Ut({ variant: e = "LINE", value: r, max: i = 1, label: a, showLabel: o = !1, format: s, id: c, className: d = "", style: f, ...p }) {
	let m = u(), h = r !== void 0, g = `${c ?? m}-label`, _ = a !== void 0 || p["aria-labelledby"] !== void 0 || p["aria-label"] !== void 0, v = h && i > 0 ? Math.min(Math.max(r / i, 0), 1) : 0, y = [
		Vt.progress,
		Ht[e],
		d
	].filter(Boolean).join(" ");
	return l(() => {}, [_]), /* @__PURE__ */ n("div", {
		className: y,
		style: f,
		children: [
			a !== void 0 && /* @__PURE__ */ t("span", {
				id: g,
				className: Vt.label,
				"data-hidden": o ? void 0 : "",
				children: a
			}),
			s !== void 0 && h && /* @__PURE__ */ t("span", {
				className: Vt.value,
				"aria-hidden": "true",
				children: s(r, i)
			}),
			/* @__PURE__ */ t("progress", {
				...p,
				id: c,
				value: r,
				max: i,
				"aria-labelledby": a === void 0 ? p["aria-labelledby"] : g,
				className: Vt.bar,
				style: h ? { "--progress-to": v } : void 0
			})
		]
	});
}
//#endregion
//#region src/components/Radio/Radio.tsx
var Wt = {
	DEFAULT: "",
	CHIP: G.chip
};
function Gt({ variant: e = "DEFAULT", error: r, children: i, className: a = "", style: o, onBlur: s, onChange: c, onInvalid: l, ...d }) {
	let f = u(), p = _e(r), m = `${f}-error`, h = [
		G.control,
		G.radio,
		Wt[e],
		a
	].filter(Boolean).join(" "), g = [d["aria-describedby"], p.invalid && m].filter(Boolean).join(" ") || void 0;
	return /* @__PURE__ */ n("span", {
		className: G.group,
		"data-invalid": p.invalid || void 0,
		children: [/* @__PURE__ */ n("label", {
			className: h,
			style: o,
			children: [/* @__PURE__ */ t("input", {
				...d,
				type: "radio",
				"aria-describedby": g,
				"aria-invalid": p.invalid || void 0,
				className: G.input,
				onBlur: _,
				onChange: y,
				onInvalid: v
			}), /* @__PURE__ */ t("span", {
				className: G.label,
				children: i
			})]
		}), /* @__PURE__ */ t("span", {
			id: m,
			className: G.message,
			"aria-live": "polite",
			children: p.message
		})]
	});
	function _(e) {
		p.settle(e), s?.(e);
	}
	function v(e) {
		p.report(e), l?.(e);
	}
	function y(e) {
		p.clear(e.currentTarget), c?.(e);
	}
}
var Z = {
	label: "_label_jwo7h_20",
	range: "_range_jwo7h_26",
	track: "_track_jwo7h_96",
	fill: "_fill_jwo7h_97",
	tick: "_tick_jwo7h_148",
	thumb: "_thumb_jwo7h_174",
	input: "_input_jwo7h_226",
	marks: "_marks_jwo7h_330",
	mark: "_mark_jwo7h_330"
}, Kt = {
	ArrowRight: 1,
	ArrowUp: 1,
	PageUp: 1,
	ArrowLeft: -1,
	ArrowDown: -1,
	PageDown: -1
};
function qt({ label: e, min: r = 0, max: i = 100, step: a = 1, marks: o, snap: s = !1, name: c, disabled: l = !1, error: d, format: f, thumbLabels: p, minDifference: g = 0, value: _, defaultValue: v, onChange: y, className: b = "", style: x, ...S }) {
	let [C, w] = h(() => Jt(v ?? (Array.isArray(_ ?? v) ? [r, i] : r))), T = m(null), E = u(), D = `${E}-label`, O = `${E}-error`, k = _ === void 0 ? C : Jt(_), A = k.length === 2, j = s ? Qt(r, i, o) : void 0, M = Xt(o, r, i), N = M.length === 0 ? [] : Zt(M, r, i), P = [J.group, b].filter(Boolean).join(" ");
	return /* @__PURE__ */ n("div", {
		className: P,
		style: x,
		children: [
			/* @__PURE__ */ t("span", {
				id: D,
				className: Z.label,
				children: e
			}),
			/* @__PURE__ */ n("div", {
				...S,
				ref: T,
				"data-pair": A || void 0,
				"data-disabled": l || void 0,
				className: Z.range,
				style: tn(k, A, r, i),
				children: [
					/* @__PURE__ */ t("span", {
						className: Z.track,
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ t("span", {
						className: Z.fill,
						"aria-hidden": "true"
					}),
					M.map((e) => /* @__PURE__ */ t("span", {
						"aria-hidden": "true",
						className: Z.tick,
						style: { "--range-at": Yt(e.value, r, i) }
					}, e.value)),
					k.map((e, n) => /* @__PURE__ */ t("span", {
						"aria-hidden": "true",
						"data-thumb": n,
						className: Z.thumb,
						style: { "--range-at": Yt(e, r, i) }
					}, n)),
					A && p?.map((e, n) => /* @__PURE__ */ t("span", {
						id: `${E}-thumb-${n}`,
						className: J.srOnly,
						children: e
					}, n)),
					k.map((e, n) => /* @__PURE__ */ t("input", {
						type: "range",
						"data-input": n,
						className: Z.input,
						min: r,
						max: i,
						"aria-valuemin": A ? L(n).low : void 0,
						"aria-valuemax": A ? L(n).high : void 0,
						step: s ? "any" : a,
						value: e,
						name: c,
						disabled: l,
						"aria-labelledby": A ? `${D} ${E}-thumb-${n}` : D,
						"aria-valuetext": en(e, M, f),
						"aria-describedby": d ? O : void 0,
						onChange: (e) => F(n, e),
						onKeyDown: (e) => I(n, e)
					}, n))
				]
			}),
			N.length > 0 && /* @__PURE__ */ t("div", {
				className: Z.marks,
				"aria-hidden": "true",
				children: N.map((e) => /* @__PURE__ */ t("span", {
					className: Z.mark,
					"data-edge": e.value === r ? "start" : e.value === i ? "end" : void 0,
					style: { "--range-at": Yt(e.value, r, i) },
					children: e.label ?? f?.(e.value) ?? e.value
				}, e.value))
			}),
			/* @__PURE__ */ t("span", {
				id: O,
				className: J.message,
				"aria-live": "polite",
				children: d
			})
		]
	});
	function F(e, t) {
		let n = Number(t.currentTarget.value);
		R(e, j === void 0 ? n : $t(j, n));
	}
	function I(e, t) {
		if (j === void 0 || t.altKey || t.ctrlKey || t.metaKey) return;
		let n = Kt[t.key], r = t.key === "Home" ? 0 : t.key === "End" ? j.length - 1 : void 0;
		if (n === void 0 && r === void 0) return;
		t.preventDefault();
		let i = j.indexOf($t(j, k[e])), a = r ?? Math.min(Math.max(i + n, 0), j.length - 1);
		R(e, j[a]);
	}
	function L(e) {
		return A ? e === 0 ? {
			low: r,
			high: k[1] - g
		} : {
			low: k[0] + g,
			high: i
		} : {
			low: r,
			high: i
		};
	}
	function R(e, t) {
		let { low: n, high: a } = L(e), o = [...k];
		if (!(n > a)) {
			if (o[e] = Math.min(Math.max(t, n), a), j !== void 0) {
				let t = j.filter((e) => e >= n && e <= a);
				if (t.length === 0) return;
				o[e] = $t(t, o[e]);
			}
			o[e] !== k[e] && (nn(T.current, o, A, r, i), _ === void 0 && w(o), A ? y?.([o[0], o[1]]) : y?.(o[0]));
		}
	}
}
function Jt(e) {
	return Array.isArray(e) ? [...e] : [e];
}
function Yt(e, t, n) {
	return n === t ? 0 : Math.min(Math.max((e - t) / (n - t), 0), 1);
}
function Xt(e, t, n) {
	if (e === void 0) return [];
	let r = /* @__PURE__ */ new Set(), i = [];
	for (let a of e) {
		let e = typeof a == "number" ? { value: a } : a;
		e.value < t || e.value > n || r.has(e.value) || (r.add(e.value), i.push(e));
	}
	return i.sort((e, t) => e.value - t.value);
}
function Zt(e, t, n) {
	let r = (t) => e.some((e) => e.value === t), i = [...e];
	return r(t) || i.unshift({ value: t }), r(n) || i.push({ value: n }), i;
}
function Qt(e, t, n) {
	let r = Xt(n, e, t).map((e) => e.value);
	return [.../* @__PURE__ */ new Set([
		e,
		...r,
		t
	])].sort((e, t) => e - t);
}
function $t(e, t) {
	let n = e[0];
	for (let r of e) Math.abs(r - t) < Math.abs(n - t) && (n = r);
	return n;
}
function en(e, t, n) {
	let r = t.find((t) => t.value === e);
	return typeof r?.label == "string" ? r.label : n?.(e);
}
function tn(e, t, n, r) {
	return {
		"--range-from": t ? Yt(e[0], n, r) : 0,
		"--range-to": Yt(e[+!!t], n, r)
	};
}
function nn(e, t, n, r, i) {
	e !== null && (e.style.setProperty("--range-from", String(n ? Yt(t[0], r, i) : 0)), e.style.setProperty("--range-to", String(Yt(t[+!!n], r, i))));
}
var Q = {
	field: "_field_j45r5_26",
	control: "_control_j45r5_57",
	row: "_row_j45r5_97",
	value: "_value_j45r5_101",
	arrow: "_arrow_j45r5_119",
	popup: "_popup_j45r5_157",
	list: "_list_j45r5_196",
	option: "_option_j45r5_232",
	chip: "_chip_j45r5_294",
	chipRemove: "_chipRemove_j45r5_325",
	validity: "_validity_j45r5_349",
	label: "_label_j45r5_388"
}, rn = [J.field, Q.field].join(" "), an = [J.row, Q.row].join(" "), on = [J.control, Q.control].join(" "), sn = "[role=\"option\"]:not([aria-disabled=\"true\"])", cn = 1e3;
function ln({ items: e, label: r, variant: i = "single", itemLabel: a, itemValue: o, itemText: s, itemRender: c, itemDisabled: l, chipRender: d, arrowIcon: f, removeLabel: p, countLabel: g, name: _, disabled: v = !1, required: y = !1, error: b, value: x, defaultValue: S, onChange: C, className: w = "", style: T, ...E }) {
	let [D, O] = h(() => fn(S)), [k, A] = h(!1), j = m(null), M = m(null), N = m(null), P = m(null), F = m({
		text: "",
		timer: 0
	}), I = u(), L = _e(b), R = `${I}-popup`, z = `${I}-list`, B = `${I}-label`, V = `${I}-value`, ee = `${I}-error`, te = `--select-${I.replace(/[^\w-]/g, "-")}`, H = i === "multi", U = x === void 0 ? D : fn(x), ne = e.filter((e, t) => U.includes(ae(e, t))), re = [J.group, w].filter(Boolean).join(" ");
	return /* @__PURE__ */ n("div", {
		className: re,
		style: T,
		children: [/* @__PURE__ */ n("div", {
			...E,
			"data-variant": i,
			"data-filled": U.length > 0 || void 0,
			"data-invalid": L.invalid || void 0,
			className: rn,
			style: { anchorName: te },
			children: [
				/* @__PURE__ */ t("span", {
					id: B,
					className: J.label,
					children: r
				}),
				/* @__PURE__ */ n("div", {
					className: an,
					children: [H && ne.map((e, r) => /* @__PURE__ */ n("button", {
						type: "button",
						className: Q.chip,
						disabled: v,
						"aria-label": p?.(se(e, r)),
						onClick: () => W(ae(e, r)),
						children: [/* @__PURE__ */ t("span", {
							"aria-hidden": "true",
							children: d ? d(e) : oe(e)
						}), /* @__PURE__ */ t("span", {
							className: Q.chipRemove,
							"aria-hidden": "true",
							children: "×"
						})]
					}, ae(e, r))), /* @__PURE__ */ t("button", {
						type: "button",
						id: I,
						ref: N,
						role: "combobox",
						"aria-haspopup": "listbox",
						"aria-expanded": k,
						"aria-controls": z,
						disabled: v,
						"aria-labelledby": `${B} ${V}`,
						"aria-describedby": L.invalid ? ee : void 0,
						"aria-invalid": L.invalid || void 0,
						"aria-required": y || void 0,
						popoverTarget: v ? void 0 : R,
						className: on,
						children: /* @__PURE__ */ t("span", {
							id: V,
							className: Q.value,
							children: H ? /* @__PURE__ */ t("span", {
								className: J.srOnly,
								children: g?.(U.length)
							}) : ne[0] !== void 0 && (c ? c(ne[0]) : oe(ne[0]))
						})
					})]
				}),
				f !== void 0 && /* @__PURE__ */ t("span", {
					className: Q.arrow,
					"aria-hidden": "true",
					children: f
				}),
				/* @__PURE__ */ t(qe, {
					id: R,
					ref: j,
					role: "presentation",
					anchor: te,
					className: Q.popup,
					onToggle: le,
					children: /* @__PURE__ */ t(it, {
						axis: "block",
						fade: !0,
						trap: !0,
						id: z,
						ref: M,
						role: "listbox",
						"aria-multiselectable": H || void 0,
						"aria-labelledby": B,
						tabIndex: -1,
						className: Q.list,
						onKeyDown: ue,
						children: e.map((e, n) => {
							let r = ae(e, n), i = hn(e, l);
							return /* @__PURE__ */ t("div", {
								role: "option",
								tabIndex: -1,
								"aria-selected": U.includes(r),
								"aria-disabled": i || void 0,
								className: Q.option,
								onClick: () => !i && W(r),
								children: c ? c(e) : oe(e)
							}, r);
						})
					})
				}),
				_ && U.map((e) => /* @__PURE__ */ t("input", {
					type: "hidden",
					name: _,
					value: e,
					disabled: v
				}, e)),
				y && /* @__PURE__ */ t("input", {
					ref: P,
					required: !0,
					disabled: v,
					id: `${I}-validity`,
					autoComplete: "off",
					tabIndex: -1,
					"aria-hidden": "true",
					value: U.join(","),
					className: Q.validity,
					onChange: un,
					onFocus: ie,
					onInvalid: L.report
				})
			]
		}), /* @__PURE__ */ t("span", {
			id: ee,
			className: J.message,
			"aria-live": "polite",
			children: L.message
		})]
	});
	function ie(e) {
		e.preventDefault(), N.current?.focus();
	}
	function ae(e, t) {
		return String(mn(e, o, t));
	}
	function oe(e) {
		return pn(e, a, e);
	}
	function se(e, t) {
		if (s !== void 0) return String(pn(e, s, ""));
		let n = oe(e);
		return typeof n == "string" || typeof n == "number" ? String(n) : ae(e, t);
	}
	function ce() {
		return Array.from(M.current?.querySelectorAll(sn) ?? []);
	}
	function W(t) {
		let n = H ? U.includes(t) ? U.filter((e) => e !== t) : [...U, t] : [t];
		x === void 0 && O(n), n.length > 0 && L.drop();
		let r = e.filter((e, t) => n.includes(ae(e, t)));
		H ? C?.(n, r) : C?.(n[0] ?? null, r[0] ?? null), H || j.current?.hidePopover();
	}
	function le(e) {
		if (A(e.newState === "open"), fe(), e.newState !== "open") return;
		let t = ce();
		(t[t.findIndex((e) => e.getAttribute("aria-selected") === "true")] ?? t[0])?.focus();
	}
	function ue(e) {
		let t = ce(), n = t.indexOf(document.activeElement), r = t.length - 1, i = {
			ArrowDown: n >= r ? 0 : n + 1,
			ArrowUp: n <= 0 ? r : n - 1,
			Home: 0,
			End: r
		}[e.key];
		i === void 0 ? e.key === " " || e.key === "Enter" ? (e.preventDefault(), document.activeElement?.click()) : e.key === "Tab" ? j.current?.hidePopover() : de(e) : (e.preventDefault(), t[i]?.focus());
	}
	function de(e) {
		if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;
		let t = F.current, n = t.text.length > 0 && t.text === e.key.toLowerCase().repeat(t.text.length);
		window.clearTimeout(t.timer), t.timer = window.setTimeout(fe, cn), t.text = n ? e.key.toLowerCase() : t.text + e.key.toLowerCase();
		let r = ce(), i = r.indexOf(document.activeElement), a = t.text.length > 1 && !n ? i : i + 1, o = dn(r, t.text, a);
		o !== void 0 && (e.preventDefault(), o.focus());
	}
	function fe() {
		window.clearTimeout(F.current.timer), F.current.text = "";
	}
}
function un() {}
function dn(e, t, n) {
	for (let r = 0; r < e.length; r += 1) {
		let i = e[(n + r + e.length) % e.length];
		if (i !== void 0 && i.getAttribute("aria-disabled") !== "true" && (i.textContent ?? "").trim().toLowerCase().startsWith(t)) return i;
	}
}
function fn(e) {
	return e == null || e === "" ? [] : Array.isArray(e) ? e.map(String) : [String(e)];
}
function pn(e, t, n) {
	return t === void 0 ? n : typeof t == "function" ? t(e) : e[t];
}
function mn(e, t, n) {
	let r = pn(e, t, e);
	return typeof r == "string" || typeof r == "number" ? r : n;
}
function hn(e, t) {
	return pn(e, t, !1);
}
var $ = {
	steps: "_steps_dineb_8",
	item: "_item_dineb_40",
	hit: "_hit_dineb_55",
	mark: "_mark_dineb_97",
	text: "_text_dineb_229",
	label: "_label_dineb_235",
	note: "_note_dineb_241",
	sr: "_sr_dineb_265"
};
//#endregion
//#region src/components/Steps/Steps.tsx
function gn({ items: r, current: i, done: a, orientation: o = "HORIZONTAL", ident: c = !0, doneIcon: l, errorIcon: u, clickable: d, onStepClick: f, label: p, labels: m, className: h = "", ...g }) {
	let _ = s(ut), v = r ?? _?.steps.map((e) => ({
		name: e.name,
		label: e.title ?? e.name,
		description: e.description
	})) ?? [], y = i ?? _?.currentStepIndex ?? 0, b = a ?? (_ !== void 0 && r === void 0 ? v.map((e, t) => e.name !== void 0 && _.reached.includes(e.name) && t !== y ? t : -1).filter((e) => e >= 0) : void 0), x = d ?? f !== void 0, S = v.length, C = [$.steps, h].filter(Boolean).join(" ");
	return S === 0 ? null : /* @__PURE__ */ t("ol", {
		...g,
		"aria-label": p,
		"data-orientation": o,
		"data-ident": c === !1 ? "bar" : "mark",
		className: C,
		children: v.map((r, i) => {
			let a = w(r, i), o = x && r.disabled !== !0 && (a === "done" || a === "error" || i === y), s = /* @__PURE__ */ n(e, { children: [
				c !== !1 && /* @__PURE__ */ t("span", {
					className: $.mark,
					"aria-hidden": "true",
					children: T(r, a, i)
				}),
				/* @__PURE__ */ n("span", {
					className: $.text,
					children: [/* @__PURE__ */ t("span", {
						className: $.label,
						children: r.label
					}), E(r) !== void 0 && /* @__PURE__ */ t("span", {
						className: $.note,
						children: E(r)
					})]
				}),
				/* @__PURE__ */ t("span", {
					className: $.sr,
					children: `${m.step(i, S)}${D(a) === "" ? "" : `, ${D(a)}`}`
				})
			] });
			return /* @__PURE__ */ t("li", {
				className: $.item,
				"data-state": a,
				children: o ? /* @__PURE__ */ t("button", {
					type: "button",
					className: $.hit,
					"aria-current": i === y ? "step" : void 0,
					onClick: () => O(i, r),
					children: s
				}) : /* @__PURE__ */ t("span", {
					className: $.hit,
					"aria-current": i === y ? "step" : void 0,
					"aria-disabled": x && r.disabled === !0 ? !0 : void 0,
					children: s
				})
			}, r.name ?? i);
		})
	});
	function w(e, t) {
		return e.error !== void 0 && e.error !== !1 ? "error" : t === y ? "current" : b === void 0 ? t < y ? "done" : "next" : b.includes(t) ? "done" : "next";
	}
	function T(e, t, n) {
		return e.icon === void 0 ? t === "error" && u !== void 0 ? u : t === "done" && l !== void 0 && l !== !1 ? l : c === !0 ? n + 1 : c : e.icon;
	}
	function E(e) {
		return typeof e.error == "boolean" || e.error === void 0 ? e.description : e.error;
	}
	function D(e) {
		return e === "done" ? m.done : e === "current" ? m.current : e === "error" ? m.error : "";
	}
	function O(e, t) {
		f === void 0 ? _ !== void 0 && t.name !== void 0 && _.goToStep(t.name) : f(e, t);
	}
}
var _n = {
	switch: "_switch_1bn8u_10",
	input: "_input_1bn8u_49",
	label: "_label_1bn8u_102"
};
//#endregion
//#region src/components/Switch/Switch.tsx
function vn({ error: e, children: r, className: i = "", style: a, onBlur: o, onChange: s, onInvalid: c, ...l }) {
	let d = u(), f = _e(e), p = `${d}-error`, m = [_n.switch, i].filter(Boolean).join(" "), h = [l["aria-describedby"], f.invalid && p].filter(Boolean).join(" ") || void 0;
	return /* @__PURE__ */ n("span", {
		className: G.group,
		"data-invalid": f.invalid || void 0,
		children: [/* @__PURE__ */ n("label", {
			className: m,
			style: a,
			children: [/* @__PURE__ */ t("input", {
				...l,
				type: "checkbox",
				role: "switch",
				"aria-describedby": h,
				"aria-invalid": f.invalid || void 0,
				className: _n.input,
				onBlur: g,
				onChange: v,
				onInvalid: _
			}), /* @__PURE__ */ t("span", {
				className: _n.label,
				children: r
			})]
		}), /* @__PURE__ */ t("span", {
			id: p,
			className: G.message,
			"aria-live": "polite",
			children: f.message
		})]
	});
	function g(e) {
		f.settle(e), o?.(e);
	}
	function _(e) {
		f.report(e), c?.(e);
	}
	function v(e) {
		f.clear(e.currentTarget), s?.(e);
	}
}
//#endregion
//#region src/components/Tabs/Tabs.context.ts
var yn = a(null);
function bn(e) {
	let t = s(yn);
	if (t === null) throw Error(`${e} должен лежать внутри <Tabs>`);
	return t;
}
function xn(e) {
	return e.replace(/[^\p{L}\p{N}_-]/gu, "-");
}
var Sn = {
	tabs: "_tabs_1cj3k_11",
	content: "_content_1cj3k_111"
}, Cn = "[role=\"tab\"]:not([aria-disabled=\"true\"])";
function wn({ value: e, defaultValue: n, onChange: r, variant: i = "LINE", orientation: a = "horizontal", motion: o = "fade", className: s = "", ...c }) {
	let [l, d] = h(() => n ?? ""), f = u(), m = p(() => ({
		base: f,
		active: e ?? l,
		orientation: a,
		variant: i,
		motion: o,
		select: v
	}), [
		f,
		e,
		l,
		a,
		i,
		o
	]), g = m.active, _ = [Sn.tabs, s].filter(Boolean).join(" ");
	return /* @__PURE__ */ t(yn, {
		value: m,
		children: /* @__PURE__ */ t("div", {
			...c,
			"data-orientation": a,
			"data-variant": i,
			"data-motion": o,
			className: _
		})
	});
	function v(t) {
		t !== g && (e === void 0 && d(t), r?.(t));
	}
}
function Tn({ label: e, className: n = "", children: r, onKeyDown: i, ...a }) {
	let { base: o, orientation: s, variant: c } = bn("Tabs.Buttons"), l = m(null);
	return /* @__PURE__ */ t(ue, {
		...a,
		ref: l,
		role: "tablist",
		variant: c,
		pill: `--pill-${xn(o)}`,
		"aria-label": typeof e == "string" ? e : a["aria-label"],
		"aria-orientation": s,
		className: n,
		onKeyDown: u,
		children: r
	});
	function u(e) {
		if (i?.(e), e.defaultPrevented) return;
		let t = Array.from(l.current?.querySelectorAll(Cn) ?? []), n = t.indexOf(document.activeElement), r = t.length - 1, a = s === "vertical" ? "ArrowDown" : "ArrowRight", o = s === "vertical" ? "ArrowUp" : "ArrowLeft", c = {
			[a]: n >= r ? 0 : n + 1,
			[o]: n <= 0 ? r : n - 1,
			Home: 0,
			End: r
		}[e.key];
		c !== void 0 && (e.preventDefault(), t[c]?.focus(), t[c]?.click());
	}
}
function En({ value: e, disabled: n = !1, className: r = "", onClick: i, ...a }) {
	let { base: o, active: s, select: c } = bn("Tabs.Button"), l = s === e, u = xn(e), d = [W.item, r].filter(Boolean).join(" ");
	return /* @__PURE__ */ t("button", {
		...a,
		type: "button",
		id: `${o}-${u}-tab`,
		role: "tab",
		"aria-selected": l,
		"aria-controls": `${o}-${u}-panel`,
		"aria-disabled": n || void 0,
		tabIndex: l ? 0 : -1,
		className: d,
		onClick: f
	});
	function f(t) {
		i?.(t), !(n || t.defaultPrevented) && c(e);
	}
}
function Dn({ value: e, className: n = "", children: r, tabIndex: i, lazy: a = !1, ...o }) {
	let { base: s, active: c, motion: u, select: d } = bn("Tabs.Content"), p = m(null), [g, _] = h(c === e), v = c === e, y = xn(e), b = [Sn.content, n].filter(Boolean).join(" ");
	return a && v && !g && _(!0), f(() => {
		let e = p.current;
		e !== null && (v ? e.removeAttribute("data-side") : (e.setAttribute("hidden", "until-found"), u === "slide" ? e.setAttribute("data-side", On(`${s}-${y}-tab`, `${s}-${xn(c)}-tab`)) : e.removeAttribute("data-side")));
	}, [
		c,
		s,
		y,
		u,
		v
	]), l(() => {
		let t = p.current;
		if (t === null) return;
		function n() {
			d(e);
		}
		return t.addEventListener("beforematch", n), () => t.removeEventListener("beforematch", n);
	}, [d, e]), /* @__PURE__ */ t("div", {
		...o,
		ref: p,
		id: `${s}-${y}-panel`,
		role: "tabpanel",
		"aria-labelledby": `${s}-${y}-tab`,
		hidden: !v || void 0,
		tabIndex: i,
		className: b,
		children: a && !g ? null : r
	});
}
function On(e, t) {
	let n = document.getElementById(e), r = document.getElementById(t);
	return n === null || r === null ? "after" : (n.compareDocumentPosition(r) & Node.DOCUMENT_POSITION_PRECEDING) === 0 ? "before" : "after";
}
wn.Buttons = Tn, wn.Button = En, wn.Content = Dn;
var kn = {
	field: "_field_1b52u_8",
	control: "_control_1b52u_15"
}, An = [J.field, kn.field].join(" "), jn = [J.control, kn.control].join(" ");
function Mn({ label: e, name: r, value: i, defaultValue: a, onChange: o, autoGrow: s = !0, rows: c = 3, error: l, className: d = "", id: f, onBlur: p, onInvalid: m, ...g }) {
	let [_, v] = h(() => String(a ?? "")), y = u(), b = _e(l), x = f ?? y, S = `${x}-error`, C = i === void 0 ? _ : String(i), w = [g["aria-describedby"], b.invalid && S].filter(Boolean).join(" ") || void 0, T = [J.group, d].filter(Boolean).join(" ");
	return /* @__PURE__ */ n("span", {
		className: T,
		children: [/* @__PURE__ */ n("label", {
			"data-filled": C !== "" || void 0,
			"data-invalid": b.invalid || void 0,
			className: An,
			onMouseDown: (e) => Tt(e, J.control),
			children: [/* @__PURE__ */ t("span", {
				className: J.label,
				children: e
			}), /* @__PURE__ */ t("span", {
				className: J.row,
				children: /* @__PURE__ */ t("textarea", {
					...g,
					id: x,
					name: r,
					rows: c,
					value: C,
					"data-grow": s || void 0,
					"aria-describedby": w,
					"aria-invalid": b.invalid || void 0,
					className: jn,
					onBlur: E,
					onChange: O,
					onInvalid: D
				})
			})]
		}), /* @__PURE__ */ t("span", {
			id: S,
			className: J.message,
			"aria-live": "polite",
			children: b.message
		})]
	});
	function E(e) {
		b.settle(e), p?.(e);
	}
	function D(e) {
		b.report(e), m?.(e);
	}
	function O(e) {
		b.clear(e.currentTarget), i === void 0 && v(e.currentTarget.value), o?.(e.currentTarget.value);
	}
}
var Nn = {
	region: "_region_1agzj_10",
	toast: "_toast_1agzj_33",
	icon: "_icon_1agzj_93",
	text: "_text_1agzj_99",
	close: "_close_1agzj_109",
	life: "_life_1agzj_1"
}, Pn = 160, Fn = /* @__PURE__ */ new Map();
function In({ position: e = "BOTTOM_END", duration: n = 3e3, label: r, closeLabel: i, className: a = "", ref: o }) {
	let [s, u] = h([]), f = m(0), p = m(/* @__PURE__ */ new Set()), _ = c((e) => {
		let t = setTimeout(() => {
			p.current.delete(t), e();
		}, Pn);
		p.current.add(t);
	}, []), v = c((e) => {
		u((t) => t.map((t) => t.id === e ? {
			...t,
			closing: !0
		} : t)), _(() => u((t) => t.filter((t) => t.id !== e)));
	}, [_]);
	return d(o, () => ({ show(t, n = {}) {
		u((e) => [...e, {
			...n,
			id: f.current++,
			content: t
		}]), zn(Fn.get(e));
	} }), [e]), l(() => {
		let e = p.current;
		return () => e.forEach(clearTimeout);
	}, []), g(s.map((e) => /* @__PURE__ */ t(Ln, {
		item: e,
		duration: e.duration ?? n,
		closeLabel: i,
		className: a,
		onDismiss: () => v(e.id)
	}, e.id)), Rn(e, r));
}
function Ln({ item: r, duration: i, closeLabel: a, className: o, onDismiss: s }) {
	let u = m(s), d = c((e) => {
		return e === null ? void 0 : (e.addEventListener("animationend", t), () => e.removeEventListener("animationend", t));
		function t(t) {
			t.target === e && t.animationName === Nn.life && u.current();
		}
	}, []), f = [Nn.toast, o].filter(Boolean).join(" "), p = i > 0 && !r.closing ? `${i}ms` : void 0, h = {
		icon: r.icon,
		"data-state": r.closing ? "closed" : "open",
		"data-life": p === void 0 ? void 0 : "",
		style: { "--toast-life": p },
		className: f,
		ref: d
	}, g = /* @__PURE__ */ n(e, { children: [/* @__PURE__ */ t("span", {
		className: Nn.text,
		children: r.content
	}), /* @__PURE__ */ t("button", {
		type: "button",
		className: Nn.close,
		"aria-label": a,
		onClick: () => u.current(),
		children: /* @__PURE__ */ t("span", {
			"aria-hidden": "true",
			children: "×"
		})
	})] });
	return l(() => {
		u.current = s;
	}), r.variant === void 0 ? /* @__PURE__ */ t(O, {
		...h,
		children: g
	}) : /* @__PURE__ */ t(O, {
		variant: r.variant,
		label: r.label,
		...h,
		children: g
	});
}
function Rn(e, t) {
	let n = Fn.get(e);
	if (n?.isConnected) return n.setAttribute("aria-label", t), n;
	let r = document.createElement("div");
	return r.className = Nn.region, r.dataset.position = e, r.setAttribute("popover", "manual"), r.setAttribute("role", "region"), r.setAttribute("aria-label", t), r.setAttribute("aria-live", "polite"), r.setAttribute("aria-atomic", "false"), document.body.append(r), Fn.set(e, r), zn(r), r;
}
function zn(e) {
	if (e?.isConnected) {
		try {
			e.hidePopover();
		} catch {}
		try {
			e.showPopover();
		} catch {}
	}
}
var Bn = { tooltip: "_tooltip_to034_9" }, Vn = {
	"block-start": {
		area: "block-start span-inline-end",
		origin: "bottom center",
		block: "0 var(--tooltip-gap)",
		inline: "0"
	},
	"block-end": {
		area: "block-end span-inline-end",
		origin: "top center",
		block: "var(--tooltip-gap) 0",
		inline: "0"
	},
	"inline-start": {
		area: "inline-start span-block-end",
		origin: "center right",
		block: "0",
		inline: "0 var(--tooltip-gap)"
	},
	"inline-end": {
		area: "inline-end span-block-end",
		origin: "center left",
		block: "0",
		inline: "var(--tooltip-gap) 0"
	}
}, Hn = 150;
function Un({ text: r, children: a, placement: o = "block-start", delay: s = 400, mode: c = "description", className: d = "", style: f, ...p }) {
	l(We, []);
	let h = u(), g = m(null), _ = m(void 0), v = m(void 0), y = `--tooltip-${h.replace(/[^\w-]/g, "-")}`, b = c === "label" ? "aria-labelledby" : "aria-describedby", x = i(a, {
		[b]: h,
		style: {
			...a.props.style,
			anchorName: y
		},
		onPointerEnter: O,
		onPointerLeave: k,
		onFocus: A,
		onBlur: j
	}), S = {
		...f,
		"--tooltip-anchor": y,
		"--tooltip-area": Vn[o].area,
		"--tooltip-origin": Vn[o].origin,
		"--tooltip-margin-block": Vn[o].block,
		"--tooltip-margin-inline": Vn[o].inline
	}, C = [Bn.tooltip, d].filter(Boolean).join(" ");
	return l(() => () => {
		clearTimeout(_.current), clearTimeout(v.current);
	}, []), l(() => {}, [h, b]), /* @__PURE__ */ n(e, { children: [x, /* @__PURE__ */ t("div", {
		...p,
		id: h,
		ref: g,
		popover: "hint",
		role: "tooltip",
		className: C,
		style: S,
		onPointerEnter: E,
		onPointerLeave: D,
		children: r
	})] });
	function w() {
		clearTimeout(v.current), g.current?.showPopover();
	}
	function T() {
		clearTimeout(_.current), g.current?.hidePopover();
	}
	function E() {
		clearTimeout(v.current);
	}
	function D() {
		clearTimeout(v.current), v.current = setTimeout(T, Hn);
	}
	function O(e) {
		a.props.onPointerEnter?.(e), e.pointerType !== "touch" && (clearTimeout(v.current), clearTimeout(_.current), _.current = setTimeout(w, s));
	}
	function k(e) {
		a.props.onPointerLeave?.(e), clearTimeout(_.current), D();
	}
	function A(e) {
		a.props.onFocus?.(e), e.target.matches(":focus-visible") && w();
	}
	function j(e) {
		a.props.onBlur?.(e), T();
	}
}
//#endregion
export { w as Accordion, O as Alert, z as Breadcrumbs, P as Button, fe as ButtonGroup, ye as Checkbox, Te as Container, ke as Dialog, Ie as Drawer, ot as Dropdown, lt as Fieldset, yt as Flow, wt as Form, It as Input, Lt as JsonViewer, zt as Pagination, qe as Popover, Ut as Progress, Gt as Radio, qt as Range, it as Scroll, ln as Select, gn as Steps, vn as Switch, wn as Tabs, Mn as Textarea, In as Toast, Un as Tooltip, S as Typography, Se as Wrapper, dt as useFlow, bn as useTabs };
