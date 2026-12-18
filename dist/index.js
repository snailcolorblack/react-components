import { Fragment as e, jsx as t, jsxs as n } from "react/jsx-runtime";
import { Fragment as r, cloneElement as i, createContext as a, createElement as o, use as s, useCallback as c, useEffect as l, useId as u, useImperativeHandle as d, useLayoutEffect as f, useMemo as p, useRef as m, useState as h } from "react";
import { createPortal as g, useFormStatus as _ } from "react-dom";
var v = {
	text: "_text_1yk8m_12",
	h1: "_h1_1yk8m_56",
	h2: "_h2_1yk8m_61",
	h3: "_h3_1yk8m_66",
	h4: "_h4_1yk8m_71",
	h5: "_h5_1yk8m_76",
	h6: "_h6_1yk8m_80",
	p: "_p_1yk8m_84",
	caption: "_caption_1yk8m_105",
	note: "_note_1yk8m_109",
	lead: "_lead_1yk8m_113",
	subtitle: "_subtitle_1yk8m_117",
	inheritable: "_inheritable_1yk8m_123"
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
	accordion: "_accordion_7yygj_6",
	accordion_header: "_accordion_header_7yygj_28",
	accordion_header__title: "_accordion_header__title_7yygj_42",
	icon: "_icon_7yygj_57",
	icon_default: "_icon_default_7yygj_68",
	accordion_content: "_accordion_content_7yygj_152"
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
	alert: "_alert_en9em_16",
	icon: "_icon_en9em_64",
	word: "_word_en9em_80"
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
			r !== void 0 && /* @__PURE__ */ t("span", {
				className: D.word,
				children: r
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
	button: "_button_804e3_2",
	default: "_default_804e3_65",
	contrast: "_contrast_804e3_69",
	outline: "_outline_804e3_78",
	inline: "_inline_804e3_104",
	full: "_full_804e3_125",
	fill: "_fill_804e3_129",
	label: "_label_804e3_214",
	spinner: "_spinner_804e3_224",
	"button-spin": "_button-spin_804e3_1"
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
	breadcrumbs: "_breadcrumbs_gcfjw_9",
	list: "_list_gcfjw_41",
	item: "_item_gcfjw_51",
	link: "_link_gcfjw_62",
	text: "_text_gcfjw_90",
	current: "_current_gcfjw_105",
	label: "_label_gcfjw_83",
	icon: "_icon_gcfjw_121",
	separator: "_separator_gcfjw_142",
	more: "_more_gcfjw_152"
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
var V = 16, ee = 300, H = 140, U = /* @__PURE__ */ new WeakMap();
function te(e) {
	return c((t) => {
		if (oe(e, t), t !== null) return t.addEventListener("wheel", ne, { passive: !1 }), () => {
			t.removeEventListener("wheel", ne), oe(e, null);
		};
	}, [e]);
}
function ne(e) {
	let t = e.currentTarget;
	if (t.dataset.axis === "block") return;
	let n = t.scrollWidth - t.clientWidth;
	if (n < 1 || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;
	let r = e.deltaY > 0;
	(r ? n - Math.abs(t.scrollLeft) < 1 : Math.abs(t.scrollLeft) < 1) && t.dataset.trap === void 0 || (e.preventDefault(), t.dataset.mode === "fixed" ? G(t, r) : re(t, ae(e, t)));
}
function re(e, t) {
	let n = e.scrollWidth - e.clientWidth, r = getComputedStyle(e).direction === "rtl", i = U.get(e), a = performance.now(), o = i !== void 0 && a - i.at < ee ? i.left : e.scrollLeft, s = Math.min(Math.max(o + t, r ? -n : 0), r ? 0 : n);
	i?.raf !== void 0 && cancelAnimationFrame(i.raf), matchMedia("(prefers-reduced-motion: reduce)").matches ? (U.set(e, {
		at: a,
		left: s,
		index: -1
	}), e.scrollTo({
		left: s,
		behavior: "instant"
	})) : U.set(e, {
		at: a,
		left: s,
		index: -1,
		from: e.scrollLeft,
		start: a,
		raf: requestAnimationFrame(() => W(e))
	});
}
function W(e) {
	let t = U.get(e);
	if (t?.from === void 0 || t.start === void 0) return;
	let n = Math.min((performance.now() - t.start) / H, 1), r = 1 - (1 - n) ** 3;
	e.scrollTo({
		left: t.from + (t.left - t.from) * r,
		behavior: "instant"
	}), n < 1 ? U.set(e, {
		...t,
		raf: requestAnimationFrame(() => W(e))
	}) : U.set(e, {
		...t,
		raf: void 0
	});
}
function G(e, t) {
	let n = Array.from(e.children);
	if (n.length === 0) return;
	let r = U.get(e), i = r !== void 0 && r.index >= 0 && Date.now() - r.at < ee ? r.index : ie(e, n), a = Math.min(Math.max(i + (t ? 1 : -1), 0), n.length - 1);
	U.set(e, {
		at: Date.now(),
		left: e.scrollLeft,
		index: a
	}), n[a].scrollIntoView({
		block: "nearest",
		inline: "start",
		behavior: "smooth"
	});
}
function ie(e, t) {
	let n = getComputedStyle(e).direction === "rtl", r = (e) => n ? e.right : e.left, i = r(e.getBoundingClientRect()), a = 0, o = Infinity;
	for (let [e, n] of t.entries()) {
		let t = Math.abs(r(n.getBoundingClientRect()) - i);
		t < o && (o = t, a = e);
	}
	return a;
}
function ae(e, t) {
	return e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * V : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * t.clientWidth : e.deltaY;
}
function oe(e, t) {
	typeof e == "function" ? e(t) : e && (e.current = t);
}
var K = {
	group: "_group_1bpxd_42",
	line: "_line_1bpxd_85",
	pill: "_pill_1bpxd_101",
	item: "_item_1bpxd_116",
	input: "_input_1bpxd_159",
	indicator: "_indicator_1bpxd_206",
	field: "_field_1bpxd_296",
	legend: "_legend_1bpxd_306",
	hiddenLegend: "_hiddenLegend_1bpxd_320"
}, se = {
	LINE: K.line,
	PILL: K.pill
};
function ce({ as: e, variant: r, pill: i, className: a = "", style: o, children: s, ref: c, ...l }) {
	let u = te(c), d = e ?? "div", f = [
		K.group,
		se[r],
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
			className: K.indicator,
			role: "presentation",
			"aria-hidden": "true"
		}), s]
	});
}
//#endregion
//#region src/components/ButtonGroup/ButtonGroup.tsx
var le = a(null);
function ue({ label: e, showLabel: r = !1, variant: i = "PILL", name: a, value: o, defaultValue: s, onChange: c, className: l = "", children: d, ...f }) {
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
	]), g = [K.field, l].filter(Boolean).join(" ");
	return /* @__PURE__ */ t(le, {
		value: h,
		children: /* @__PURE__ */ n("fieldset", {
			...f,
			className: g,
			children: [/* @__PURE__ */ t("legend", {
				className: r ? K.legend : K.hiddenLegend,
				children: e
			}), /* @__PURE__ */ t(ce, {
				variant: i,
				pill: `--pill-${m.replace(/[^\w-]/g, "-")}`,
				children: d
			})]
		})
	});
}
function de({ value: e, children: r, className: i = "", onChange: a, ...o }) {
	let c = s(le);
	if (c === null) throw Error("ButtonGroup.Item должен лежать внутри <ButtonGroup>");
	let l = c, u = l.value !== void 0, d = [K.item, i].filter(Boolean).join(" ");
	return /* @__PURE__ */ n("label", {
		className: d,
		children: [/* @__PURE__ */ t("input", {
			...o,
			type: "radio",
			name: l.name,
			value: e,
			checked: u ? l.value === e : void 0,
			defaultChecked: u ? void 0 : l.defaultValue === e,
			className: K.input,
			onChange: f
		}), r]
	});
	function f(t) {
		a?.(t), t.currentTarget.checked && l.onChange?.(e);
	}
}
ue.Item = de;
//#endregion
//#region src/components/Field/Field.validity.ts
var fe = pe(":user-invalid");
function pe(e) {
	try {
		return document.createElement("input").matches(e), !0;
	} catch {
		return !1;
	}
}
function me(e) {
	return e.validity.valid ? !1 : !fe || e.matches(":user-invalid");
}
function he(e) {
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
		n(me(t) ? t.validationMessage : "");
	}
	function o(e) {
		e !== null && e.validity.valid && n("");
	}
	function s() {
		n("");
	}
}
var q = {
	group: "_group_rhgaq_27",
	message: "_message_rhgaq_38",
	control: "_control_rhgaq_48",
	input: "_input_rhgaq_71",
	checkbox: "_checkbox_rhgaq_106",
	radio: "_radio_rhgaq_132",
	label: "_label_rhgaq_158",
	chip: "_chip_rhgaq_176"
}, ge = {
	DEFAULT: "",
	CHIP: q.chip
};
function _e({ variant: e = "DEFAULT", indeterminate: r = !1, error: i, children: a, className: o = "", style: s, ref: d, onBlur: f, onChange: p, onInvalid: h, ...g }) {
	let _ = m(null), v = u(), y = he(i), b = c((e) => {
		_.current = e, typeof d == "function" ? d(e) : d && (d.current = e);
	}, [d]), x = `${v}-error`, S = [
		q.control,
		q.checkbox,
		ge[e],
		o
	].filter(Boolean).join(" "), C = [g["aria-describedby"], y.invalid && x].filter(Boolean).join(" ") || void 0;
	return l(() => {
		_.current && (_.current.indeterminate = r);
	}, [r]), /* @__PURE__ */ n("span", {
		className: q.group,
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
				className: q.input,
				onBlur: w,
				onChange: E,
				onInvalid: T
			}), /* @__PURE__ */ t("span", {
				className: q.label,
				children: a
			})]
		}), /* @__PURE__ */ t("span", {
			id: x,
			className: q.message,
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
var ve = {
	wrapper: "_wrapper_5okam_9",
	card: "_card_5okam_52",
	plain: "_plain_5okam_65"
}, ye = {
	CARD: ve.card,
	PLAIN: ve.plain
};
function be(e) {
	let { as: n, variant: r = "CARD", className: i = "", ...a } = e, o = n ?? "div", s = n === "button" ? a.type ?? "button" : a.type, c = [
		ve.wrapper,
		ye[r],
		i
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ t(o, {
		...a,
		type: s,
		className: c
	});
}
var xe = {
	container: "_container_x17vu_10",
	wide: "_wide_x17vu_44",
	normal: "_normal_x17vu_51",
	phone: "_phone_x17vu_58"
}, Se = {
	WIDE: xe.wide,
	NORMAL: xe.normal,
	PHONE: xe.phone
};
function Ce(e) {
	let { size: n = "NORMAL", className: r = "", ...i } = e, a = [
		xe.container,
		Se[n],
		r
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ t(be, {
		...i,
		variant: "PLAIN",
		className: a
	});
}
//#endregion
//#region src/hooks/useLinger.ts
function we(e, t) {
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
var Te = { dialog: "_dialog_obyk5_2" }, Ee = typeof HTMLDialogElement < "u" && "closedBy" in HTMLDialogElement.prototype;
function De({ className: e = "", open: n, label: r, closedBy: i = "any", ref: a, children: o, ...s }) {
	let u = m(null), d = c((e) => {
		u.current = e, typeof a == "function" ? a(e) : a && (a.current = e);
	}, [a]), f = we(n, u), p = [Te.dialog, e].filter(Boolean).join(" ");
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
		if (s.onClick?.(e), Ee || i !== "any" || e.defaultPrevented || e.target !== e.currentTarget) return;
		let { top: t, right: n, bottom: r, left: a } = e.currentTarget.getBoundingClientRect();
		(e.clientY < t || e.clientY > r || e.clientX < a || e.clientX > n) && e.currentTarget.close();
	}
}
//#endregion
//#region src/components/Drawer/Drawer.drag.ts
var Oe = .4, ke = .5;
function Ae(e, t) {
	return e >= 0 || t ? e : 0;
}
function je({ distance: e, speed: t, size: n, step: r, steps: i }) {
	let a = Math.abs(t) >= ke, o = a ? t > 0 : e > 0, s = Math.abs(e) >= n * Oe;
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
var Me = {
	drawer: "_drawer_1logo_10",
	body: "_body_1logo_221",
	handle: "_handle_1logo_240",
	bar: "_bar_1logo_277"
}, Ne = {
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
function Pe({ open: e, onClose: r, side: i = "bottom", variant: a = "HANDLE", snap: o = ["auto"], defaultSnap: s = 0, onSnapChange: c, drag: l = "touch", label: u, labels: d, className: f = "", style: p, children: g, ..._ }) {
	let [v, y] = h(Math.min(Math.max(s, 0), o.length - 1)), b = m(null), x = m(null), S = m(null), C = m(!1), { axis: w, sign: T } = Ne[i], E = [Me.drawer, f].filter(Boolean).join(" "), D = Fe(o[Math.min(v, o.length - 1)] ?? "auto"), O = o.map(Fe), k = o.length > 1 && O.every((e) => e !== "auto"), A = k ? O[O.length - 1] : void 0, j = {
		...p,
		"--drawer-size": D,
		"--drawer-full": A,
		"--drawer-rest": A === void 0 || A === D ? void 0 : `calc(${A} - ${D})`,
		"--drawer-max": (A ?? D) === "100%" ? "100%" : void 0
	};
	return /* @__PURE__ */ n(De, {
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
			className: Me.handle,
			"aria-label": d.handle,
			title: d.hint,
			onPointerDown: P,
			onPointerMove: I,
			onPointerUp: L,
			onPointerCancel: L,
			onKeyDown: R,
			onClick: z,
			children: /* @__PURE__ */ t("span", {
				className: Me.bar,
				"aria-hidden": "true"
			})
		}), /* @__PURE__ */ t("div", {
			ref: x,
			className: Me.body,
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
		N(e) && (e.currentTarget.classList.contains(Me.handle) || F(x.current)) && (S.current = {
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
		let n = Ae((V(e) - t.from) * T, v < o.length - 1);
		t.distance = n, Math.abs(n) > 4 && (C.current = !0), b.current?.style.setProperty("--drawer-drag", `${n * T}px`);
	}
	function L(e) {
		let t = S.current;
		if (t === null) return;
		S.current = null, b.current?.removeAttribute("data-dragging"), b.current?.style.removeProperty("--drawer-drag");
		let n = b.current?.getBoundingClientRect(), r = n === void 0 ? 1 : w === "block" ? Math.min(n.bottom, window.innerHeight) - Math.max(n.top, 0) : Math.min(n.right, window.innerWidth) - Math.max(n.left, 0), i = Math.max(e.timeStamp - t.time, 1), a = je({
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
function Fe(e) {
	return e === "full" ? "100%" : e;
}
//#endregion
//#region src/components/Popover/Popover.fallback.ts
var Ie = 8, Le = /* @__PURE__ */ new Set();
function Re(e) {
	return e.style.getPropertyValue("--popover-area") || e.style.getPropertyValue("--tooltip-area");
}
function ze(e) {
	let t = e.style.getPropertyValue("--popover-anchor");
	return (t ? document.querySelector(`[data-anchor-name="${t}"]`) : null) ?? document.querySelector(`[popovertarget="${e.id}"], [commandfor="${e.id}"], [aria-describedby~="${e.id}"], [aria-labelledby~="${e.id}"]`);
}
function Be(e, t, n) {
	return Math.max(Ie, Math.min(e, n - t - Ie));
}
function Ve(e) {
	let t = ze(e)?.getBoundingClientRect();
	if (t === void 0) return;
	e.style.setProperty("--anchor-width", `${t.width}px`);
	let { offsetWidth: n, offsetHeight: r } = e, [i] = Re(e).split(" "), a = i.startsWith("inline") && t.right + n + Ie > innerWidth && t.left - n - Ie < 0 ? "block-end" : i, o, s, c = 0, l = 0;
	if (a.startsWith("block")) {
		let e = t.bottom + r + Ie <= innerHeight, i = t.top - r - Ie >= 0, c = a === "block-end" ? e || !i : !i && e;
		o = Be(t.left, n, innerWidth), e || i ? (l = c ? 1 : -1, s = c ? t.bottom : t.top - r) : s = Be(t.bottom, r, innerHeight);
	} else {
		let e = t.right + n + Ie <= innerWidth, i = t.left - n - Ie >= 0, l = a === "inline-end" ? e || !i : !i && e;
		c = l ? 1 : -1, o = l ? t.right : t.left - n, s = Be(t.top, r, innerHeight);
	}
	e.style.setProperty("--anchor-x", `${o}px`), e.style.setProperty("--anchor-y", `${s}px`), e.style.setProperty("--anchor-sign-x", String(c)), e.style.setProperty("--anchor-sign-y", String(l));
}
var He = !1;
function Ue() {
	if (He || (He = !0, typeof document > "u" || typeof CSS > "u" || !CSS.supports || CSS.supports("position-area", "block-end"))) return;
	document.addEventListener("toggle", (e) => {
		let t = e.target;
		t.matches("[popover]") && Re(t) && (e.newState === "open" ? (Le.add(t), Ve(t)) : Le.delete(t));
	}, !0);
	let e = () => Le.forEach(Ve);
	addEventListener("scroll", e, {
		capture: !0,
		passive: !0
	}), addEventListener("resize", e);
}
//#endregion
//#region src/hooks/useMountGate.ts
function We(e, t, n) {
	let [r, i] = h(!1), a = we(e === "open" ? t : void 0, n);
	return e === "lazy" && t && !r && i(!0), e === "eager" ? !0 : e === "lazy" ? r : a;
}
var Ge = { popover: "_popover_142a1_15" }, Ke = {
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
function qe({ id: e, popover: n = "auto", label: r, role: i, placement: a = "block-end", anchor: o, mount: s = "eager", className: u = "", style: d, children: f, ref: p, ...g }) {
	let _ = m(null), v = c((e) => {
		_.current = e, typeof p == "function" ? p(e) : p && (p.current = e);
	}, [p]), [y, b] = h(!1), x = We(s, y, _), S = {
		...d,
		"--popover-area": Ke[a].area,
		"--popover-origin": Ke[a].origin,
		"--popover-margin-block": Ke[a].block,
		"--popover-margin-inline": Ke[a].inline,
		...o ? { "--popover-anchor": o } : null
	}, C = i ?? (r === void 0 ? void 0 : "group"), w = [Ge.popover, u].filter(Boolean).join(" ");
	return l(Ue, []), l(() => {
		if (s === "eager") return;
		let e = _.current;
		if (e === null) return;
		let t = () => b(e.matches(":popover-open"));
		return t(), e.addEventListener("toggle", t), () => e.removeEventListener("toggle", t);
	}, [s]), /* @__PURE__ */ t("div", {
		...g,
		ref: v,
		id: e,
		popover: n,
		role: C,
		"aria-label": r,
		className: w,
		style: S,
		children: x && f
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
	scroll: "_scroll_1i9vu_13",
	"scroll-fade-start": "_scroll-fade-start_1i9vu_1",
	"scroll-fade-end": "_scroll-fade-end_1i9vu_1",
	arrow: "_arrow_1i9vu_411"
}, rt = /* @__PURE__ */ new Set(["div", "span"]);
function it({ as: r, axis: i = "inline", direction: a, mode: o = "smooth", label: s, trap: l = !1, fade: d = !1, arrows: p = !1, startLabel: g, endLabel: _, bleed: v = !1, overflow: y = !1, bar: b = !0, className: x = "", children: S, ref: C, ...w }) {
	let [T, E] = h(!1), D = m(null), O = te(c((e) => {
		D.current = e, typeof C == "function" ? C(e) : C && (C.current = e);
	}, [C])), { edges: k, needArrows: A } = et(D, i, d, p), j = `--scroll-${u().replace(/[^a-z0-9]/gi, "")}`;
	f(() => {
		let e = D.current;
		e !== null && (A ? (e.style.setProperty("anchor-name", j), e.style.setProperty("--scroll-anchor", j)) : (e.style.removeProperty("anchor-name"), e.style.removeProperty("--scroll-anchor")));
	}, [A, j]);
	let M = r ?? "div", N = typeof M == "string" ? M : "", P = w, F = [nt.scroll, x].filter(Boolean).join(" ");
	return f(() => {
		let e = D.current;
		if (e === null) return;
		let t = [...e.querySelectorAll(Je)].some((e) => !e.hasAttribute("data-scroll-arrow"));
		E(!t);
	}, [S]), f(() => {
		let e = D.current;
		if (e === null) return;
		if (v === !1 || y !== !1) {
			e.style.removeProperty("--scroll-bleed");
			return;
		}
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
		y,
		S
	]), f(() => {
		let e = D.current;
		e !== null && (typeof y == "string" ? e.style.setProperty("--scroll-overflow", y) : e.style.removeProperty("--scroll-overflow"));
	}, [y]), f(() => {
		let e = D.current;
		e !== null && p && (e.style.setProperty("--scroll-arrow-start-label", JSON.stringify(g)), e.style.setProperty("--scroll-arrow-end-label", JSON.stringify(_)));
	}, [
		p,
		g,
		_
	]), /* @__PURE__ */ n(M, {
		...w,
		ref: O,
		"data-axis": i,
		"data-direction": a,
		"data-mode": o,
		"data-trap": l || void 0,
		"data-fade": d || void 0,
		"data-arrows": p || void 0,
		"data-bleed": v === !1 || y !== !1 ? void 0 : "",
		"data-overflow": y === !1 ? void 0 : "",
		"data-bar": b ? void 0 : "none",
		tabIndex: T ? P.tabIndex ?? 0 : P.tabIndex,
		role: T && rt.has(N) ? P.role ?? "group" : P.role,
		"aria-label": s === void 0 ? P["aria-label"] : s,
		className: F,
		children: [y === !1 ? S : /* @__PURE__ */ t("div", { children: S }), A && /* @__PURE__ */ n(e, { children: [/* @__PURE__ */ t("button", {
			type: "button",
			className: nt.arrow,
			"data-axis": i,
			"data-scroll-arrow": "",
			"data-side": "start",
			disabled: k.start,
			"aria-label": k.startLabel,
			onClick: () => {
				D.current && tt(D.current, i, -1);
			}
		}), /* @__PURE__ */ t("button", {
			type: "button",
			className: nt.arrow,
			"data-axis": i,
			"data-scroll-arrow": "",
			"data-side": "end",
			disabled: k.end,
			"aria-label": k.endLabel,
			onClick: () => {
				D.current && tt(D.current, i, 1);
			}
		})] })]
	});
}
var at = {
	menu: "_menu_ner21_14",
	list: "_list_ner21_61",
	item: "_item_ner21_116",
	danger: "_danger_ner21_163",
	icon: "_icon_ner21_38",
	label: "_label_ner21_188",
	separator: "_separator_ner21_193"
}, ot = "[role=\"menuitem\"]";
function st({ trigger: a, items: o, triggerProps: s, children: c, placement: l = "block-end", id: d, mount: p = "eager", className: g = "", onKeyDown: _, onToggle: v, "aria-label": y, "aria-labelledby": b, ...x }) {
	let S = u(), C = m(null), w = m(null), T = m(!0), E = m(!1), [D, O] = h(!1), k = We(p, D, C), A = d ?? S, j = `${A}-list`, M = (c ? c.props.id : s?.id) ?? `${A}-trigger`, N = y !== void 0 || b !== void 0, F = {
		id: M,
		popoverTarget: A,
		"aria-haspopup": "menu",
		onClick: z
	}, I = [at.menu, g].filter(Boolean).join(" ");
	return f(() => {
		D && E.current && V() && (E.current = !1);
	}, [D, k]), /* @__PURE__ */ n(e, { children: [c ? i(c, F) : /* @__PURE__ */ t(P, {
		...s,
		...F,
		children: a
	}), /* @__PURE__ */ t(qe, {
		...x,
		id: A,
		ref: C,
		role: "presentation",
		placement: l,
		className: I,
		onToggle: B,
		children: /* @__PURE__ */ t(it, {
			axis: "block",
			fade: !0,
			trap: !0,
			id: j,
			ref: w,
			role: "menu",
			tabIndex: -1,
			"aria-label": y,
			"aria-labelledby": N ? b : M,
			className: at.list,
			onKeyDown: ee,
			children: k && o.map(L)
		})
	})] });
	function L(i, a) {
		let o = {
			role: "menuitem",
			tabIndex: -1,
			"aria-disabled": i.disabled || void 0,
			className: [
				at.item,
				i.danger && at.danger,
				i.className
			].filter(Boolean).join(" "),
			style: i.style,
			onClick: (e) => R(i, e)
		}, s = /* @__PURE__ */ t("div", {
			role: "separator",
			className: at.separator
		}), c = /* @__PURE__ */ n(e, { children: [
			i.startIcon && /* @__PURE__ */ t("span", {
				className: at.icon,
				"aria-hidden": "true",
				children: i.startIcon
			}),
			/* @__PURE__ */ t("span", {
				className: at.label,
				children: i.label
			}),
			i.endIcon && /* @__PURE__ */ t("span", {
				className: at.icon,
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
	function R(e, t) {
		e.disabled ? t.preventDefault() : (e.onSelect?.(t), !t.defaultPrevented && C.current?.hidePopover());
	}
	function z(e) {
		(c ? c.props : s)?.onClick?.(e), T.current = e.detail === 0;
	}
	function B(e) {
		v?.(e), p !== "eager" && O(e.newState === "open"), e.newState === "open" && (V() || (E.current = !0));
	}
	function V() {
		if (!T.current) return w.current?.focus(), !0;
		let e = H()[0];
		return e !== void 0 && (e.focus(), !0);
	}
	function ee(e) {
		if (_?.(e), e.defaultPrevented) return;
		let t = H(), n = t.indexOf(document.activeElement), r = t.length - 1, i = {
			ArrowDown: n >= r ? 0 : n + 1,
			ArrowUp: n <= 0 ? r : n - 1,
			Home: 0,
			End: r
		}[e.key];
		i === void 0 ? e.key === "Tab" && C.current?.hidePopover() : (e.preventDefault(), t[i]?.focus());
	}
	function H() {
		return Array.from(w.current?.querySelectorAll(ot) ?? []);
	}
}
var ct = {
	fieldset: "_fieldset_11xzc_9",
	block: "_block_11xzc_30",
	inline: "_inline_11xzc_35",
	legend: "_legend_11xzc_50",
	hiddenLegend: "_hiddenLegend_11xzc_62"
}, lt = {
	block: ct.block,
	inline: ct.inline
};
function ut({ legend: e, showLegend: r = !1, orientation: i = "block", className: a = "", children: o, ...s }) {
	let c = [
		ct.fieldset,
		lt[i],
		a
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ n("fieldset", {
		...s,
		className: c,
		children: [/* @__PURE__ */ t("legend", {
			className: r ? ct.legend : ct.hiddenLegend,
			children: e
		}), o]
	});
}
//#endregion
//#region src/components/Flow/Flow.context.ts
var dt = a(void 0);
function ft() {
	let e = s(dt);
	if (e === void 0) throw Error("useFlow: вызывается только внутри <Flow>.");
	return e;
}
//#endregion
//#region src/components/Flow/Flow.draft.ts
function pt(e) {
	if (e !== void 0) try {
		let t = localStorage.getItem(e);
		if (t === null) return;
		let n = JSON.parse(t);
		return typeof n?.step != "string" || !Array.isArray(n.reached) ? void 0 : n;
	} catch {
		return;
	}
}
function mt(e, t) {
	if (e !== void 0) try {
		localStorage.setItem(e, JSON.stringify(t));
	} catch {}
}
function ht(e) {
	if (e !== void 0) try {
		localStorage.removeItem(e);
	} catch {}
}
//#endregion
//#region src/components/Flow/Flow.url.ts
function gt(e) {
	if (typeof window < "u") return new URLSearchParams(window.location.search).get(e) ?? void 0;
}
function _t(e, t, n = !1) {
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
function vt(e, t) {
	if (typeof window > "u") return () => {};
	let n = () => t(gt(e));
	return window.addEventListener("popstate", n), () => window.removeEventListener("popstate", n);
}
//#endregion
//#region src/components/Flow/Flow.tsx
var yt = 300;
function bt({ steps: n, initial: r, draft: i, param: a = "step", onFinish: s, onStepChange: u, layout: d, fallback: f = null }) {
	let [g] = h(() => xt(n, r, i, a)), [_, v] = h(g.data), [y, b] = h(g.name), [x, S] = h(g.reached), [C, w] = h(!1), [T, E] = h(void 0), [D, O] = h(void 0), k = m(_), A = m(void 0), j = c((e) => {
		k.current = typeof e == "function" ? e(k.current) : e, v(k.current);
	}, []), M = m(!1), N = p(() => n.filter((e) => e.result !== !0 && (e.when === void 0 || e.when(_))), [n, _]), P = p(() => n.find((e) => e.result === !0), [n]), F = c(function(e, t) {
		e !== void 0 && (b(e.name), S((t) => t.includes(e.name) ? t : [...t, e.name]), _t(a, e.name, t), u?.(e.name, k.current));
	}, [a, u]), I = N[0], L = Math.max(N.findIndex((e) => e.name === y), 0), R = (y === P?.name ? P : void 0) ?? N[L] ?? I, z = {
		finish: H,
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
		goToStep: U,
		pending: C,
		error: T,
		isFirst: L === 0,
		isLast: L === N.length - 1,
		status: D,
		finish: H,
		clearDraft: () => ht(i)
	};
	return l(() => {
		k.current = _;
	}, [_]), l(() => {
		R !== void 0 && gt(a) !== R.name && _t(a, R.name, !0);
	}, [a, R]), l(() => vt(a, (e) => {
		let t = N.find((t) => t.name === e && x.includes(t.name));
		t === void 0 ? _t(a, R.name, !0) : (b(t.name), u?.(t.name, k.current));
	}), [
		a,
		N,
		x,
		R,
		u
	]), l(() => {
		if (i !== void 0 && y !== void 0 && D === void 0) return clearTimeout(A.current), A.current = setTimeout(() => mt(i, {
			data: _,
			step: y,
			reached: x
		}), yt), () => clearTimeout(A.current);
	}, [
		i,
		_,
		y,
		x,
		D
	]), R === void 0 ? /* @__PURE__ */ t(e, { children: f }) : /* @__PURE__ */ t(dt.Provider, {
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
		if (t) return P === void 0 ? ht(i) : H(!0), !0;
		let r = n.filter((e) => e.when === void 0 || e.when(k.current)), a = r.findIndex((t) => t.name === e.name);
		return F(r[a + 1] ?? r.at(-1), !1), !0;
	}
	function ee() {
		L !== 0 && (E(void 0), typeof window < "u" && window.history.state?.flowStep === R.name ? window.history.back() : F(N[L - 1], !1));
	}
	function H(e, t) {
		M.current = !0, O({
			ok: e,
			reason: t
		}), E(void 0), ht(i), P !== void 0 && (b(P.name), _t(a, P.name, !0), u?.(P.name, k.current));
	}
	function U(e) {
		let t = N.find((t) => t.name === e);
		t !== void 0 && x.includes(e) && (E(void 0), F(t, !1));
	}
}
function xt(e, t, n, r) {
	let i = pt(n), a = i?.data ?? t, o = e.filter((e) => e.when === void 0 || e.when(a)), s = gt(r) ?? i?.step, c = (o.find((e) => e.name === s && (i?.reached.includes(e.name) ?? !1)) ?? o[0])?.name, l = i?.reached ?? [];
	return {
		data: a,
		name: c,
		reached: c !== void 0 && !l.includes(c) ? [...l, c] : l
	};
}
//#endregion
//#region src/components/Form/Form.context.ts
var St = a(void 0);
//#endregion
//#region src/components/Form/Form.values.ts
function Ct(e) {
	let t = new FormData(e), n = {};
	for (let [e, r] of t.entries()) {
		let t = n[e];
		n[e] = t === void 0 ? r : Array.isArray(t) ? [...t, r] : [t, r];
	}
	return n;
}
function wt(e, t) {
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
function Tt({ validate: e, onSubmit: n, onInvalid: r, onError: i, errors: a, focusInvalid: o = !0, resetOnSubmit: s = !1, native: c = !1, variant: u = "PLAIN", children: d, noValidate: f, onInput: p, ...g }) {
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
		T.current = void 0, e !== void 0 && w.current !== void 0 && wt(w.current, e)?.focus();
	}, [_]), /* @__PURE__ */ t(St.Provider, {
		value: E,
		children: /* @__PURE__ */ t(be, {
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
		let u = Ct(a);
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
function Et(e, t) {
	let n = e.currentTarget.querySelector(`.${t}`);
	n !== null && e.target !== n && document.activeElement === n && e.preventDefault();
}
function Dt(e) {
	return [...e].filter((e) => e === "#").length;
}
function Ot(e, t) {
	if (!t) return e;
	let n = new RegExp(t.source, t.flags.replace(/[gy]/g, ""));
	return [...e].filter((e) => n.test(e)).join("");
}
function kt(e, t, n) {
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
function At(e, t) {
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
function jt(e, t, n) {
	let r = Ot(kt(e, t, n), n);
	return At(t ? r.slice(0, Dt(t)) : r, t);
}
var J = {
	group: "_group_ox2ce_26",
	field: "_field_ox2ce_32",
	control: "_control_ox2ce_11",
	label: "_label_ox2ce_147",
	row: "_row_ox2ce_233",
	message: "_message_ox2ce_292",
	srOnly: "_srOnly_ox2ce_304"
}, Mt = {
	field: "_field_qsils_9",
	control: "_control_qsils_16",
	affix: "_affix_qsils_26"
};
//#endregion
//#region src/components/Input/Input.tsx
function Nt(e) {
	return typeof e == "string" || typeof e == "number" ? String(e) : "";
}
var Pt = /* @__PURE__ */ new Set([
	"text",
	"search",
	"tel",
	"url",
	"password"
]), Ft = [J.field, Mt.field].join(" "), It = [J.control, Mt.control].join(" ");
function Lt({ label: e, name: r, value: i, defaultValue: a, onChange: o, mask: s, format: l, prefix: d, suffix: f, affixInValue: p = !1, error: g, className: _ = "", style: v, id: y, onBlur: b, onInvalid: x, ref: S, ...C }) {
	let [w, T] = h(() => String(a ?? "")), E = m(null), D = c((e) => {
		E.current = e, typeof S == "function" ? S(e) : S && (S.current = e);
	}, [S]), O = u(), k = he(g), A = y ?? O, j = `${A}-prefix`, M = `${A}-suffix`, N = `${A}-error`, P = p ? Nt(d) : "", F = p ? Nt(f) : "", I = jt(B(i === void 0 ? w : String(i)), s, l).view, L = p && (d !== void 0 || f !== void 0), R = [
		d !== void 0 && j,
		f !== void 0 && M,
		C["aria-describedby"],
		k.invalid && N
	].filter(Boolean).join(" ") || void 0, z = [J.group, _].filter(Boolean).join(" ");
	return /* @__PURE__ */ n("span", {
		className: z,
		style: v,
		children: [/* @__PURE__ */ n("label", {
			"data-filled": I !== "" || d !== void 0 || void 0,
			"data-invalid": k.invalid || void 0,
			className: Ft,
			onMouseDown: (e) => Et(e, J.control),
			children: [
				/* @__PURE__ */ t("span", {
					className: J.label,
					children: e
				}),
				/* @__PURE__ */ n("span", {
					className: J.row,
					children: [
						d !== void 0 && /* @__PURE__ */ t("span", {
							id: j,
							className: Mt.affix,
							"aria-hidden": "true",
							children: d
						}),
						/* @__PURE__ */ t("input", {
							...C,
							ref: D,
							id: A,
							name: L ? void 0 : r,
							value: I,
							"aria-describedby": R,
							"aria-invalid": k.invalid || void 0,
							className: It,
							onBlur: ee,
							onChange: U,
							onInvalid: H
						}),
						f !== void 0 && /* @__PURE__ */ t("span", {
							id: M,
							className: Mt.affix,
							"aria-hidden": "true",
							children: f
						})
					]
				}),
				L && r !== void 0 && /* @__PURE__ */ t("input", {
					type: "hidden",
					name: r,
					value: V(I)
				})
			]
		}), /* @__PURE__ */ t("span", {
			id: N,
			className: J.message,
			"aria-live": "polite",
			children: k.message
		})]
	});
	function B(e) {
		let t = e;
		return P !== "" && t.startsWith(P) && (t = t.slice(P.length)), F !== "" && t.endsWith(F) && (t = t.slice(0, t.length - F.length)), t;
	}
	function V(e) {
		return e === "" ? "" : `${P}${e}${F}`;
	}
	function ee(e) {
		k.settle(e), b?.(e);
	}
	function H(e) {
		k.report(e), x?.(e);
	}
	function U(e) {
		let t = e.currentTarget, n = t.value, r = Ot(kt(n.slice(0, t.selectionStart ?? n.length), s, l), l).length, a = Ot(kt(n, s, l), l), c = jt(s ? a.slice(0, Dt(s)) : a, s, l);
		if (i === void 0 && T(c.view), o?.(p ? V(c.view) : c.view, s ? kt(c.view, s, l) : c.view), c.view !== n && (t.value = c.view), k.clear(t), c.view === n || !Pt.has(t.type)) return;
		let u = r === 0 ? 0 : (c.at[r - 1] ?? c.view.length - 1) + 1;
		t.setSelectionRange(u, u);
	}
}
var Y = {
	viewer: "_viewer_1ecka_10",
	toolbar: "_toolbar_1ecka_25",
	action: "_action_1ecka_31",
	tree: "_tree_1ecka_59",
	row: "_row_1ecka_82",
	children: "_children_1ecka_96",
	node: "_node_1ecka_107",
	peek: "_peek_1ecka_175",
	count: "_count_1ecka_179",
	name: "_name_1ecka_193",
	colon: "_colon_1ecka_197",
	comma: "_comma_1ecka_198",
	brace: "_brace_1ecka_199",
	value: "_value_1ecka_203"
};
//#endregion
//#region src/components/JsonViewer/JsonViewer.tsx
function Rt({ value: e, defaultDepth: r = 1, toolbar: i = !0, lazy: a = !0, labels: o, count: s, className: c = "", ...d }) {
	let [f, p] = h(r), [g, _] = h(0), [v, y] = h(!1), b = m(void 0), x = u(), S = [Y.viewer, c].filter(Boolean).join(" ");
	return l(() => () => clearTimeout(b.current), []), /* @__PURE__ */ n("div", {
		...d,
		className: S,
		children: [i && /* @__PURE__ */ n("div", {
			className: Y.toolbar,
			children: [
				/* @__PURE__ */ t("button", {
					type: "button",
					className: Y.action,
					onClick: () => C(Infinity),
					children: o.expand
				}),
				/* @__PURE__ */ t("button", {
					type: "button",
					className: Y.action,
					onClick: () => C(0),
					children: o.collapse
				}),
				/* @__PURE__ */ t("button", {
					type: "button",
					className: Y.action,
					onClick: w,
					children: v ? o.copied : o.copy
				})
			]
		}), /* @__PURE__ */ t("pre", {
			className: Y.tree,
			id: x,
			children: /* @__PURE__ */ t(zt, {
				value: e,
				depth: 0,
				open: 0 < f,
				openTo: f,
				last: !0,
				lazy: a,
				count: s
			}, g)
		})]
	});
	function C(e) {
		p(e), _((e) => e + 1);
	}
	async function w() {
		try {
			await navigator.clipboard.writeText(JSON.stringify(e, null, 4)), y(!0), clearTimeout(b.current), b.current = setTimeout(() => y(!1), 1500);
		} catch {}
	}
}
function zt({ name: e, value: r, depth: i, open: a, openTo: o, last: s, lazy: c, count: l }) {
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
				children: p.map(([e, n], r) => /* @__PURE__ */ t(zt, {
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
	pagination: "_pagination_xga3h_9",
	status: "_status_xga3h_48",
	list: "_list_xga3h_60",
	item: "_item_xga3h_70",
	page: "_page_xga3h_81",
	arrow: "_arrow_xga3h_99",
	icon: "_icon_xga3h_105",
	previous: "_previous_xga3h_123",
	first: "_first_xga3h_124",
	next: "_next_xga3h_128",
	last: "_last_xga3h_129",
	gap: "_gap_xga3h_147"
};
//#endregion
//#region src/components/Pagination/Pagination.tsx
function Bt({ page: e, total: r, href: i, onChange: a, siblings: o = 2, boundaries: s = 1, arrows: c = !0, edges: l = !0, status: d = !0, label: f, labels: p, firstIcon: m, previousIcon: h, nextIcon: g, lastIcon: _, className: v = "", ...y }) {
	let b = u(), x = Math.min(Math.max(Math.round(e), 1), Math.max(r, 1)), S = Vt(x, r, o, s), C = typeof d == "function" ? d(x, r) : p.status(x, r), w = [X.pagination, v].filter(Boolean).join(" ");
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
function Vt(e, t, n, r) {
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
var Ht = {
	progress: "_progress_ftb8y_22",
	bar: "_bar_ftb8y_57",
	line: "_line_ftb8y_128",
	circle: "_circle_ftb8y_197",
	label: "_label_ftb8y_210",
	value: "_value_ftb8y_211",
	"progress-slide": "_progress-slide_ftb8y_1",
	"progress-spin": "_progress-spin_ftb8y_1"
}, Ut = {
	LINE: Ht.line,
	CIRCLE: Ht.circle
};
function Wt({ variant: e = "LINE", value: r, max: i = 1, label: a, showLabel: o = !1, format: s, id: c, className: d = "", style: f, ...p }) {
	let m = u(), h = r !== void 0, g = `${c ?? m}-label`, _ = a !== void 0 || p["aria-labelledby"] !== void 0 || p["aria-label"] !== void 0, v = h && i > 0 ? Math.min(Math.max(r / i, 0), 1) : 0, y = [
		Ht.progress,
		Ut[e],
		d
	].filter(Boolean).join(" ");
	return l(() => {}, [_]), /* @__PURE__ */ n("div", {
		className: y,
		style: f,
		children: [
			a !== void 0 && /* @__PURE__ */ t("span", {
				id: g,
				className: Ht.label,
				"data-hidden": o ? void 0 : "",
				children: a
			}),
			s !== void 0 && h && /* @__PURE__ */ t("span", {
				className: Ht.value,
				"aria-hidden": "true",
				children: s(r, i)
			}),
			/* @__PURE__ */ t("progress", {
				...p,
				id: c,
				value: r,
				max: i,
				"aria-labelledby": a === void 0 ? p["aria-labelledby"] : g,
				className: Ht.bar,
				style: h ? { "--progress-to": v } : void 0
			})
		]
	});
}
//#endregion
//#region src/components/Radio/Radio.tsx
var Gt = {
	DEFAULT: "",
	CHIP: q.chip
};
function Kt({ variant: e = "DEFAULT", error: r, children: i, className: a = "", style: o, onBlur: s, onChange: c, onInvalid: l, ...d }) {
	let f = u(), p = he(r), m = `${f}-error`, h = [
		q.control,
		q.radio,
		Gt[e],
		a
	].filter(Boolean).join(" "), g = [d["aria-describedby"], p.invalid && m].filter(Boolean).join(" ") || void 0;
	return /* @__PURE__ */ n("span", {
		className: q.group,
		"data-invalid": p.invalid || void 0,
		children: [/* @__PURE__ */ n("label", {
			className: h,
			style: o,
			children: [/* @__PURE__ */ t("input", {
				...d,
				type: "radio",
				"aria-describedby": g,
				"aria-invalid": p.invalid || void 0,
				className: q.input,
				onBlur: _,
				onChange: y,
				onInvalid: v
			}), /* @__PURE__ */ t("span", {
				className: q.label,
				children: i
			})]
		}), /* @__PURE__ */ t("span", {
			id: m,
			className: q.message,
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
	label: "_label_ovv4q_21",
	range: "_range_ovv4q_27",
	track: "_track_ovv4q_97",
	fill: "_fill_ovv4q_98",
	tick: "_tick_ovv4q_149",
	thumb: "_thumb_ovv4q_175",
	input: "_input_ovv4q_227",
	marks: "_marks_ovv4q_331",
	mark: "_mark_ovv4q_331"
}, qt = {
	ArrowRight: 1,
	ArrowUp: 1,
	PageUp: 1,
	ArrowLeft: -1,
	ArrowDown: -1,
	PageDown: -1
};
function Jt({ label: e, min: r = 0, max: i = 100, step: a = 1, marks: o, snap: s = !1, name: c, disabled: l = !1, error: d, format: f, thumbLabels: p, minDifference: g = 0, value: _, defaultValue: v, onChange: y, className: b = "", style: x, ...S }) {
	let [C, w] = h(() => Yt(v ?? (Array.isArray(_ ?? v) ? [r, i] : r))), T = m(null), E = u(), D = `${E}-label`, O = `${E}-error`, k = _ === void 0 ? C : Yt(_), A = k.length === 2, j = s ? $t(r, i, o) : void 0, M = Zt(o, r, i), N = M.length === 0 ? [] : Qt(M, r, i), P = [J.group, b].filter(Boolean).join(" ");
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
				style: nn(k, A, r, i),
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
						style: { "--range-at": Xt(e.value, r, i) }
					}, e.value)),
					k.map((e, n) => /* @__PURE__ */ t("span", {
						"aria-hidden": "true",
						"data-thumb": n,
						className: Z.thumb,
						style: { "--range-at": Xt(e, r, i) }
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
						"aria-valuetext": tn(e, M, f),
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
					style: { "--range-at": Xt(e.value, r, i) },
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
		R(e, j === void 0 ? n : en(j, n));
	}
	function I(e, t) {
		if (j === void 0 || t.altKey || t.ctrlKey || t.metaKey) return;
		let n = qt[t.key], r = t.key === "Home" ? 0 : t.key === "End" ? j.length - 1 : void 0;
		if (n === void 0 && r === void 0) return;
		t.preventDefault();
		let i = j.indexOf(en(j, k[e])), a = r ?? Math.min(Math.max(i + n, 0), j.length - 1);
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
				o[e] = en(t, o[e]);
			}
			o[e] !== k[e] && (rn(T.current, o, A, r, i), _ === void 0 && w(o), A ? y?.([o[0], o[1]]) : y?.(o[0]));
		}
	}
}
function Yt(e) {
	return Array.isArray(e) ? [...e] : [e];
}
function Xt(e, t, n) {
	return n === t ? 0 : Math.min(Math.max((e - t) / (n - t), 0), 1);
}
function Zt(e, t, n) {
	if (e === void 0) return [];
	let r = /* @__PURE__ */ new Set(), i = [];
	for (let a of e) {
		let e = typeof a == "number" ? { value: a } : a;
		e.value < t || e.value > n || r.has(e.value) || (r.add(e.value), i.push(e));
	}
	return i.sort((e, t) => e.value - t.value);
}
function Qt(e, t, n) {
	let r = (t) => e.some((e) => e.value === t), i = [...e];
	return r(t) || i.unshift({ value: t }), r(n) || i.push({ value: n }), i;
}
function $t(e, t, n) {
	let r = Zt(n, e, t).map((e) => e.value);
	return [.../* @__PURE__ */ new Set([
		e,
		...r,
		t
	])].sort((e, t) => e - t);
}
function en(e, t) {
	let n = e[0];
	for (let r of e) Math.abs(r - t) < Math.abs(n - t) && (n = r);
	return n;
}
function tn(e, t, n) {
	let r = t.find((t) => t.value === e);
	return typeof r?.label == "string" ? r.label : n?.(e);
}
function nn(e, t, n, r) {
	return {
		"--range-from": t ? Xt(e[0], n, r) : 0,
		"--range-to": Xt(e[+!!t], n, r)
	};
}
function rn(e, t, n, r, i) {
	e !== null && (e.style.setProperty("--range-from", String(n ? Xt(t[0], r, i) : 0)), e.style.setProperty("--range-to", String(Xt(t[+!!n], r, i))));
}
var Q = {
	field: "_field_u5y1p_27",
	control: "_control_u5y1p_58",
	row: "_row_u5y1p_98",
	value: "_value_u5y1p_102",
	arrow: "_arrow_u5y1p_120",
	popup: "_popup_u5y1p_158",
	list: "_list_u5y1p_197",
	option: "_option_u5y1p_233",
	chip: "_chip_u5y1p_295",
	chipRemove: "_chipRemove_u5y1p_326",
	validity: "_validity_u5y1p_350",
	label: "_label_u5y1p_389"
}, an = [J.field, Q.field].join(" "), on = [J.row, Q.row].join(" "), sn = [J.control, Q.control].join(" "), cn = "[role=\"option\"]:not([aria-disabled=\"true\"])", ln = 1e3;
function un({ items: e, label: r, variant: i = "single", itemLabel: a, itemValue: o, itemText: s, itemRender: c, itemDisabled: l, chipRender: d, arrowIcon: p, removeLabel: g, countLabel: _, name: v, disabled: y = !1, required: b = !1, error: x, value: S, defaultValue: C, onChange: w, mount: T = "eager", className: E = "", style: D, ...O }) {
	let [k, A] = h(() => pn(C)), [j, M] = h(!1), N = m(null), P = m(null), F = m(null), I = m(null), L = m({
		text: "",
		timer: 0
	}), R = m(!1), z = u(), B = he(x), V = We(T, j, N), ee = `${z}-popup`, H = `${z}-list`, U = `${z}-label`, te = `${z}-value`, ne = `${z}-error`, re = `--select-${z.replace(/[^\w-]/g, "-")}`, W = i === "multi", G = S === void 0 ? k : pn(S), ie = e.filter((e, t) => G.includes(K(e, t))), ae = [J.group, E].filter(Boolean).join(" ");
	return f(() => {
		j && R.current && fe() && (R.current = !1);
	}, [j, V]), /* @__PURE__ */ n("div", {
		className: ae,
		style: D,
		children: [/* @__PURE__ */ n("div", {
			...O,
			"data-variant": i,
			"data-filled": G.length > 0 || void 0,
			"data-invalid": B.invalid || void 0,
			className: an,
			style: { anchorName: re },
			children: [
				/* @__PURE__ */ t("span", {
					id: U,
					className: J.label,
					children: r
				}),
				/* @__PURE__ */ n("div", {
					className: on,
					children: [W && ie.map((e, r) => /* @__PURE__ */ n("button", {
						type: "button",
						className: Q.chip,
						disabled: y,
						"aria-label": g?.(ce(e, r)),
						onClick: () => ue(K(e, r)),
						children: [/* @__PURE__ */ t("span", {
							"aria-hidden": "true",
							children: d ? d(e) : se(e)
						}), /* @__PURE__ */ t("span", {
							className: Q.chipRemove,
							"aria-hidden": "true",
							children: "×"
						})]
					}, K(e, r))), /* @__PURE__ */ t("button", {
						type: "button",
						id: z,
						ref: F,
						role: "combobox",
						"aria-haspopup": "listbox",
						"aria-expanded": j,
						"aria-controls": H,
						disabled: y,
						"aria-labelledby": `${U} ${te}`,
						"aria-describedby": B.invalid ? ne : void 0,
						"aria-invalid": B.invalid || void 0,
						"aria-required": b || void 0,
						popoverTarget: y ? void 0 : ee,
						className: sn,
						children: /* @__PURE__ */ t("span", {
							id: te,
							className: Q.value,
							children: W ? /* @__PURE__ */ t("span", {
								className: J.srOnly,
								children: _?.(G.length)
							}) : ie[0] !== void 0 && (c ? c(ie[0]) : se(ie[0]))
						})
					})]
				}),
				p !== void 0 && /* @__PURE__ */ t("span", {
					className: Q.arrow,
					"aria-hidden": "true",
					children: p
				}),
				/* @__PURE__ */ t(qe, {
					id: ee,
					ref: N,
					role: "presentation",
					anchor: re,
					className: Q.popup,
					onToggle: de,
					children: /* @__PURE__ */ t(it, {
						axis: "block",
						fade: !0,
						trap: !0,
						id: H,
						ref: P,
						role: "listbox",
						"aria-multiselectable": W || void 0,
						"aria-labelledby": U,
						tabIndex: -1,
						className: Q.list,
						onKeyDown: pe,
						children: V && e.map((e, n) => {
							let r = K(e, n), i = gn(e, l);
							return /* @__PURE__ */ t("div", {
								role: "option",
								tabIndex: -1,
								"aria-selected": G.includes(r),
								"aria-disabled": i || void 0,
								className: Q.option,
								onClick: () => !i && ue(r),
								children: c ? c(e) : se(e)
							}, r);
						})
					})
				}),
				v && G.map((e) => /* @__PURE__ */ t("input", {
					type: "hidden",
					name: v,
					value: e,
					disabled: y
				}, e)),
				b && /* @__PURE__ */ t("input", {
					ref: I,
					required: !0,
					disabled: y,
					id: `${z}-validity`,
					autoComplete: "off",
					tabIndex: -1,
					"aria-hidden": "true",
					value: G.join(","),
					className: Q.validity,
					onChange: dn,
					onFocus: oe,
					onInvalid: B.report
				})
			]
		}), /* @__PURE__ */ t("span", {
			id: ne,
			className: J.message,
			"aria-live": "polite",
			children: B.message
		})]
	});
	function oe(e) {
		e.preventDefault(), F.current?.focus();
	}
	function K(e, t) {
		return String(hn(e, o, t));
	}
	function se(e) {
		return mn(e, a, e);
	}
	function ce(e, t) {
		if (s !== void 0) return String(mn(e, s, ""));
		let n = se(e);
		return typeof n == "string" || typeof n == "number" ? String(n) : K(e, t);
	}
	function le() {
		return Array.from(P.current?.querySelectorAll(cn) ?? []);
	}
	function ue(t) {
		let n = W ? G.includes(t) ? G.filter((e) => e !== t) : [...G, t] : [t];
		S === void 0 && A(n), n.length > 0 && B.drop();
		let r = e.filter((e, t) => n.includes(K(e, t)));
		W ? w?.(n, r) : w?.(n[0] ?? null, r[0] ?? null), W || N.current?.hidePopover();
	}
	function de(e) {
		M(e.newState === "open"), q(), e.newState === "open" && (fe() || (R.current = !0));
	}
	function fe() {
		let e = le();
		return e.length !== 0 && ((e[e.findIndex((e) => e.getAttribute("aria-selected") === "true")] ?? e[0])?.focus(), !0);
	}
	function pe(e) {
		let t = le(), n = t.indexOf(document.activeElement), r = t.length - 1, i = {
			ArrowDown: n >= r ? 0 : n + 1,
			ArrowUp: n <= 0 ? r : n - 1,
			Home: 0,
			End: r
		}[e.key];
		i === void 0 ? e.key === " " || e.key === "Enter" ? (e.preventDefault(), document.activeElement?.click()) : e.key === "Tab" ? N.current?.hidePopover() : me(e) : (e.preventDefault(), t[i]?.focus());
	}
	function me(e) {
		if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;
		let t = L.current, n = t.text.length > 0 && t.text === e.key.toLowerCase().repeat(t.text.length);
		window.clearTimeout(t.timer), t.timer = window.setTimeout(q, ln), t.text = n ? e.key.toLowerCase() : t.text + e.key.toLowerCase();
		let r = le(), i = r.indexOf(document.activeElement), a = t.text.length > 1 && !n ? i : i + 1, o = fn(r, t.text, a);
		o !== void 0 && (e.preventDefault(), o.focus());
	}
	function q() {
		window.clearTimeout(L.current.timer), L.current.text = "";
	}
}
function dn() {}
function fn(e, t, n) {
	for (let r = 0; r < e.length; r += 1) {
		let i = e[(n + r + e.length) % e.length];
		if (i !== void 0 && i.getAttribute("aria-disabled") !== "true" && (i.textContent ?? "").trim().toLowerCase().startsWith(t)) return i;
	}
}
function pn(e) {
	return e == null || e === "" ? [] : Array.isArray(e) ? e.map(String) : [String(e)];
}
function mn(e, t, n) {
	return t === void 0 ? n : typeof t == "function" ? t(e) : e[t];
}
function hn(e, t, n) {
	let r = mn(e, t, e);
	return typeof r == "string" || typeof r == "number" ? r : n;
}
function gn(e, t) {
	return mn(e, t, !1);
}
var $ = {
	steps: "_steps_16r3r_9",
	item: "_item_16r3r_41",
	hit: "_hit_16r3r_56",
	mark: "_mark_16r3r_98",
	text: "_text_16r3r_230",
	label: "_label_16r3r_236",
	note: "_note_16r3r_242",
	sr: "_sr_16r3r_266"
};
//#endregion
//#region src/components/Steps/Steps.tsx
function _n({ items: r, current: i, done: a, orientation: o = "HORIZONTAL", ident: c = !0, doneIcon: l, errorIcon: u, clickable: d, onStepClick: f, label: p, labels: m, className: h = "", ...g }) {
	let _ = s(dt), v = r ?? _?.steps.map((e) => ({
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
var vn = {
	switch: "_switch_oe9bj_11",
	input: "_input_oe9bj_50",
	label: "_label_oe9bj_103"
};
//#endregion
//#region src/components/Switch/Switch.tsx
function yn({ error: e, children: r, className: i = "", style: a, onBlur: o, onChange: s, onInvalid: c, ...l }) {
	let d = u(), f = he(e), p = `${d}-error`, m = [vn.switch, i].filter(Boolean).join(" "), h = [l["aria-describedby"], f.invalid && p].filter(Boolean).join(" ") || void 0;
	return /* @__PURE__ */ n("span", {
		className: q.group,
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
				className: vn.input,
				onBlur: g,
				onChange: v,
				onInvalid: _
			}), /* @__PURE__ */ t("span", {
				className: vn.label,
				children: r
			})]
		}), /* @__PURE__ */ t("span", {
			id: p,
			className: q.message,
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
var bn = a(null);
function xn(e) {
	let t = s(bn);
	if (t === null) throw Error(`${e} должен лежать внутри <Tabs>`);
	return t;
}
function Sn(e) {
	return e.replace(/[^\p{L}\p{N}_-]/gu, "-");
}
var Cn = {
	tabs: "_tabs_1yrlx_12",
	content: "_content_1yrlx_112"
}, wn = "[role=\"tab\"]:not([aria-disabled=\"true\"])";
function Tn({ value: e, defaultValue: n, onChange: r, variant: i = "LINE", orientation: a = "horizontal", motion: o = "fade", className: s = "", ...c }) {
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
	]), g = m.active, _ = [Cn.tabs, s].filter(Boolean).join(" ");
	return /* @__PURE__ */ t(bn, {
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
function En({ label: e, className: n = "", children: r, onKeyDown: i, ...a }) {
	let { base: o, orientation: s, variant: c } = xn("Tabs.Buttons"), l = m(null);
	return /* @__PURE__ */ t(ce, {
		...a,
		ref: l,
		role: "tablist",
		variant: c,
		pill: `--pill-${Sn(o)}`,
		"aria-label": typeof e == "string" ? e : a["aria-label"],
		"aria-orientation": s,
		className: n,
		onKeyDown: u,
		children: r
	});
	function u(e) {
		if (i?.(e), e.defaultPrevented) return;
		let t = Array.from(l.current?.querySelectorAll(wn) ?? []), n = t.indexOf(document.activeElement), r = t.length - 1, a = s === "vertical" ? "ArrowDown" : "ArrowRight", o = s === "vertical" ? "ArrowUp" : "ArrowLeft", c = {
			[a]: n >= r ? 0 : n + 1,
			[o]: n <= 0 ? r : n - 1,
			Home: 0,
			End: r
		}[e.key];
		c !== void 0 && (e.preventDefault(), t[c]?.focus(), t[c]?.click());
	}
}
function Dn({ value: e, disabled: n = !1, className: r = "", onClick: i, ...a }) {
	let { base: o, active: s, select: c } = xn("Tabs.Button"), l = s === e, u = Sn(e), d = [K.item, r].filter(Boolean).join(" ");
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
function On({ value: e, className: n = "", children: r, tabIndex: i, lazy: a = !1, ...o }) {
	let { base: s, active: c, motion: u, select: d } = xn("Tabs.Content"), p = m(null), [g, _] = h(c === e), v = c === e, y = Sn(e), b = [Cn.content, n].filter(Boolean).join(" ");
	return a && v && !g && _(!0), f(() => {
		let e = p.current;
		e !== null && (v ? e.removeAttribute("data-side") : (e.setAttribute("hidden", "until-found"), u === "slide" ? e.setAttribute("data-side", kn(`${s}-${y}-tab`, `${s}-${Sn(c)}-tab`)) : e.removeAttribute("data-side")));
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
function kn(e, t) {
	let n = document.getElementById(e), r = document.getElementById(t);
	return n === null || r === null ? "after" : (n.compareDocumentPosition(r) & Node.DOCUMENT_POSITION_PRECEDING) === 0 ? "before" : "after";
}
Tn.Buttons = En, Tn.Button = Dn, Tn.Content = On;
var An = {
	field: "_field_176of_9",
	control: "_control_176of_16"
}, jn = [J.field, An.field].join(" "), Mn = [J.control, An.control].join(" ");
function Nn({ label: e, name: r, value: i, defaultValue: a, onChange: o, autoGrow: s = !0, rows: c = 3, error: l, className: d = "", id: f, onBlur: p, onInvalid: m, ...g }) {
	let [_, v] = h(() => String(a ?? "")), y = u(), b = he(l), x = f ?? y, S = `${x}-error`, C = i === void 0 ? _ : String(i), w = [g["aria-describedby"], b.invalid && S].filter(Boolean).join(" ") || void 0, T = [J.group, d].filter(Boolean).join(" ");
	return /* @__PURE__ */ n("span", {
		className: T,
		children: [/* @__PURE__ */ n("label", {
			"data-filled": C !== "" || void 0,
			"data-invalid": b.invalid || void 0,
			className: jn,
			onMouseDown: (e) => Et(e, J.control),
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
					className: Mn,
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
var Pn = {
	region: "_region_15kaj_11",
	toast: "_toast_15kaj_34",
	icon: "_icon_15kaj_94",
	text: "_text_15kaj_100",
	close: "_close_15kaj_110",
	life: "_life_15kaj_1"
}, Fn = 160, In = /* @__PURE__ */ new Map();
function Ln({ position: e = "BOTTOM_END", duration: n = 3e3, label: r, closeLabel: i, className: a = "", ref: o }) {
	let [s, u] = h([]), [f, p] = h(null), _ = m(0), v = m(/* @__PURE__ */ new Set()), y = c((e) => {
		let t = setTimeout(() => {
			v.current.delete(t), e();
		}, Fn);
		v.current.add(t);
	}, []), b = c((e) => {
		u((t) => t.map((t) => t.id === e ? {
			...t,
			closing: !0
		} : t)), y(() => u((t) => t.filter((t) => t.id !== e)));
	}, [y]);
	return d(o, () => ({ show(t, n = {}) {
		u((e) => [...e, {
			...n,
			id: _.current++,
			content: t
		}]), Bn(In.get(e));
	} }), [e]), l(() => {
		let e = v.current;
		return () => e.forEach(clearTimeout);
	}, []), l(() => {
		let t = zn(e, r);
		p(t), Bn(t);
	}, [e, r]), f && g(s.map((e) => /* @__PURE__ */ t(Rn, {
		item: e,
		duration: e.duration ?? n,
		closeLabel: i,
		className: a,
		onDismiss: () => b(e.id)
	}, e.id)), f);
}
function Rn({ item: r, duration: i, closeLabel: a, className: o, onDismiss: s }) {
	let u = m(s), d = c((e) => {
		return e === null ? void 0 : (e.addEventListener("animationend", t), () => e.removeEventListener("animationend", t));
		function t(t) {
			t.target === e && t.animationName === Pn.life && u.current();
		}
	}, []), f = [Pn.toast, o].filter(Boolean).join(" "), p = i > 0 && !r.closing ? `${i}ms` : void 0, h = {
		icon: r.icon,
		"data-state": r.closing ? "closed" : "open",
		"data-life": p === void 0 ? void 0 : "",
		style: { "--toast-life": p },
		className: f,
		ref: d
	}, g = /* @__PURE__ */ n(e, { children: [/* @__PURE__ */ t("span", {
		className: Pn.text,
		children: r.content
	}), /* @__PURE__ */ t("button", {
		type: "button",
		className: Pn.close,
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
function zn(e, t) {
	let n = In.get(e);
	if (n?.isConnected) return n.setAttribute("aria-label", t), n;
	let r = document.createElement("div");
	return r.className = Pn.region, r.dataset.position = e, r.setAttribute("popover", "manual"), r.setAttribute("role", "region"), r.setAttribute("aria-label", t), r.setAttribute("aria-live", "polite"), r.setAttribute("aria-atomic", "false"), document.body.append(r), In.set(e, r), Bn(r), r;
}
function Bn(e) {
	if (e?.isConnected) {
		try {
			e.hidePopover();
		} catch {}
		try {
			e.showPopover();
		} catch {}
	}
}
var Vn = { tooltip: "_tooltip_1finx_10" }, Hn = {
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
}, Un = 150;
function Wn({ text: r, children: a, placement: o = "block-start", delay: s = 400, mode: c = "description", className: d = "", style: f, ...p }) {
	l(Ue, []);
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
		"--tooltip-area": Hn[o].area,
		"--tooltip-origin": Hn[o].origin,
		"--tooltip-margin-block": Hn[o].block,
		"--tooltip-margin-inline": Hn[o].inline
	}, C = [Vn.tooltip, d].filter(Boolean).join(" ");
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
		clearTimeout(v.current), v.current = setTimeout(T, Un);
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
export { w as Accordion, O as Alert, z as Breadcrumbs, P as Button, ue as ButtonGroup, _e as Checkbox, Ce as Container, De as Dialog, Pe as Drawer, st as Dropdown, ut as Fieldset, bt as Flow, Tt as Form, Lt as Input, Rt as JsonViewer, Bt as Pagination, qe as Popover, Wt as Progress, Kt as Radio, Jt as Range, it as Scroll, un as Select, _n as Steps, yn as Switch, Tn as Tabs, Nn as Textarea, Ln as Toast, Wn as Tooltip, S as Typography, be as Wrapper, ft as useFlow, xn as useTabs };
