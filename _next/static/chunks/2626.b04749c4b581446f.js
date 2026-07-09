"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2626], {
        55112: function(e, r, t) {
            var n = t(2409).lW;

            function a(e) {
                return e instanceof n ? n.from(e) : new e.constructor(e.buffer.slice(), e.byteOffset, e.length)
            }
            e.exports = function(e) {
                if ((e = e || {}).circles) return function(e) {
                    let r = [],
                        t = [],
                        n = new Map;
                    if (n.set(Date, e => new Date(e)), n.set(Map, (e, r) => new Map(o(Array.from(e), r))), n.set(Set, (e, r) => new Set(o(Array.from(e), r))), e.constructorHandlers)
                        for (let r of e.constructorHandlers) n.set(r[0], r[1]);
                    let s = null;
                    return e.proto ? function e(i) {
                        if ("object" != typeof i || null === i) return i;
                        if (Array.isArray(i)) return o(i, e);
                        if (i.constructor !== Object && (s = n.get(i.constructor))) return s(i, e);
                        let l = {};
                        for (let o in r.push(i), t.push(l), i) {
                            let u = i[o];
                            if ("object" != typeof u || null === u) l[o] = u;
                            else if (u.constructor !== Object && (s = n.get(u.constructor))) l[o] = s(u, e);
                            else if (ArrayBuffer.isView(u)) l[o] = a(u);
                            else {
                                let n = r.indexOf(u); - 1 !== n ? l[o] = t[n] : l[o] = e(u)
                            }
                        }
                        return r.pop(), t.pop(), l
                    } : function e(i) {
                        if ("object" != typeof i || null === i) return i;
                        if (Array.isArray(i)) return o(i, e);
                        if (i.constructor !== Object && (s = n.get(i.constructor))) return s(i, e);
                        let l = {};
                        for (let o in r.push(i), t.push(l), i) {
                            if (!1 === Object.hasOwnProperty.call(i, o)) continue;
                            let u = i[o];
                            if ("object" != typeof u || null === u) l[o] = u;
                            else if (u.constructor !== Object && (s = n.get(u.constructor))) l[o] = s(u, e);
                            else if (ArrayBuffer.isView(u)) l[o] = a(u);
                            else {
                                let n = r.indexOf(u); - 1 !== n ? l[o] = t[n] : l[o] = e(u)
                            }
                        }
                        return r.pop(), t.pop(), l
                    };

                    function o(e, o) {
                        let i = Object.keys(e),
                            l = Array(i.length);
                        for (let u = 0; u < i.length; u++) {
                            let c = i[u],
                                p = e[c];
                            if ("object" != typeof p || null === p) l[c] = p;
                            else if (p.constructor !== Object && (s = n.get(p.constructor))) l[c] = s(p, o);
                            else if (ArrayBuffer.isView(p)) l[c] = a(p);
                            else {
                                let e = r.indexOf(p); - 1 !== e ? l[c] = t[e] : l[c] = o(p)
                            }
                        }
                        return l
                    }
                }(e);
                let r = new Map;
                if (r.set(Date, e => new Date(e)), r.set(Map, (e, r) => new Map(n(Array.from(e), r))), r.set(Set, (e, r) => new Set(n(Array.from(e), r))), e.constructorHandlers)
                    for (let t of e.constructorHandlers) r.set(t[0], t[1]);
                let t = null;
                return e.proto ? function e(s) {
                    if ("object" != typeof s || null === s) return s;
                    if (Array.isArray(s)) return n(s, e);
                    if (s.constructor !== Object && (t = r.get(s.constructor))) return t(s, e);
                    let o = {};
                    for (let n in s) {
                        let i = s[n];
                        "object" != typeof i || null === i ? o[n] = i : i.constructor !== Object && (t = r.get(i.constructor)) ? o[n] = t(i, e) : ArrayBuffer.isView(i) ? o[n] = a(i) : o[n] = e(i)
                    }
                    return o
                } : function e(s) {
                    if ("object" != typeof s || null === s) return s;
                    if (Array.isArray(s)) return n(s, e);
                    if (s.constructor !== Object && (t = r.get(s.constructor))) return t(s, e);
                    let o = {};
                    for (let n in s) {
                        if (!1 === Object.hasOwnProperty.call(s, n)) continue;
                        let i = s[n];
                        "object" != typeof i || null === i ? o[n] = i : i.constructor !== Object && (t = r.get(i.constructor)) ? o[n] = t(i, e) : ArrayBuffer.isView(i) ? o[n] = a(i) : o[n] = e(i)
                    }
                    return o
                };

                function n(e, n) {
                    let s = Object.keys(e),
                        o = Array(s.length);
                    for (let i = 0; i < s.length; i++) {
                        let l = s[i],
                            u = e[l];
                        "object" != typeof u || null === u ? o[l] = u : u.constructor !== Object && (t = r.get(u.constructor)) ? o[l] = t(u, n) : ArrayBuffer.isView(u) ? o[l] = a(u) : o[l] = n(u)
                    }
                    return o
                }
            }
        },
        52031: function(e, r, t) {
            t.d(r, {
                VY: function() {
                    return K
                },
                aV: function() {
                    return G
                },
                fC: function() {
                    return z
                },
                xz: function() {
                    return J
                }
            });
            var n = t(21990),
                a = t(35860),
                s = t(82791),
                o = t(30212),
                i = t(92063),
                l = t(75072),
                u = t(48020),
                c = t(98999),
                p = t(6438),
                g = t(84490),
                f = t(67842),
                h = "rovingFocusGroup.onEntryFocus",
                d = {
                    bubbles: !1,
                    cancelable: !0
                },
                m = "RovingFocusGroup",
                [y, b, v] = (0, o.B)(m),
                [w, T] = (0, s.b)(m, [v]),
                [A, q] = w(m),
                O = n.forwardRef((e, r) => (0, f.jsx)(y.Provider, {
                    scope: e.__scopeRovingFocusGroup,
                    children: (0, f.jsx)(y.Slot, {
                        scope: e.__scopeRovingFocusGroup,
                        children: (0, f.jsx)(k, { ...e,
                            ref: r
                        })
                    })
                }));
            O.displayName = m;
            var k = n.forwardRef((e, r) => {
                    let {
                        __scopeRovingFocusGroup: t,
                        orientation: s,
                        loop: o = !1,
                        dir: l,
                        currentTabStopId: y,
                        defaultCurrentTabStopId: v,
                        onCurrentTabStopIdChange: w,
                        onEntryFocus: T,
                        preventScrollOnEntryFocus: q = !1,
                        ...O
                    } = e, k = n.useRef(null), E = (0, i.e)(r, k), S = (0, g.gm)(l), [R, D] = (0, p.T)({
                        prop: y,
                        defaultProp: v ? ? null,
                        onChange: w,
                        caller: m
                    }), [N, _] = n.useState(!1), L = (0, c.W)(T), C = b(t), j = n.useRef(!1), [B, I] = n.useState(0);
                    return n.useEffect(() => {
                        let e = k.current;
                        if (e) return e.addEventListener(h, L), () => e.removeEventListener(h, L)
                    }, [L]), (0, f.jsx)(A, {
                        scope: t,
                        orientation: s,
                        dir: S,
                        loop: o,
                        currentTabStopId: R,
                        onItemFocus: n.useCallback(e => D(e), [D]),
                        onItemShiftTab: n.useCallback(() => _(!0), []),
                        onFocusableItemAdd: n.useCallback(() => I(e => e + 1), []),
                        onFocusableItemRemove: n.useCallback(() => I(e => e - 1), []),
                        children: (0, f.jsx)(u.WV.div, {
                            tabIndex: N || 0 === B ? -1 : 0,
                            "data-orientation": s,
                            ...O,
                            ref: E,
                            style: {
                                outline: "none",
                                ...e.style
                            },
                            onMouseDown: (0, a.Mj)(e.onMouseDown, () => {
                                j.current = !0
                            }),
                            onFocus: (0, a.Mj)(e.onFocus, e => {
                                let r = !j.current;
                                if (e.target === e.currentTarget && r && !N) {
                                    let r = new CustomEvent(h, d);
                                    if (e.currentTarget.dispatchEvent(r), !r.defaultPrevented) {
                                        let e = C().filter(e => e.focusable);
                                        x([e.find(e => e.active), e.find(e => e.id === R), ...e].filter(Boolean).map(e => e.ref.current), q)
                                    }
                                }
                                j.current = !1
                            }),
                            onBlur: (0, a.Mj)(e.onBlur, () => _(!1))
                        })
                    })
                }),
                E = "RovingFocusGroupItem",
                S = n.forwardRef((e, r) => {
                    let {
                        __scopeRovingFocusGroup: t,
                        focusable: s = !0,
                        active: o = !1,
                        tabStopId: i,
                        children: c,
                        ...p
                    } = e, g = (0, l.M)(), h = i || g, d = q(E, t), m = d.currentTabStopId === h, v = b(t), {
                        onFocusableItemAdd: w,
                        onFocusableItemRemove: T,
                        currentTabStopId: A
                    } = d;
                    return n.useEffect(() => {
                        if (s) return w(), () => T()
                    }, [s, w, T]), (0, f.jsx)(y.ItemSlot, {
                        scope: t,
                        id: h,
                        focusable: s,
                        active: o,
                        children: (0, f.jsx)(u.WV.span, {
                            tabIndex: m ? 0 : -1,
                            "data-orientation": d.orientation,
                            ...p,
                            ref: r,
                            onMouseDown: (0, a.Mj)(e.onMouseDown, e => {
                                s ? d.onItemFocus(h) : e.preventDefault()
                            }),
                            onFocus: (0, a.Mj)(e.onFocus, () => d.onItemFocus(h)),
                            onKeyDown: (0, a.Mj)(e.onKeyDown, e => {
                                if ("Tab" === e.key && e.shiftKey) {
                                    d.onItemShiftTab();
                                    return
                                }
                                if (e.target !== e.currentTarget) return;
                                let r = function(e, r, t) {
                                    var n;
                                    let a = (n = e.key, "rtl" !== t ? n : "ArrowLeft" === n ? "ArrowRight" : "ArrowRight" === n ? "ArrowLeft" : n);
                                    if (!("vertical" === r && ["ArrowLeft", "ArrowRight"].includes(a)) && !("horizontal" === r && ["ArrowUp", "ArrowDown"].includes(a))) return R[a]
                                }(e, d.orientation, d.dir);
                                if (void 0 !== r) {
                                    if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
                                    e.preventDefault();
                                    let a = v().filter(e => e.focusable).map(e => e.ref.current);
                                    if ("last" === r) a.reverse();
                                    else if ("prev" === r || "next" === r) {
                                        var t, n;
                                        "prev" === r && a.reverse();
                                        let s = a.indexOf(e.currentTarget);
                                        a = d.loop ? (t = a, n = s + 1, t.map((e, r) => t[(n + r) % t.length])) : a.slice(s + 1)
                                    }
                                    setTimeout(() => x(a))
                                }
                            }),
                            children: "function" == typeof c ? c({
                                isCurrentTabStop: m,
                                hasTabStop: null != A
                            }) : c
                        })
                    })
                });
            S.displayName = E;
            var R = {
                ArrowLeft: "prev",
                ArrowUp: "prev",
                ArrowRight: "next",
                ArrowDown: "next",
                PageUp: "first",
                Home: "first",
                PageDown: "last",
                End: "last"
            };

            function x(e) {
                let r = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                    t = document.activeElement;
                for (let n of e)
                    if (n === t || (n.focus({
                            preventScroll: r
                        }), document.activeElement !== t)) return
            }
            var D = t(60055),
                N = "Tabs",
                [_, L] = (0, s.b)(N, [T]),
                C = T(),
                [j, B] = _(N),
                I = n.forwardRef((e, r) => {
                    let {
                        __scopeTabs: t,
                        value: n,
                        onValueChange: a,
                        defaultValue: s,
                        orientation: o = "horizontal",
                        dir: i,
                        activationMode: c = "automatic",
                        ...h
                    } = e, d = (0, g.gm)(i), [m, y] = (0, p.T)({
                        prop: n,
                        onChange: a,
                        defaultProp: s ? ? "",
                        caller: N
                    });
                    return (0, f.jsx)(j, {
                        scope: t,
                        baseId: (0, l.M)(),
                        value: m,
                        onValueChange: y,
                        orientation: o,
                        dir: d,
                        activationMode: c,
                        children: (0, f.jsx)(u.WV.div, {
                            dir: d,
                            "data-orientation": o,
                            ...h,
                            ref: r
                        })
                    })
                });
            I.displayName = N;
            var $ = "TabsList",
                F = n.forwardRef((e, r) => {
                    let {
                        __scopeTabs: t,
                        loop: n = !0,
                        ...a
                    } = e, s = B($, t), o = C(t);
                    return (0, f.jsx)(O, {
                        asChild: !0,
                        ...o,
                        orientation: s.orientation,
                        dir: s.dir,
                        loop: n,
                        children: (0, f.jsx)(u.WV.div, {
                            role: "tablist",
                            "aria-orientation": s.orientation,
                            ...a,
                            ref: r
                        })
                    })
                });
            F.displayName = $;
            var H = "TabsTrigger",
                P = n.forwardRef((e, r) => {
                    let {
                        __scopeTabs: t,
                        value: n,
                        disabled: s = !1,
                        ...o
                    } = e, i = B(H, t), l = C(t), c = U(i.baseId, n), p = M(i.baseId, n), g = n === i.value;
                    return (0, f.jsx)(S, {
                        asChild: !0,
                        ...l,
                        focusable: !s,
                        active: g,
                        children: (0, f.jsx)(u.WV.button, {
                            type: "button",
                            role: "tab",
                            "aria-selected": g,
                            "aria-controls": p,
                            "data-state": g ? "active" : "inactive",
                            "data-disabled": s ? "" : void 0,
                            disabled: s,
                            id: c,
                            ...o,
                            ref: r,
                            onMouseDown: (0, a.Mj)(e.onMouseDown, e => {
                                s || 0 !== e.button || !1 !== e.ctrlKey ? e.preventDefault() : i.onValueChange(n)
                            }),
                            onKeyDown: (0, a.Mj)(e.onKeyDown, e => {
                                [" ", "Enter"].includes(e.key) && i.onValueChange(n)
                            }),
                            onFocus: (0, a.Mj)(e.onFocus, () => {
                                let e = "manual" !== i.activationMode;
                                g || s || !e || i.onValueChange(n)
                            })
                        })
                    })
                });
            P.displayName = H;
            var W = "TabsContent",
                V = n.forwardRef((e, r) => {
                    let {
                        __scopeTabs: t,
                        value: a,
                        forceMount: s,
                        children: o,
                        ...i
                    } = e, l = B(W, t), c = U(l.baseId, a), p = M(l.baseId, a), g = a === l.value, h = n.useRef(g);
                    return n.useEffect(() => {
                        let e = requestAnimationFrame(() => h.current = !1);
                        return () => cancelAnimationFrame(e)
                    }, []), (0, f.jsx)(D.z, {
                        present: s || g,
                        children: t => {
                            let {
                                present: n
                            } = t;
                            return (0, f.jsx)(u.WV.div, {
                                "data-state": g ? "active" : "inactive",
                                "data-orientation": l.orientation,
                                role: "tabpanel",
                                "aria-labelledby": c,
                                hidden: !n,
                                id: p,
                                tabIndex: 0,
                                ...i,
                                ref: r,
                                style: { ...e.style,
                                    animationDuration: h.current ? "0s" : void 0
                                },
                                children: n && o
                            })
                        }
                    })
                });

            function U(e, r) {
                return `${e}-trigger-${r}`
            }

            function M(e, r) {
                return `${e}-content-${r}`
            }
            V.displayName = W;
            var z = I,
                G = F,
                J = P,
                K = V
        },
        89722: function(e, r, t) {
            t.d(r, {
                Vt: function() {
                    return function e(r, t) {
                        var n, a, s;
                        let o = Date.now(),
                            i = [],
                            l = [],
                            u = [],
                            c = [],
                            f = {};
                        f = {
                            attributes: []
                        };
                        let h = null,
                            d = null,
                            m = null,
                            y = !1,
                            b = {},
                            v = {
                                tagName: "",
                                hrefValue: "",
                                openingTagEnds: void 0
                            },
                            w = "",
                            T = !1,
                            A = null,
                            q = !0;

                        function O(e, t, n) {
                            if (Array.isArray(t.stripTogetherWithTheirContents) && (t.stripTogetherWithTheirContents.includes(f.name) || t.stripTogetherWithTheirContents.includes("*"))) {
                                if (f.slashPresent && Array.isArray(i) && i.some(e => e.name === f.name)) {
                                    for (let a = i.length; a--;)
                                        if (i[a].name === f.name) {
                                            c = c.filter(([r, t]) => (r < i[a].lastOpeningBracketAt || r >= e + 1) && (t <= i[a].lastOpeningBracketAt || t > e + 1));
                                            let s = e + 1;
                                            f.lastClosingBracketAt && (s = f.lastClosingBracketAt + 1), c.push([i[a].lastOpeningBracketAt, s]), ro.has(r[e]) && t.cb ? t.cb({
                                                tag: f,
                                                deleteFrom: i[a].lastOpeningBracketAt,
                                                deleteTo: e + 1,
                                                insert: null,
                                                rangesArr: n,
                                                proposedReturn: [i[a].lastOpeningBracketAt, e, null]
                                            }) : t.cb && t.cb({
                                                tag: f,
                                                deleteFrom: i[a].lastOpeningBracketAt,
                                                deleteTo: e,
                                                insert: "",
                                                rangesArr: n,
                                                proposedReturn: [i[a].lastOpeningBracketAt, e, ""]
                                            }), i.splice(a, 1);
                                            break
                                        }
                                } else f.slashPresent || i.push(f)
                            } else Array.isArray(t.ignoreTagsWithTheirContents) && x(e, t, f) && (q = !1)
                        }

                        function k(e, t, n, a, s, o) {
                            if (Array.isArray(C.current()) && "number" == typeof n && 0 === C.current()[0][0] && C.current()[0][1] >= n) return "";
                            if (r.length === a && o && !N ? .dumpLinkHrefsNearby ? .enabled) return null;
                            let i = "";
                            if (Number.isInteger(n) && n < s && (i += e.slice(n, s)), Number.isInteger(a) && a > o + 1) {
                                let t = e.slice(o + 1, a);
                                a && !e7(r, a - 1) && (t = t.trimEnd()), t.includes(`
`) && S(a, e) ? i += " " : i += t
                            }
                            let l = !ro.has(e[t]),
                                u = ">" !== e[a - 1] || !e[n].trim(),
                                c = !['"', "("].includes(e[s - 1]),
                                p = ![";", ".", ":", "!"].includes(e[t]);
                            if ((l || u && c && p) && (u || c) && "!" !== e[t] && (!ri.has(f.name) || "number" == typeof n && n < s || "number" == typeof a && a > o + 1)) {
                                let e = i.match(/\n/g);
                                return Array.isArray(e) && e.length ? 1 === e.length ? `
` : 2 === e.length ? `

` : `


` : " "
                            }
                            return ""
                        }

                        function E(e, t) {
                            if (e.dumpLinkHrefsNearby ? .enabled && v.tagName && v.tagName === f.name && f.lastOpeningBracketAt && (v.openingTagEnds && f.lastOpeningBracketAt > v.openingTagEnds || !v.openingTagEnds) && (T = !0), T) {
                                let n = e.dumpLinkHrefsNearby ? .putOnNewLine ? `

` : "";
                                w = `${n}${v.hrefValue}`, ("number" != typeof t || e7(r, t - 1)) && (w += n)
                            }
                        }

                        function S(e, t) {
                            return t ? "<" === t[e] && "%" !== t[e + 1] : "<" === r[e] && "%" !== r[e + 1]
                        }

                        function R(e) {
                            return ">" === r[e] && "%" !== r[e - 1]
                        }

                        function x(e, t, n) {
                            if (t.ignoreTagsWithTheirContents.includes("*")) return !0;
                            let a = r.indexOf(`<${n.name}`, e),
                                s = r.indexOf(`</${n.name}`, e);
                            return (!!n.slashPresent || -1 !== s) && (!n.slashPresent || !!l.some(e => e.name === n.name)) && (!(s > -1) || !(a > -1) || !(a < s)) && t.ignoreTagsWithTheirContents.includes(n.name)
                        }
                        if ("string" != typeof r) throw TypeError(`string-strip-html/stripHtml(): [THROW_ID_01] Input must be string! Currently it's: ${(typeof r).toLowerCase()}, equal to:
${JSON.stringify(r,null,4)}`);
                        if (t) {
                            if (p(t)) {
                                if (t.reportProgressFunc && "function" != typeof t.reportProgressFunc) throw Error(`string-strip-html/stripHtml(): [THROW_ID_03] The Optional Options Object's key reportProgressFunc, callback function, should be a function but it was given as type ${typeof t.reportProgressFunc}, equal to ${JSON.stringify(t.reportProgressFunc,null,4)}`);
                                if ("boolean" == typeof t.dumpLinkHrefsNearby && null != t.dumpLinkHrefsNearby) throw Error(`string-strip-html/stripHtml(): [THROW_ID_04] The Optional Options Object's key should be a plain object but it was given as type ${typeof t.dumpLinkHrefsNearby}, equal to ${JSON.stringify(t.dumpLinkHrefsNearby,null,4)}`)
                            } else throw TypeError(`string-strip-html/stripHtml(): [THROW_ID_02] Optional Options Object must be a plain object! Currently it's: ${(typeof t).toLowerCase()}, equal to:
${JSON.stringify(t,null,4)}`)
                        }

                        function D() {
                            T && (v = {
                                tagName: "",
                                hrefValue: "",
                                openingTagEnds: void 0
                            }, T = !1)
                        }
                        let N = { ...rl,
                            ...t,
                            dumpLinkHrefsNearby: Object.assign({}, rl.dumpLinkHrefsNearby, t ? .dumpLinkHrefsNearby)
                        };
                        if (n = "returnRangesOnly", p(N) && g(n) && n in N) throw TypeError("string-strip-html/stripHtml(): [THROW_ID_05] The Optional Options Object's key returnRangesOnly has been removed from the API since v.5 release.");
                        if (N.reportProgressFunc) {
                            if ("number" != typeof N.reportProgressFuncFrom) throw Error(`string-strip-html/stripHtml(): [THROW_ID_06] The Optional Options Object's key reportProgressFuncFrom, callback function's "from" range, should be a number but it was given as type ${typeof N.reportProgressFuncFrom}, equal to ${JSON.stringify(N.reportProgressFuncFrom,null,4)}`);
                            if ("number" != typeof N.reportProgressFuncTo) throw Error(`string-strip-html/stripHtml(): [THROW_ID_07] The Optional Options Object's key reportProgressFuncTo, callback function's "to" range, should be a number but it was given as type ${typeof N.reportProgressFuncTo}, equal to ${JSON.stringify(N.reportProgressFuncTo,null,4)}`)
                        }
                        N.ignoreTags = re(N.ignoreTags, "resolvedOpts.ignoreTags"), N.onlyStripTags = re(N.onlyStripTags, "resolvedOpts.onlyStripTags");
                        let _ = !!N.onlyStripTags.length;
                        N.onlyStripTags.length && N.ignoreTags.length && (N.onlyStripTags = eh(N.onlyStripTags, ...N.ignoreTags)), N.stripTogetherWithTheirContents ? "string" == typeof N.stripTogetherWithTheirContents && N.stripTogetherWithTheirContents.length && (N.stripTogetherWithTheirContents = [N.stripTogetherWithTheirContents]) : N.stripTogetherWithTheirContents = [];
                        let L = {};
                        if (N.stripTogetherWithTheirContents && Array.isArray(N.stripTogetherWithTheirContents) && N.stripTogetherWithTheirContents.length && !N.stripTogetherWithTheirContents.every((e, r) => "string" == typeof e || (L.el = e, L.i = r, !1))) throw TypeError(`string-strip-html/stripHtml(): [THROW_ID_08] Optional Options Object's key stripTogetherWithTheirContents was set to contain not just string elements! For example, element at index ${L.i} has a value ${L.el} which is not string but ${(typeof L.el).toLowerCase()}.`);
                        N.cb || (N.cb = ({
                            rangesArr: e,
                            proposedReturn: r
                        }) => {
                            r && e.push(...r)
                        });
                        let C = new e9({
                            limitToBeAddedWhitespace: !0,
                            limitLinebreaksCount: 2
                        });
                        if (!N.skipHtmlDecoding)
                            for (; r !== e1(r, {
                                    scope: "strict"
                                });) r = e1(r, {
                                scope: "strict"
                            });
                        let j = !1,
                            B = !1,
                            I = 0,
                            $ = 0,
                            F = r.length,
                            H = Math.floor(F / 2);
                        for (let t = 0; t < F; t++) {
                            if (N.reportProgressFunc && (F > 1e3 && F < 2e3 ? t === H && N.reportProgressFunc(Math.floor((N.reportProgressFuncTo - N.reportProgressFuncFrom) / 2)) : F >= 2e3 && (I = N.reportProgressFuncFrom + Math.floor(t / F * (N.reportProgressFuncTo - N.reportProgressFuncFrom))) !== $ && ($ = I, N.reportProgressFunc(I))), Object.keys(f).length > 1 && f.lastClosingBracketAt && f.lastClosingBracketAt < t && " " !== r[t] && null === A && (A = t), !j && "%" === r[t] && "{" === r[t - 1] && r.includes("%}", t + 1)) {
                                m = null;
                                let e = r.indexOf("%}", t) - 1;
                                if (e > t) {
                                    t = e;
                                    continue
                                }
                            }
                            if (!j && R(t) && (!f || Object.keys(f).length < 2) && t > 1) {
                                for (let n = t; n--;)
                                    if (void 0 === r[n - 1] || R(n)) {
                                        let a = void 0 === r[n - 1] ? n : n + 1,
                                            s = r.slice(a, t + 1) || "";
                                        if ((s.includes("/>") || s.includes("/ >") || s.includes('="') || s.includes("='")) && r !== `<${eF(s.trim(),"/>")}>` && [...rn].some(e => eF(s.trim().split(/\s+/).filter(e => e.trim()).filter((e, r) => 0 === r), "/>").toLowerCase() === e) && "" === e(`<${s.trim()}>`, N).result) {
                                            u.length && u[u.length - 1][0] === f.lastOpeningBracketAt || u.push([a, t + 1]), c.length && c[c.length - 1][0] === f.lastOpeningBracketAt || c.push([a, t + 1]);
                                            let e = k(r, t, a, t + 1, a, t + 1),
                                                n = t + 1;
                                            if (r[n] && !r[n].trim()) {
                                                for (let e = n; e < F; e++)
                                                    if (r[e].trim()) {
                                                        n = e;
                                                        break
                                                    }
                                            }
                                            N.cb({
                                                tag: f,
                                                deleteFrom: a,
                                                deleteTo: n,
                                                insert: e,
                                                rangesArr: C,
                                                proposedReturn: [a, n, e]
                                            })
                                        }
                                        break
                                    }
                            }
                            if (!B && "/" === r[t] && !f.quotes ? .value && Number.isInteger(f.lastOpeningBracketAt) && !Number.isInteger(f.lastClosingBracketAt) && (f.slashPresent = t), '"' === r[t] || "'" === r[t]) {
                                if (!B && f.nameStarts && f ? .quotes ? .value === r[t]) {
                                    if (void 0 === b.valueStarts) b = {}, delete f.quotes;
                                    else {
                                        let e;
                                        b.valueEnds = t, b.value = r.slice(b.valueStarts, t), f.attributes.push(b), b = {}, delete f.quotes, N.dumpLinkHrefsNearby ? .enabled && !i.length && f.attributes.some(r => {
                                            if ("string" == typeof r.name && "href" === r.name.toLowerCase()) return e = `${N.dumpLinkHrefsNearby?.wrapHeads||""}${r.value}${N.dumpLinkHrefsNearby?.wrapTails||""}`, !0
                                        }) && (v = {
                                            tagName: f.name,
                                            hrefValue: e,
                                            openingTagEnds: void 0
                                        })
                                    }
                                } else !B && !f.quotes && f.nameStarts && (f.quotes = {}, f.quotes.value = r[t], f.quotes.start = t, f.quotes.next = r.indexOf(r[t], t + 1), b.nameStarts && b.nameEnds && b.nameEnds < t && b.nameStarts < t && !b.valueStarts && (b.name = r.slice(b.nameStarts, b.nameEnds)))
                            }
                            if (void 0 !== f.nameStarts && void 0 === f.nameEnds && (!r[t].trim() || (a = r[t], !/[-_A-Za-z0-9]/.test(a)))) {
                                if (f.nameEnds = t, f.name = r.slice(f.nameStarts, f.nameEnds + (R(t) || "/" === r[t] || void 0 !== r[t + 1] ? 0 : 1)), "!" !== r[f.nameStarts - 1] && !f.name.replace(/-/g, "").length || /^\d+$/.test(f.name[0])) {
                                    f = {};
                                    continue
                                }
                                if ("string" == typeof f.name && "doctype" === f.name.toLowerCase() && (B = !0), S(t)) {
                                    E(N);
                                    let e = k(r, t, f.leftOuterWhitespace, t, f.lastOpeningBracketAt, t);
                                    (N.stripTogetherWithTheirContents.includes(f.name) || N.stripTogetherWithTheirContents.includes("*")) && (c = c.filter(([e, r]) => !(e === f.leftOuterWhitespace && r === t))), N.cb({
                                        tag: f,
                                        deleteFrom: f.leftOuterWhitespace,
                                        deleteTo: t,
                                        insert: `${e}${w}${e}`,
                                        rangesArr: C,
                                        proposedReturn: [f.leftOuterWhitespace, t, `${e}${w}${e}`]
                                    }), D(), O(t, N, C)
                                }
                            }
                            if (f.quotes ? .start && f.quotes.start < t && !f.quotes.end && b.nameEnds && b.equalsAt && !b.valueStarts && (b.valueStarts = t), f.quotes || !b.nameEnds || "=" !== r[t] || b.valueStarts || b.equalsAt || (b.equalsAt = t), !f.quotes && b.nameStarts && b.nameEnds && !b.valueStarts && r[t].trim() && "=" !== r[t] && (f.attributes.push(b), b = {}), !f.quotes && b.nameStarts && !b.nameEnds && (B && "'\"".includes(r[b.nameStarts]) ? b.nameStarts < t && r[t] === r[b.nameStarts] && (b.nameEnds = t + 1, b.name = r.slice(b.nameStarts, b.nameEnds)) : r[t].trim() ? "=" === r[t] ? b.equalsAt || (b.nameEnds = t, b.equalsAt = t, b.name = r.slice(b.nameStarts, b.nameEnds)) : "/" === r[t] || R(t) ? (b.nameEnds = t, b.name = r.slice(b.nameStarts, b.nameEnds), f.attributes.push(b), b = {}) : S(t) && (b.nameEnds = t, b.name = r.slice(b.nameStarts, b.nameEnds), f.attributes.push(b), b = {}) : (b.nameEnds = t, b.name = r.slice(b.nameStarts, b.nameEnds))), !(!f.quotes && f.nameEnds < t && !r[t - 1].trim() && r[t].trim()) || "<>/!".includes(r[t]) || b.nameStarts || f.lastClosingBracketAt || (b.nameStarts = t), null !== f.lastOpeningBracketAt && f.lastOpeningBracketAt < t && "/" === r[t] && f.onlyPlausible && (f.onlyPlausible = !1), null !== f.lastOpeningBracketAt && f.lastOpeningBracketAt < t && "/" !== r[t] && (void 0 === f.onlyPlausible && ((!r[t].trim() || S(t)) && !f.slashPresent ? f.onlyPlausible = !0 : f.onlyPlausible = !1), !r[t].trim() || void 0 !== f.nameStarts || S(t) || "/" === r[t] || R(t) || "!" === r[t] || (f.nameStarts = t, f.nameContainsLetters = !1)), f.nameStarts && !f.quotes && "string" == typeof r[t] && r[t].toLowerCase() !== r[t].toUpperCase() && (f.nameContainsLetters = !0), R(t) && (rt(f, r, t) || f.quotes.value && "number" == typeof f.lastOpeningBracketAt && (s = f.quotes.value, (r.slice(f.lastOpeningBracketAt, t).match(RegExp(s, "g")) || []).length % 2 == 1) && !r.slice(f.lastOpeningBracketAt + 1, t).includes("<") && !r.slice(f.lastOpeningBracketAt + 1, t).includes(">")) && void 0 !== f.lastOpeningBracketAt && (f.lastClosingBracketAt = t, A = null, Object.keys(b).length && (f.attributes.push(b), b = {}), N.dumpLinkHrefsNearby ? .enabled && v.tagName && !v.openingTagEnds && (v.openingTagEnds = t)), (!B || ">" === r[t]) && void 0 !== f.lastOpeningBracketAt) {
                                if (void 0 === f.lastClosingBracketAt) {
                                    if (f.lastOpeningBracketAt < t && !S(t) && (void 0 === r[t + 1] || S(t + 1) && !f ? .quotes ? .value) && f.nameContainsLetters && "number" == typeof f.nameStarts) {
                                        if (f.name = r.slice(f.nameStarts, f.nameEnds || t + 1).toLowerCase(), u.length && u[u.length - 1][0] === f.lastOpeningBracketAt || u.push([f.lastOpeningBracketAt, t + 1]), N.ignoreTags.includes(f.name) || x(t, N, f) || !rn.has(f.name) && (f.onlyPlausible || N.stripRecognisedHTMLOnly)) {
                                            f = {}, b = {};
                                            continue
                                        }
                                        if ((rn.has(f.name) || ra.has(f.name)) && (!1 === f.onlyPlausible || !0 === f.onlyPlausible && f.attributes.length) || void 0 === r[t + 1]) {
                                            let e;
                                            E(N);
                                            let n = k(r, t, f.leftOuterWhitespace, t + 1, f.lastOpeningBracketAt, f.lastClosingBracketAt);
                                            j && "script" === f.name && f.slashPresent && (j = !1), e = null === n || null === w ? null : `${n}${w}${n}`, N.cb({
                                                tag: f,
                                                deleteFrom: f.leftOuterWhitespace,
                                                deleteTo: t + 1,
                                                insert: e,
                                                rangesArr: C,
                                                proposedReturn: [f.leftOuterWhitespace, t + 1, e]
                                            }), D(), O(t, N, C)
                                        }
                                        if (!c.length || c[c.length - 1][0] !== f.lastOpeningBracketAt && c[c.length - 1][1] !== t + 1) {
                                            if (N.stripTogetherWithTheirContents.includes(f.name) || N.stripTogetherWithTheirContents.includes("*")) {
                                                let e;
                                                for (let r = i.length; r--;) i[r].name === f.name && (e = i[r]);
                                                e ? (c = c.filter(([r]) => r !== e.lastOpeningBracketAt)).push([e.lastOpeningBracketAt, t + 1]) : c.push([f.lastOpeningBracketAt, t + 1])
                                            } else c.push([f.lastOpeningBracketAt, t + 1])
                                        }
                                    }
                                } else if (t > f.lastClosingBracketAt && r[t].trim() || void 0 === r[t + 1] || N.ignoreIndentations && `\r
`.includes(r[t])) {
                                    let e = f.lastClosingBracketAt === t ? t + 1 : t;
                                    N.trimOnlySpaces && e === F - 1 && null !== A && A < t && (e = A), u.length && u[u.length - 1][0] === f.lastOpeningBracketAt || u.push([f.lastOpeningBracketAt, f.lastClosingBracketAt + 1]);
                                    let n = N.ignoreTags.includes(f.name),
                                        a = x(t, N, f);
                                    if (!q || N.stripRecognisedHTMLOnly && "string" == typeof f.name && !rn.has(f.name.toLowerCase()) && !ra.has(f.name.toLowerCase()) || !_ && (n || a) || _ && !N.onlyStripTags.includes(f.name) || N.ignoreTagsWithTheirContents.includes(f.name)) {
                                        if (a) {
                                            if (f.slashPresent) {
                                                for (let e = l.length; e--;)
                                                    if (l[e].name === f.name) {
                                                        l.splice(e, 1);
                                                        break
                                                    }
                                                l.length || (q = !0)
                                            } else q && (q = !1), l.push(f)
                                        }
                                        N.cb({
                                            tag: f,
                                            deleteFrom: null,
                                            deleteTo: null,
                                            insert: null,
                                            rangesArr: C,
                                            proposedReturn: null
                                        }), f = {}, b = {}
                                    } else if (!f.onlyPlausible || 0 === f.attributes.length && f.name && (rn.has(f.name.toLowerCase()) || ra.has(f.name.toLowerCase())) || f.attributes ? .some(e => e.equalsAt)) {
                                        let n;
                                        c.length && c[c.length - 1][0] === f.lastOpeningBracketAt || c.push([f.lastOpeningBracketAt, f.lastClosingBracketAt + 1]);
                                        let a = k(r, t, f.leftOuterWhitespace, e, f.lastOpeningBracketAt, f.lastClosingBracketAt);
                                        w = "", T = !1, E(N, e), "string" == typeof w && w.length ? (n = `${a}${w}${a===`

`?`
`:a}`, e !== f.lastClosingBracketAt + 1 || r[e] && rs.has(r[e]) || (n += " "), f.leftOuterWhitespace === f.lastOpeningBracketAt && C.last() && C.last()[1] < f.lastOpeningBracketAt && (!N ? .dumpLinkHrefsNearby ? .putOnNewLine || !rs.has(r[e])) && (n = " " + n)) : n = a, null === n || 0 !== f.leftOuterWhitespace && e7(r, e - 1) || N.dumpLinkHrefsNearby ? .enabled && "a" === f.name || (n = void 0);
                                        let s = 0;
                                        if (T && rs.has(r[e])) {
                                            N.dumpLinkHrefsNearby ? .putOnNewLine && (n = `${r[e]}${n||""}`);
                                            let a = e7(r, e);
                                            a && n ? .endsWith(`
`) ? s += a - t : (!a || a > t) && s++
                                        }
                                        N.cb({
                                            tag: f,
                                            deleteFrom: f.leftOuterWhitespace,
                                            deleteTo: e + s,
                                            insert: n,
                                            rangesArr: C,
                                            proposedReturn: [f.leftOuterWhitespace, e + s, n]
                                        }), D(), O(t, N, C)
                                    } else f = {};
                                    R(t) || (f = {})
                                }
                                B && (B = !1)
                            }
                            if ((!j || "<" === r[t] && e7(r, e7(r, t)) && "/" === r[e7(r, t)] && r.startsWith("script", e7(r, e7(r, t)))) && S(t) && !S(t - 1) && !"'\"".includes(r[t + 1]) && (!"'\"".includes(r[t + 2]) || /\w/.test(r[t + 1])) && !("c" === r[t + 1] && ":" === r[t + 2]) && !("f" === r[t + 1] && "m" === r[t + 2] && "t" === r[t + 3] && ":" === r[t + 4]) && !("s" === r[t + 1] && "q" === r[t + 2] && "l" === r[t + 3] && ":" === r[t + 4]) && !("x" === r[t + 1] && ":" === r[t + 2]) && !("f" === r[t + 1] && "n" === r[t + 2] && ":" === r[t + 3]) && rt(f, r, t)) {
                                if (R(e7(r, t))) continue;
                                if (f.nameEnds && f.nameEnds < t && !f.lastClosingBracketAt && (!0 === f.onlyPlausible && f.attributes ? .length || !1 === f.onlyPlausible)) {
                                    let e = k(r, t, f.leftOuterWhitespace, t, f.lastOpeningBracketAt, t);
                                    N.cb({
                                        tag: f,
                                        deleteFrom: f.leftOuterWhitespace,
                                        deleteTo: t,
                                        insert: e,
                                        rangesArr: C,
                                        proposedReturn: [f.leftOuterWhitespace, t, e]
                                    }), O(t, N, C), f = {}, b = {}
                                }
                                if (void 0 !== f.lastOpeningBracketAt && f.onlyPlausible && f.name && !f.quotes && (f.lastOpeningBracketAt = void 0, f.name = void 0, f.onlyPlausible = !1), (void 0 === f.lastOpeningBracketAt || !f.onlyPlausible) && !f.quotes && (f.lastOpeningBracketAt = t, f.slashPresent = !1, f.attributes = [], null === h ? f.leftOuterWhitespace = t : N.trimOnlySpaces && 0 === h ? f.leftOuterWhitespace = d || t : f.leftOuterWhitespace = h, "!--" == `${r[t+1]}${r[t+2]}${r[t+3]}` || "![CDATA[" == `${r[t+1]}${r[t+2]}${r[t+3]}${r[t+4]}${r[t+5]}${r[t+6]}${r[t+7]}${r[t+8]}`)) {
                                    let e, n = !0;
                                    "-" === r[t + 2] && (n = !1);
                                    for (let a = t; a < F; a++)
                                        if ((e || !n || "]]>" != `${r[a-2]}${r[a-1]}${r[a]}`) && (n || "-->" != `${r[a-2]}${r[a-1]}${r[a]}`) || (e = a), e && (e < a && r[a].trim() || void 0 === r[a + 1])) {
                                            let n = a;
                                            (void 0 !== r[a + 1] || r[a].trim()) && ">" !== r[a] || (n += 1), u.length && u[u.length - 1][0] === f.lastOpeningBracketAt || u.push([f.lastOpeningBracketAt, e + 1]), c.length && c[c.length - 1][0] === f.lastOpeningBracketAt || c.push([f.lastOpeningBracketAt, e + 1]);
                                            let s = k(r, a, f.leftOuterWhitespace, n, f.lastOpeningBracketAt, e);
                                            N.cb({
                                                tag: f,
                                                deleteFrom: f.leftOuterWhitespace,
                                                deleteTo: n,
                                                insert: s,
                                                rangesArr: C,
                                                proposedReturn: [f.leftOuterWhitespace, n, s]
                                            }), t = a - 1, ">" === r[a] && (t = a), f = {}, b = {};
                                            break
                                        }
                                }
                            }
                            r[t].trim() && 847 !== r[t].charCodeAt(0) ? (null !== h && (!f.quotes && b.equalsAt > h - 1 && b.nameEnds && b.equalsAt > b.nameEnds && '"' !== r[t] && "'" !== r[t] && (p(b) && f.attributes.push(b), b = {}, f.equalsSpottedAt = void 0), h = null), y || (y = !0, q && !j && "number" == typeof m && t && m < t - 1 && (r.slice(m + 1, t).trim() ? m = null : N.ignoreIndentations || C.push([m + 1, t])))) : (null === h && (h = t, void 0 !== f.lastOpeningBracketAt && f.lastOpeningBracketAt < t && f.nameStarts && f.nameStarts < f.lastOpeningBracketAt && t === f.lastOpeningBracketAt + 1 && !i.some(e => e.name === f.name) && (f.onlyPlausible = !0, f.name = void 0, f.nameStarts = void 0)), (r[t] === `
` || "\r" === r[t]) && (m = t, y && (y = !1))), " " === r[t] ? null === d && (d = t) : null !== d && (d = null), "script" === f.name && (j = !f.slashPresent)
                        }
                        if (r && !N.ignoreIndentations && (N.trimOnlySpaces && " " === r[0] || !N.trimOnlySpaces && !r[0].trim()))
                            for (let e = 0; e < F; e++)
                                if (N.trimOnlySpaces && " " !== r[e] || !N.trimOnlySpaces && r[e].trim()) {
                                    C.push([0, e]);
                                    break
                                } else r[e + 1] || C.push([0, e + 1]);
                        if (r && (N.trimOnlySpaces && " " === r[~-r.length] || !N.trimOnlySpaces && !r[~-r.length].trim())) {
                            for (let e = r.length; e--;)
                                if (N.trimOnlySpaces && " " !== r[e] || !N.trimOnlySpaces && r[e].trim()) {
                                    C.push([e + 1, F]);
                                    break
                                }
                        }
                        let P = C.current();
                        if (!t ? .cb && P && (P[0] && !P[0][0] && (P[0][1], C.ranges[0] = [C.ranges[0][0], C.ranges[0][1]]), P[P.length - 1] && P[P.length - 1][1] === r.length && (P[P.length - 1][0], C.ranges))) {
                            let e = C.ranges[C.ranges.length - 1][0];
                            r[e - 1] && (N.trimOnlySpaces && " " === r[e - 1] || !N.trimOnlySpaces && !r[e - 1].trim()) && (e -= 1);
                            let t = C.ranges[C.ranges.length - 1][2];
                            C.ranges[C.ranges.length - 1] = [e, C.ranges[C.ranges.length - 1][1]], t ? .trim() && C.ranges[C.ranges.length - 1].push(t.trimEnd())
                        }
                        return {
                            log: {
                                timeTakenInMilliseconds: Date.now() - o
                            },
                            result: function(e, r, t) {
                                let n, a = 0,
                                    s = 0;
                                if (0 == arguments.length) throw Error("ranges-apply: [THROW_ID_01] inputs missing!");
                                if ("string" != typeof e) throw TypeError(`ranges-apply: [THROW_ID_02] first input argument must be a string! Currently it's: ${typeof e}, equal to: ${JSON.stringify(e,null,4)}`);
                                if (r && !Array.isArray(r)) throw TypeError(`ranges-apply: [THROW_ID_03] second input argument must be an array (or null)! Currently it's: ${typeof r}, equal to: ${JSON.stringify(r,null,4)}`);
                                if (t && "function" != typeof t) throw TypeError(`ranges-apply: [THROW_ID_04] the third input argument must be a function (or falsey)! Currently it's: ${typeof t}, equal to: ${JSON.stringify(t,null,4)}`);
                                if (!r ? .filter(e => e).length) return e;
                                let o = (n = Array.isArray(r) && Number.isInteger(r[0]) && Number.isInteger(r[1]) ? [Array.from(r)] : Array.from(r)).length,
                                    i = 0;
                                n.filter(e => e).forEach((e, r) => {
                                    if (t && (a = Math.floor(i / o * 10)) !== s && (s = a, t(a)), !Array.isArray(e)) throw TypeError(`ranges-apply: [THROW_ID_05] ranges array, second input arg., has ${r}th element not an array: ${JSON.stringify(e,null,4)}, which is ${typeof e}`);
                                    if (!Number.isInteger(e[0])) {
                                        if (!Number.isInteger(+e[0]) || 0 > +e[0]) throw TypeError(`ranges-apply: [THROW_ID_06] ranges array, second input arg. has ${r}th element, array ${JSON.stringify(e,null,0)}. Its first element is not an integer, string index, but ${typeof e[0]}, equal to: ${JSON.stringify(e[0],null,4)}.`);
                                        n[r][0] = +n[r][0]
                                    }
                                    if (!Number.isInteger(e[1])) {
                                        if (!Number.isInteger(+e[1]) || 0 > +e[1]) throw TypeError(`ranges-apply: [THROW_ID_07] ranges array, second input arg. has ${r}th element, array ${JSON.stringify(e,null,0)}. Its second element is not an integer, string index, but ${typeof e[1]}, equal to: ${JSON.stringify(e[1],null,4)}.`);
                                        n[r][1] = +n[r][1]
                                    }
                                    i += 1
                                });
                                let l = function(e, r) {
                                    let t;

                                    function n(e) {
                                        return !!e && "object" == typeof e && !Array.isArray(e)
                                    }
                                    if (!Array.isArray(e) || !e.length) return null;
                                    if (r) {
                                        if (n(r)) {
                                            if ((t = { ...e4,
                                                    ...r
                                                }).progressFn && n(t.progressFn) && !Object.keys(t.progressFn).length) t.progressFn = null;
                                            else if (t.progressFn && "function" != typeof t.progressFn) throw Error(`ranges-merge: [THROW_ID_01] opts.progressFn must be a function! It was given of a type: "${typeof t.progressFn}", equal to ${JSON.stringify(t.progressFn,null,4)}`);
                                            if (![1, 2, "1", "2"].includes(t.mergeType)) throw Error(`ranges-merge: [THROW_ID_02] opts.mergeType was customised to a wrong thing! It was given of a type: "${typeof t.mergeType}", equal to ${JSON.stringify(t.mergeType,null,4)}`);
                                            if ("boolean" != typeof t.joinRangesThatTouchEdges) throw Error(`ranges-merge: [THROW_ID_04] opts.joinRangesThatTouchEdges was customised to a wrong thing! It was given of a type: "${typeof t.joinRangesThatTouchEdges}", equal to ${JSON.stringify(t.joinRangesThatTouchEdges,null,4)}`)
                                        } else throw Error(`emlint: [THROW_ID_03] the second input argument must be a plain object. It was given as:
${JSON.stringify(r,null,4)} (type ${typeof r})`)
                                    } else t = { ...e4
                                    };
                                    let a = e.filter(e => Array.isArray(e)).map(e => [...e]).filter(e => void 0 !== e[2] || e[0] !== e[1]),
                                        s, o, i, l = (s = t.progressFn ? e2(a, {
                                            progressFn: e => {
                                                (i = Math.floor(e / 5)) !== o && (o = i, t.progressFn(i))
                                            }
                                        }) : e2(a)).length - 1;
                                    for (let e = l; e > 0; e--) t.progressFn && (i = Math.floor((1 - e / l) * 78) + 21) !== o && i > o && (o = i, t.progressFn(i)), (s[e][0] <= s[e - 1][0] || !t.joinRangesThatTouchEdges && s[e][0] < s[e - 1][1] || t.joinRangesThatTouchEdges && s[e][0] <= s[e - 1][1]) && (s[e - 1][0] = Math.min(s[e][0], s[e - 1][0]), s[e - 1][1] = Math.max(s[e][1], s[e - 1][1]), void 0 !== s[e][2] && (s[e - 1][0] >= s[e][0] || s[e - 1][1] <= s[e][1]) && null !== s[e - 1][2] && (null === s[e][2] && null !== s[e - 1][2] ? s[e - 1][2] = null : null != s[e - 1][2] ? 2 == +t.mergeType && s[e - 1][0] === s[e][0] ? s[e - 1][2] = s[e][2] : s[e - 1][2] += s[e][2] : s[e - 1][2] = s[e][2]), s.splice(e, 1), e = s.length);
                                    return s.length ? s : null
                                }(n, {
                                    progressFn: e => {
                                        t && (a = 10 + Math.floor(e / 10)) !== s && (s = a, t(a))
                                    }
                                });
                                ! function(e, r) {
                                    if (!e) throw Error(e3)
                                }(l);
                                let u = l.length;
                                if (u > 0) {
                                    let r = e.slice(l[u - 1][1]);
                                    e = l.reduce((r, n, o, i) => {
                                        t && (a = 20 + Math.floor(o / u * 80)) !== s && (s = a, t(a));
                                        let l = 0 === o ? 0 : i[o - 1][1],
                                            c = i[o][0];
                                        return `${r}${e.slice(l,c)}${i[o][2]||""}`
                                    }, "") + r
                                }
                                return e
                            }(r, C.current()),
                            ranges: C.current(),
                            allTagLocations: u,
                            filteredTagLocations: c
                        }
                    }
                }
            });
            var n, a, s, o, i, l, u, c = t(55112);

            function p(e) {
                if (null == e || "object" != typeof e) return !1;
                let r = Object.getPrototypeOf(e);
                return (null === r || r === Object.prototype || null === Object.getPrototypeOf(r)) && !(Symbol.iterator in e) && !(Symbol.toStringTag in e)
            }

            function g(e) {
                return "string" == typeof e
            }

            function f(e) {
                return Number.isSafeInteger(e) && e >= 0
            }

            function h(e) {
                return null != e
            }
            c();
            var d = "object" == typeof global && global && global.Object === Object && global,
                m = "object" == typeof self && self && self.Object === Object && self,
                y = d || m || Function("return this")(),
                b = y.Symbol,
                v = Object.prototype,
                w = v.hasOwnProperty,
                T = v.toString,
                A = b ? b.toStringTag : void 0,
                q = function(e) {
                    var r = w.call(e, A),
                        t = e[A];
                    try {
                        e[A] = void 0;
                        var n = !0
                    } catch (e) {}
                    var a = T.call(e);
                    return n && (r ? e[A] = t : delete e[A]), a
                },
                O = Object.prototype.toString,
                k = b ? b.toStringTag : void 0,
                E = function(e) {
                    return null == e ? void 0 === e ? "[object Undefined]" : "[object Null]" : k && k in Object(e) ? q(e) : O.call(e)
                },
                S = function(e) {
                    var r = typeof e;
                    return null != e && ("object" == r || "function" == r)
                },
                R = function(e) {
                    if (!S(e)) return !1;
                    var r = E(e);
                    return "[object Function]" == r || "[object GeneratorFunction]" == r || "[object AsyncFunction]" == r || "[object Proxy]" == r
                },
                x = y["__core-js_shared__"],
                D = (n = /[^.]+$/.exec(x && x.keys && x.keys.IE_PROTO || "")) ? "Symbol(src)_1." + n : "",
                N = Function.prototype.toString,
                _ = function(e) {
                    if (null != e) {
                        try {
                            return N.call(e)
                        } catch (e) {}
                        try {
                            return e + ""
                        } catch (e) {}
                    }
                    return ""
                },
                L = /^\[object .+?Constructor\]$/,
                C = Object.prototype,
                j = Function.prototype.toString,
                B = C.hasOwnProperty,
                I = RegExp("^" + j.call(B).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
                $ = function(e, r) {
                    var t, n = null == e ? void 0 : e[r];
                    return S(t = n) && (!D || !(D in t)) && (R(t) ? I : L).test(_(t)) ? n : void 0
                },
                F = $(Object, "create"),
                H = Object.prototype.hasOwnProperty,
                P = Object.prototype.hasOwnProperty;

            function W(e) {
                var r = -1,
                    t = null == e ? 0 : e.length;
                for (this.clear(); ++r < t;) {
                    var n = e[r];
                    this.set(n[0], n[1])
                }
            }
            W.prototype.clear = function() {
                this.__data__ = F ? F(null) : {}, this.size = 0
            }, W.prototype.delete = function(e) {
                var r = this.has(e) && delete this.__data__[e];
                return this.size -= r ? 1 : 0, r
            }, W.prototype.get = function(e) {
                var r = this.__data__;
                if (F) {
                    var t = r[e];
                    return "__lodash_hash_undefined__" === t ? void 0 : t
                }
                return H.call(r, e) ? r[e] : void 0
            }, W.prototype.has = function(e) {
                var r = this.__data__;
                return F ? void 0 !== r[e] : P.call(r, e)
            }, W.prototype.set = function(e, r) {
                var t = this.__data__;
                return this.size += this.has(e) ? 0 : 1, t[e] = F && void 0 === r ? "__lodash_hash_undefined__" : r, this
            };
            var V = function(e, r) {
                    for (var t, n = e.length; n--;)
                        if ((t = e[n][0]) === r || t != t && r != r) return n;
                    return -1
                },
                U = Array.prototype.splice;

            function M(e) {
                var r = -1,
                    t = null == e ? 0 : e.length;
                for (this.clear(); ++r < t;) {
                    var n = e[r];
                    this.set(n[0], n[1])
                }
            }
            M.prototype.clear = function() {
                this.__data__ = [], this.size = 0
            }, M.prototype.delete = function(e) {
                var r = this.__data__,
                    t = V(r, e);
                return !(t < 0) && (t == r.length - 1 ? r.pop() : U.call(r, t, 1), --this.size, !0)
            }, M.prototype.get = function(e) {
                var r = this.__data__,
                    t = V(r, e);
                return t < 0 ? void 0 : r[t][1]
            }, M.prototype.has = function(e) {
                return V(this.__data__, e) > -1
            }, M.prototype.set = function(e, r) {
                var t = this.__data__,
                    n = V(t, e);
                return n < 0 ? (++this.size, t.push([e, r])) : t[n][1] = r, this
            };
            var z = $(y, "Map"),
                G = function(e) {
                    var r = typeof e;
                    return "string" == r || "number" == r || "symbol" == r || "boolean" == r ? "__proto__" !== e : null === e
                },
                J = function(e, r) {
                    var t = e.__data__;
                    return G(r) ? t["string" == typeof r ? "string" : "hash"] : t.map
                };

            function K(e) {
                var r = -1,
                    t = null == e ? 0 : e.length;
                for (this.clear(); ++r < t;) {
                    var n = e[r];
                    this.set(n[0], n[1])
                }
            }

            function Z(e) {
                var r = -1,
                    t = null == e ? 0 : e.length;
                for (this.__data__ = new K; ++r < t;) this.add(e[r])
            }
            K.prototype.clear = function() {
                this.size = 0, this.__data__ = {
                    hash: new W,
                    map: new(z || M),
                    string: new W
                }
            }, K.prototype.delete = function(e) {
                var r = J(this, e).delete(e);
                return this.size -= r ? 1 : 0, r
            }, K.prototype.get = function(e) {
                return J(this, e).get(e)
            }, K.prototype.has = function(e) {
                return J(this, e).has(e)
            }, K.prototype.set = function(e, r) {
                var t = J(this, e),
                    n = t.size;
                return t.set(e, r), this.size += t.size == n ? 0 : 1, this
            }, Z.prototype.add = Z.prototype.push = function(e) {
                return this.__data__.set(e, "__lodash_hash_undefined__"), this
            }, Z.prototype.has = function(e) {
                return this.__data__.has(e)
            };
            var Y = function(e, r, t, n) {
                    for (var a = e.length, s = t + (n ? 1 : -1); n ? s-- : ++s < a;)
                        if (r(e[s], s, e)) return s;
                    return -1
                },
                X = function(e) {
                    return e != e
                },
                Q = function(e, r, t) {
                    for (var n = t - 1, a = e.length; ++n < a;)
                        if (e[n] === r) return n;
                    return -1
                },
                ee = function(e, r, t) {
                    return r == r ? Q(e, r, t) : Y(e, X, t)
                },
                er = function(e, r) {
                    return !!(null == e ? 0 : e.length) && ee(e, r, 0) > -1
                },
                et = function(e, r, t) {
                    for (var n = -1, a = null == e ? 0 : e.length; ++n < a;)
                        if (t(r, e[n])) return !0;
                    return !1
                },
                en = function(e, r) {
                    for (var t = -1, n = null == e ? 0 : e.length, a = Array(n); ++t < n;) a[t] = r(e[t], t, e);
                    return a
                },
                ea = function(e, r) {
                    return e.has(r)
                },
                es = function(e, r, t, n) {
                    var a = -1,
                        s = er,
                        o = !0,
                        i = e.length,
                        l = [],
                        u = r.length;
                    if (!i) return l;
                    t && (r = en(r, function(e) {
                        return t(e)
                    })), n ? (s = et, o = !1) : r.length >= 200 && (s = ea, o = !1, r = new Z(r));
                    e: for (; ++a < i;) {
                        var c = e[a],
                            p = null == t ? c : t(c);
                        if (c = n || 0 !== c ? c : 0, o && p == p) {
                            for (var g = u; g--;)
                                if (r[g] === p) continue e;
                            l.push(c)
                        } else s(r, p, n) || l.push(c)
                    }
                    return l
                },
                eo = function(e) {
                    return e
                },
                ei = function(e, r, t) {
                    switch (t.length) {
                        case 0:
                            return e.call(r);
                        case 1:
                            return e.call(r, t[0]);
                        case 2:
                            return e.call(r, t[0], t[1]);
                        case 3:
                            return e.call(r, t[0], t[1], t[2])
                    }
                    return e.apply(r, t)
                },
                el = Math.max,
                eu = function() {
                    try {
                        var e = $(Object, "defineProperty");
                        return e({}, "", {}), e
                    } catch (e) {}
                }(),
                ec = Date.now,
                ep = (a = eu ? function(e, r) {
                    return eu(e, "toString", {
                        configurable: !0,
                        enumerable: !1,
                        value: function() {
                            return r
                        },
                        writable: !0
                    })
                } : eo, s = 0, o = 0, function() {
                    var e = ec(),
                        r = 16 - (e - o);
                    if (o = e, r > 0) {
                        if (++s >= 800) return arguments[0]
                    } else s = 0;
                    return a.apply(void 0, arguments)
                }),
                eg = function(e) {
                    var r;
                    return null != e && "number" == typeof(r = e.length) && r > -1 && r % 1 == 0 && r <= 9007199254740991 && !R(e)
                },
                ef = function(e) {
                    return null != e && "object" == typeof e
                },
                eh = ep((l = i = function(e, r) {
                    return ef(e) && eg(e) ? es(e, r) : []
                }, u = el((u = void 0, l.length - 1), 0), function() {
                    for (var e = arguments, r = -1, t = el(e.length - u, 0), n = Array(t); ++r < t;) n[r] = e[u + r];
                    r = -1;
                    for (var a = Array(u + 1); ++r < u;) a[r] = e[r];
                    return a[u] = eo(n), ei(l, this, a)
                }), i + ""),
                ed = Array.isArray,
                em = 1 / 0,
                ey = b ? b.prototype : void 0,
                eb = ey ? ey.toString : void 0,
                ev = function e(r) {
                    if ("string" == typeof r) return r;
                    if (ed(r)) return en(r, e) + "";
                    if ("symbol" == typeof r || ef(r) && "[object Symbol]" == E(r)) return eb ? eb.call(r) : "";
                    var t = r + "";
                    return "0" == t && 1 / r == -em ? "-0" : t
                },
                ew = /\s/,
                eT = function(e) {
                    for (var r = e.length; r-- && ew.test(e.charAt(r)););
                    return r
                },
                eA = /^\s+/,
                eq = function(e, r, t) {
                    var n = -1,
                        a = e.length;
                    r < 0 && (r = -r > a ? 0 : a + r), (t = t > a ? a : t) < 0 && (t += a), a = r > t ? 0 : t - r >>> 0, r >>>= 0;
                    for (var s = Array(a); ++n < a;) s[n] = e[n + r];
                    return s
                },
                eO = function(e, r, t) {
                    var n = e.length;
                    return t = void 0 === t ? n : t, !r && t >= n ? e : eq(e, r, t)
                },
                ek = function(e, r) {
                    for (var t = e.length; t-- && ee(r, e[t], 0) > -1;);
                    return t
                },
                eE = function(e, r) {
                    for (var t = -1, n = e.length; ++t < n && ee(r, e[t], 0) > -1;);
                    return t
                },
                eS = RegExp("[\\u200d\ud800-\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]"),
                eR = "\ud800-\udfff",
                ex = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
                eD = "\ud83c[\udffb-\udfff]",
                eN = "[^" + eR + "]",
                e_ = "(?:\ud83c[\udde6-\uddff]){2}",
                eL = "[\ud800-\udbff][\udc00-\udfff]",
                eC = "(?:" + ex + "|" + eD + ")?",
                ej = "[\\ufe0e\\ufe0f]?",
                eB = "(?:\\u200d(?:" + [eN, e_, eL].join("|") + ")" + ej + eC + ")*",
                eI = RegExp(eD + "(?=" + eD + ")|(?:" + [eN + ex + "?", ex, e_, eL, "[" + eR + "]"].join("|") + ")" + (ej + eC + eB), "g"),
                e$ = function(e) {
                    return eS.test(e) ? e.match(eI) || [] : e.split("")
                },
                eF = function(e, r, t) {
                    if ((e = null == (n = e) ? "" : ev(n)) && (t || void 0 === r)) return (a = e) ? a.slice(0, eT(a) + 1).replace(eA, "") : a;
                    if (!e || !(r = ev(r))) return e;
                    var n, a, s = e$(e),
                        o = e$(r),
                        i = eE(s, o),
                        l = ek(s, o) + 1;
                    return eO(s, i, l).join("")
                },
                eH = function() {
                    return (eH = Object.assign || function(e) {
                        for (var r, t = 1, n = arguments.length; t < n; t++)
                            for (var a in r = arguments[t]) Object.prototype.hasOwnProperty.call(r, a) && (e[a] = r[a]);
                        return e
                    }).apply(this, arguments)
                };

            function eP(e, r) {
                for (var t = {}, n = {}, a = e.split("~~"), s = !1, o = 0; a.length > o; o++) {
                    for (var i = a[o].split("~"), l = 0; l < i.length; l += 2) {
                        var u = i[l],
                            c = i[l + 1],
                            p = "&" + u + ";";
                        t[p] = c, s && (t["&" + u] = c), n[c] = p
                    }
                    s = !0
                }
                return r ? {
                    entities: eH(eH({}, t), r.entities),
                    characters: eH(eH({}, n), r.characters)
                } : {
                    entities: t,
                    characters: n
                }
            }
            var eW = {};
            eW.xml = eP("lt~<~gt~>~quot~\"~apos~'~amp~&"), eW.html4 = eP("apos~'~OElig~Œ~oelig~œ~Scaron~Š~scaron~š~Yuml~Ÿ~circ~ˆ~tilde~˜~ensp~ ~emsp~ ~thinsp~ ~zwnj~‌~zwj~‍~lrm~‎~rlm~‏~ndash~–~mdash~—~lsquo~‘~rsquo~’~sbquo~‚~ldquo~“~rdquo~”~bdquo~„~dagger~†~Dagger~‡~permil~‰~lsaquo~‹~rsaquo~›~euro~€~fnof~ƒ~Alpha~Α~Beta~Β~Gamma~Γ~Delta~Δ~Epsilon~Ε~Zeta~Ζ~Eta~Η~Theta~Θ~Iota~Ι~Kappa~Κ~Lambda~Λ~Mu~Μ~Nu~Ν~Xi~Ξ~Omicron~Ο~Pi~Π~Rho~Ρ~Sigma~Σ~Tau~Τ~Upsilon~Υ~Phi~Φ~Chi~Χ~Psi~Ψ~Omega~Ω~alpha~α~beta~β~gamma~γ~delta~δ~epsilon~ε~zeta~ζ~eta~η~theta~θ~iota~ι~kappa~κ~lambda~λ~mu~μ~nu~ν~xi~ξ~omicron~ο~pi~π~rho~ρ~sigmaf~ς~sigma~σ~tau~τ~upsilon~υ~phi~φ~chi~χ~psi~ψ~omega~ω~thetasym~ϑ~upsih~ϒ~piv~ϖ~bull~•~hellip~…~prime~′~Prime~″~oline~‾~frasl~⁄~weierp~℘~image~ℑ~real~ℜ~trade~™~alefsym~ℵ~larr~←~uarr~↑~rarr~→~darr~↓~harr~↔~crarr~↵~lArr~⇐~uArr~⇑~rArr~⇒~dArr~⇓~hArr~⇔~forall~∀~part~∂~exist~∃~empty~∅~nabla~∇~isin~∈~notin~∉~ni~∋~prod~∏~sum~∑~minus~−~lowast~∗~radic~√~prop~∝~infin~∞~ang~∠~and~∧~or~∨~cap~∩~cup~∪~int~∫~there4~∴~sim~∼~cong~≅~asymp~≈~ne~≠~equiv~≡~le~≤~ge~≥~sub~⊂~sup~⊃~nsub~⊄~sube~⊆~supe~⊇~oplus~⊕~otimes~⊗~perp~⊥~sdot~⋅~lceil~⌈~rceil~⌉~lfloor~⌊~rfloor~⌋~lang~〈~rang~〉~loz~◊~spades~♠~clubs~♣~hearts~♥~diams~♦~~nbsp~\xa0~iexcl~\xa1~cent~\xa2~pound~\xa3~curren~\xa4~yen~\xa5~brvbar~\xa6~sect~\xa7~uml~\xa8~copy~\xa9~ordf~\xaa~laquo~\xab~not~\xac~shy~\xad~reg~\xae~macr~\xaf~deg~\xb0~plusmn~\xb1~sup2~\xb2~sup3~\xb3~acute~\xb4~micro~\xb5~para~\xb6~middot~\xb7~cedil~\xb8~sup1~\xb9~ordm~\xba~raquo~\xbb~frac14~\xbc~frac12~\xbd~frac34~\xbe~iquest~\xbf~Agrave~\xc0~Aacute~\xc1~Acirc~\xc2~Atilde~\xc3~Auml~\xc4~Aring~\xc5~AElig~\xc6~Ccedil~\xc7~Egrave~\xc8~Eacute~\xc9~Ecirc~\xca~Euml~\xcb~Igrave~\xcc~Iacute~\xcd~Icirc~\xce~Iuml~\xcf~ETH~\xd0~Ntilde~\xd1~Ograve~\xd2~Oacute~\xd3~Ocirc~\xd4~Otilde~\xd5~Ouml~\xd6~times~\xd7~Oslash~\xd8~Ugrave~\xd9~Uacute~\xda~Ucirc~\xdb~Uuml~\xdc~Yacute~\xdd~THORN~\xde~szlig~\xdf~agrave~\xe0~aacute~\xe1~acirc~\xe2~atilde~\xe3~auml~\xe4~aring~\xe5~aelig~\xe6~ccedil~\xe7~egrave~\xe8~eacute~\xe9~ecirc~\xea~euml~\xeb~igrave~\xec~iacute~\xed~icirc~\xee~iuml~\xef~eth~\xf0~ntilde~\xf1~ograve~\xf2~oacute~\xf3~ocirc~\xf4~otilde~\xf5~ouml~\xf6~divide~\xf7~oslash~\xf8~ugrave~\xf9~uacute~\xfa~ucirc~\xfb~uuml~\xfc~yacute~\xfd~thorn~\xfe~yuml~\xff~quot~\"~amp~&~lt~<~gt~>"), eW.html5 = eP('Abreve~Ă~Acy~А~Afr~\uD835\uDD04~Amacr~Ā~And~⩓~Aogon~Ą~Aopf~\uD835\uDD38~ApplyFunction~⁡~Ascr~\uD835\uDC9C~Assign~≔~Backslash~∖~Barv~⫧~Barwed~⌆~Bcy~Б~Because~∵~Bernoullis~ℬ~Bfr~\uD835\uDD05~Bopf~\uD835\uDD39~Breve~˘~Bscr~ℬ~Bumpeq~≎~CHcy~Ч~Cacute~Ć~Cap~⋒~CapitalDifferentialD~ⅅ~Cayleys~ℭ~Ccaron~Č~Ccirc~Ĉ~Cconint~∰~Cdot~Ċ~Cedilla~\xb8~CenterDot~\xb7~Cfr~ℭ~CircleDot~⊙~CircleMinus~⊖~CirclePlus~⊕~CircleTimes~⊗~ClockwiseContourIntegral~∲~CloseCurlyDoubleQuote~”~CloseCurlyQuote~’~Colon~∷~Colone~⩴~Congruent~≡~Conint~∯~ContourIntegral~∮~Copf~ℂ~Coproduct~∐~CounterClockwiseContourIntegral~∳~Cross~⨯~Cscr~\uD835\uDC9E~Cup~⋓~CupCap~≍~DD~ⅅ~DDotrahd~⤑~DJcy~Ђ~DScy~Ѕ~DZcy~Џ~Darr~↡~Dashv~⫤~Dcaron~Ď~Dcy~Д~Del~∇~Dfr~\uD835\uDD07~DiacriticalAcute~\xb4~DiacriticalDot~˙~DiacriticalDoubleAcute~˝~DiacriticalGrave~`~DiacriticalTilde~˜~Diamond~⋄~DifferentialD~ⅆ~Dopf~\uD835\uDD3B~Dot~\xa8~DotDot~⃜~DotEqual~≐~DoubleContourIntegral~∯~DoubleDot~\xa8~DoubleDownArrow~⇓~DoubleLeftArrow~⇐~DoubleLeftRightArrow~⇔~DoubleLeftTee~⫤~DoubleLongLeftArrow~⟸~DoubleLongLeftRightArrow~⟺~DoubleLongRightArrow~⟹~DoubleRightArrow~⇒~DoubleRightTee~⊨~DoubleUpArrow~⇑~DoubleUpDownArrow~⇕~DoubleVerticalBar~∥~DownArrow~↓~DownArrowBar~⤓~DownArrowUpArrow~⇵~DownBreve~̑~DownLeftRightVector~⥐~DownLeftTeeVector~⥞~DownLeftVector~↽~DownLeftVectorBar~⥖~DownRightTeeVector~⥟~DownRightVector~⇁~DownRightVectorBar~⥗~DownTee~⊤~DownTeeArrow~↧~Downarrow~⇓~Dscr~\uD835\uDC9F~Dstrok~Đ~ENG~Ŋ~Ecaron~Ě~Ecy~Э~Edot~Ė~Efr~\uD835\uDD08~Element~∈~Emacr~Ē~EmptySmallSquare~◻~EmptyVerySmallSquare~▫~Eogon~Ę~Eopf~\uD835\uDD3C~Equal~⩵~EqualTilde~≂~Equilibrium~⇌~Escr~ℰ~Esim~⩳~Exists~∃~ExponentialE~ⅇ~Fcy~Ф~Ffr~\uD835\uDD09~FilledSmallSquare~◼~FilledVerySmallSquare~▪~Fopf~\uD835\uDD3D~ForAll~∀~Fouriertrf~ℱ~Fscr~ℱ~GJcy~Ѓ~Gammad~Ϝ~Gbreve~Ğ~Gcedil~Ģ~Gcirc~Ĝ~Gcy~Г~Gdot~Ġ~Gfr~\uD835\uDD0A~Gg~⋙~Gopf~\uD835\uDD3E~GreaterEqual~≥~GreaterEqualLess~⋛~GreaterFullEqual~≧~GreaterGreater~⪢~GreaterLess~≷~GreaterSlantEqual~⩾~GreaterTilde~≳~Gscr~\uD835\uDCA2~Gt~≫~HARDcy~Ъ~Hacek~ˇ~Hat~^~Hcirc~Ĥ~Hfr~ℌ~HilbertSpace~ℋ~Hopf~ℍ~HorizontalLine~─~Hscr~ℋ~Hstrok~Ħ~HumpDownHump~≎~HumpEqual~≏~IEcy~Е~IJlig~Ĳ~IOcy~Ё~Icy~И~Idot~İ~Ifr~ℑ~Im~ℑ~Imacr~Ī~ImaginaryI~ⅈ~Implies~⇒~Int~∬~Integral~∫~Intersection~⋂~InvisibleComma~⁣~InvisibleTimes~⁢~Iogon~Į~Iopf~\uD835\uDD40~Iscr~ℐ~Itilde~Ĩ~Iukcy~І~Jcirc~Ĵ~Jcy~Й~Jfr~\uD835\uDD0D~Jopf~\uD835\uDD41~Jscr~\uD835\uDCA5~Jsercy~Ј~Jukcy~Є~KHcy~Х~KJcy~Ќ~Kcedil~Ķ~Kcy~К~Kfr~\uD835\uDD0E~Kopf~\uD835\uDD42~Kscr~\uD835\uDCA6~LJcy~Љ~Lacute~Ĺ~Lang~⟪~Laplacetrf~ℒ~Larr~↞~Lcaron~Ľ~Lcedil~Ļ~Lcy~Л~LeftAngleBracket~⟨~LeftArrow~←~LeftArrowBar~⇤~LeftArrowRightArrow~⇆~LeftCeiling~⌈~LeftDoubleBracket~⟦~LeftDownTeeVector~⥡~LeftDownVector~⇃~LeftDownVectorBar~⥙~LeftFloor~⌊~LeftRightArrow~↔~LeftRightVector~⥎~LeftTee~⊣~LeftTeeArrow~↤~LeftTeeVector~⥚~LeftTriangle~⊲~LeftTriangleBar~⧏~LeftTriangleEqual~⊴~LeftUpDownVector~⥑~LeftUpTeeVector~⥠~LeftUpVector~↿~LeftUpVectorBar~⥘~LeftVector~↼~LeftVectorBar~⥒~Leftarrow~⇐~Leftrightarrow~⇔~LessEqualGreater~⋚~LessFullEqual~≦~LessGreater~≶~LessLess~⪡~LessSlantEqual~⩽~LessTilde~≲~Lfr~\uD835\uDD0F~Ll~⋘~Lleftarrow~⇚~Lmidot~Ŀ~LongLeftArrow~⟵~LongLeftRightArrow~⟷~LongRightArrow~⟶~Longleftarrow~⟸~Longleftrightarrow~⟺~Longrightarrow~⟹~Lopf~\uD835\uDD43~LowerLeftArrow~↙~LowerRightArrow~↘~Lscr~ℒ~Lsh~↰~Lstrok~Ł~Lt~≪~Map~⤅~Mcy~М~MediumSpace~ ~Mellintrf~ℳ~Mfr~\uD835\uDD10~MinusPlus~∓~Mopf~\uD835\uDD44~Mscr~ℳ~NJcy~Њ~Nacute~Ń~Ncaron~Ň~Ncedil~Ņ~Ncy~Н~NegativeMediumSpace~​~NegativeThickSpace~​~NegativeThinSpace~​~NegativeVeryThinSpace~​~NestedGreaterGreater~≫~NestedLessLess~≪~NewLine~\n~Nfr~\uD835\uDD11~NoBreak~⁠~NonBreakingSpace~\xa0~Nopf~ℕ~Not~⫬~NotCongruent~≢~NotCupCap~≭~NotDoubleVerticalBar~∦~NotElement~∉~NotEqual~≠~NotEqualTilde~≂̸~NotExists~∄~NotGreater~≯~NotGreaterEqual~≱~NotGreaterFullEqual~≧̸~NotGreaterGreater~≫̸~NotGreaterLess~≹~NotGreaterSlantEqual~⩾̸~NotGreaterTilde~≵~NotHumpDownHump~≎̸~NotHumpEqual~≏̸~NotLeftTriangle~⋪~NotLeftTriangleBar~⧏̸~NotLeftTriangleEqual~⋬~NotLess~≮~NotLessEqual~≰~NotLessGreater~≸~NotLessLess~≪̸~NotLessSlantEqual~⩽̸~NotLessTilde~≴~NotNestedGreaterGreater~⪢̸~NotNestedLessLess~⪡̸~NotPrecedes~⊀~NotPrecedesEqual~⪯̸~NotPrecedesSlantEqual~⋠~NotReverseElement~∌~NotRightTriangle~⋫~NotRightTriangleBar~⧐̸~NotRightTriangleEqual~⋭~NotSquareSubset~⊏̸~NotSquareSubsetEqual~⋢~NotSquareSuperset~⊐̸~NotSquareSupersetEqual~⋣~NotSubset~⊂⃒~NotSubsetEqual~⊈~NotSucceeds~⊁~NotSucceedsEqual~⪰̸~NotSucceedsSlantEqual~⋡~NotSucceedsTilde~≿̸~NotSuperset~⊃⃒~NotSupersetEqual~⊉~NotTilde~≁~NotTildeEqual~≄~NotTildeFullEqual~≇~NotTildeTilde~≉~NotVerticalBar~∤~Nscr~\uD835\uDCA9~Ocy~О~Odblac~Ő~Ofr~\uD835\uDD12~Omacr~Ō~Oopf~\uD835\uDD46~OpenCurlyDoubleQuote~“~OpenCurlyQuote~‘~Or~⩔~Oscr~\uD835\uDCAA~Otimes~⨷~OverBar~‾~OverBrace~⏞~OverBracket~⎴~OverParenthesis~⏜~PartialD~∂~Pcy~П~Pfr~\uD835\uDD13~PlusMinus~\xb1~Poincareplane~ℌ~Popf~ℙ~Pr~⪻~Precedes~≺~PrecedesEqual~⪯~PrecedesSlantEqual~≼~PrecedesTilde~≾~Product~∏~Proportion~∷~Proportional~∝~Pscr~\uD835\uDCAB~Qfr~\uD835\uDD14~Qopf~ℚ~Qscr~\uD835\uDCAC~RBarr~⤐~Racute~Ŕ~Rang~⟫~Rarr~↠~Rarrtl~⤖~Rcaron~Ř~Rcedil~Ŗ~Rcy~Р~Re~ℜ~ReverseElement~∋~ReverseEquilibrium~⇋~ReverseUpEquilibrium~⥯~Rfr~ℜ~RightAngleBracket~⟩~RightArrow~→~RightArrowBar~⇥~RightArrowLeftArrow~⇄~RightCeiling~⌉~RightDoubleBracket~⟧~RightDownTeeVector~⥝~RightDownVector~⇂~RightDownVectorBar~⥕~RightFloor~⌋~RightTee~⊢~RightTeeArrow~↦~RightTeeVector~⥛~RightTriangle~⊳~RightTriangleBar~⧐~RightTriangleEqual~⊵~RightUpDownVector~⥏~RightUpTeeVector~⥜~RightUpVector~↾~RightUpVectorBar~⥔~RightVector~⇀~RightVectorBar~⥓~Rightarrow~⇒~Ropf~ℝ~RoundImplies~⥰~Rrightarrow~⇛~Rscr~ℛ~Rsh~↱~RuleDelayed~⧴~SHCHcy~Щ~SHcy~Ш~SOFTcy~Ь~Sacute~Ś~Sc~⪼~Scedil~Ş~Scirc~Ŝ~Scy~С~Sfr~\uD835\uDD16~ShortDownArrow~↓~ShortLeftArrow~←~ShortRightArrow~→~ShortUpArrow~↑~SmallCircle~∘~Sopf~\uD835\uDD4A~Sqrt~√~Square~□~SquareIntersection~⊓~SquareSubset~⊏~SquareSubsetEqual~⊑~SquareSuperset~⊐~SquareSupersetEqual~⊒~SquareUnion~⊔~Sscr~\uD835\uDCAE~Star~⋆~Sub~⋐~Subset~⋐~SubsetEqual~⊆~Succeeds~≻~SucceedsEqual~⪰~SucceedsSlantEqual~≽~SucceedsTilde~≿~SuchThat~∋~Sum~∑~Sup~⋑~Superset~⊃~SupersetEqual~⊇~Supset~⋑~TRADE~™~TSHcy~Ћ~TScy~Ц~Tab~	~Tcaron~Ť~Tcedil~Ţ~Tcy~Т~Tfr~\uD835\uDD17~Therefore~∴~ThickSpace~  ~ThinSpace~ ~Tilde~∼~TildeEqual~≃~TildeFullEqual~≅~TildeTilde~≈~Topf~\uD835\uDD4B~TripleDot~⃛~Tscr~\uD835\uDCAF~Tstrok~Ŧ~Uarr~↟~Uarrocir~⥉~Ubrcy~Ў~Ubreve~Ŭ~Ucy~У~Udblac~Ű~Ufr~\uD835\uDD18~Umacr~Ū~UnderBar~_~UnderBrace~⏟~UnderBracket~⎵~UnderParenthesis~⏝~Union~⋃~UnionPlus~⊎~Uogon~Ų~Uopf~\uD835\uDD4C~UpArrow~↑~UpArrowBar~⤒~UpArrowDownArrow~⇅~UpDownArrow~↕~UpEquilibrium~⥮~UpTee~⊥~UpTeeArrow~↥~Uparrow~⇑~Updownarrow~⇕~UpperLeftArrow~↖~UpperRightArrow~↗~Upsi~ϒ~Uring~Ů~Uscr~\uD835\uDCB0~Utilde~Ũ~VDash~⊫~Vbar~⫫~Vcy~В~Vdash~⊩~Vdashl~⫦~Vee~⋁~Verbar~‖~Vert~‖~VerticalBar~∣~VerticalLine~|~VerticalSeparator~❘~VerticalTilde~≀~VeryThinSpace~ ~Vfr~\uD835\uDD19~Vopf~\uD835\uDD4D~Vscr~\uD835\uDCB1~Vvdash~⊪~Wcirc~Ŵ~Wedge~⋀~Wfr~\uD835\uDD1A~Wopf~\uD835\uDD4E~Wscr~\uD835\uDCB2~Xfr~\uD835\uDD1B~Xopf~\uD835\uDD4F~Xscr~\uD835\uDCB3~YAcy~Я~YIcy~Ї~YUcy~Ю~Ycirc~Ŷ~Ycy~Ы~Yfr~\uD835\uDD1C~Yopf~\uD835\uDD50~Yscr~\uD835\uDCB4~ZHcy~Ж~Zacute~Ź~Zcaron~Ž~Zcy~З~Zdot~Ż~ZeroWidthSpace~​~Zfr~ℨ~Zopf~ℤ~Zscr~\uD835\uDCB5~abreve~ă~ac~∾~acE~∾̳~acd~∿~acy~а~af~⁡~afr~\uD835\uDD1E~aleph~ℵ~amacr~ā~amalg~⨿~andand~⩕~andd~⩜~andslope~⩘~andv~⩚~ange~⦤~angle~∠~angmsd~∡~angmsdaa~⦨~angmsdab~⦩~angmsdac~⦪~angmsdad~⦫~angmsdae~⦬~angmsdaf~⦭~angmsdag~⦮~angmsdah~⦯~angrt~∟~angrtvb~⊾~angrtvbd~⦝~angsph~∢~angst~\xc5~angzarr~⍼~aogon~ą~aopf~\uD835\uDD52~ap~≈~apE~⩰~apacir~⩯~ape~≊~apid~≋~approx~≈~approxeq~≊~ascr~\uD835\uDCB6~ast~*~asympeq~≍~awconint~∳~awint~⨑~bNot~⫭~backcong~≌~backepsilon~϶~backprime~‵~backsim~∽~backsimeq~⋍~barvee~⊽~barwed~⌅~barwedge~⌅~bbrk~⎵~bbrktbrk~⎶~bcong~≌~bcy~б~becaus~∵~because~∵~bemptyv~⦰~bepsi~϶~bernou~ℬ~beth~ℶ~between~≬~bfr~\uD835\uDD1F~bigcap~⋂~bigcirc~◯~bigcup~⋃~bigodot~⨀~bigoplus~⨁~bigotimes~⨂~bigsqcup~⨆~bigstar~★~bigtriangledown~▽~bigtriangleup~△~biguplus~⨄~bigvee~⋁~bigwedge~⋀~bkarow~⤍~blacklozenge~⧫~blacksquare~▪~blacktriangle~▴~blacktriangledown~▾~blacktriangleleft~◂~blacktriangleright~▸~blank~␣~blk12~▒~blk14~░~blk34~▓~block~█~bne~=⃥~bnequiv~≡⃥~bnot~⌐~bopf~\uD835\uDD53~bot~⊥~bottom~⊥~bowtie~⋈~boxDL~╗~boxDR~╔~boxDl~╖~boxDr~╓~boxH~═~boxHD~╦~boxHU~╩~boxHd~╤~boxHu~╧~boxUL~╝~boxUR~╚~boxUl~╜~boxUr~╙~boxV~║~boxVH~╬~boxVL~╣~boxVR~╠~boxVh~╫~boxVl~╢~boxVr~╟~boxbox~⧉~boxdL~╕~boxdR~╒~boxdl~┐~boxdr~┌~boxh~─~boxhD~╥~boxhU~╨~boxhd~┬~boxhu~┴~boxminus~⊟~boxplus~⊞~boxtimes~⊠~boxuL~╛~boxuR~╘~boxul~┘~boxur~└~boxv~│~boxvH~╪~boxvL~╡~boxvR~╞~boxvh~┼~boxvl~┤~boxvr~├~bprime~‵~breve~˘~bscr~\uD835\uDCB7~bsemi~⁏~bsim~∽~bsime~⋍~bsol~\\~bsolb~⧅~bsolhsub~⟈~bullet~•~bump~≎~bumpE~⪮~bumpe~≏~bumpeq~≏~cacute~ć~capand~⩄~capbrcup~⩉~capcap~⩋~capcup~⩇~capdot~⩀~caps~∩︀~caret~⁁~caron~ˇ~ccaps~⩍~ccaron~č~ccirc~ĉ~ccups~⩌~ccupssm~⩐~cdot~ċ~cemptyv~⦲~centerdot~\xb7~cfr~\uD835\uDD20~chcy~ч~check~✓~checkmark~✓~cir~○~cirE~⧃~circeq~≗~circlearrowleft~↺~circlearrowright~↻~circledR~\xae~circledS~Ⓢ~circledast~⊛~circledcirc~⊚~circleddash~⊝~cire~≗~cirfnint~⨐~cirmid~⫯~cirscir~⧂~clubsuit~♣~colon~:~colone~≔~coloneq~≔~comma~,~commat~@~comp~∁~compfn~∘~complement~∁~complexes~ℂ~congdot~⩭~conint~∮~copf~\uD835\uDD54~coprod~∐~copysr~℗~cross~✗~cscr~\uD835\uDCB8~csub~⫏~csube~⫑~csup~⫐~csupe~⫒~ctdot~⋯~cudarrl~⤸~cudarrr~⤵~cuepr~⋞~cuesc~⋟~cularr~↶~cularrp~⤽~cupbrcap~⩈~cupcap~⩆~cupcup~⩊~cupdot~⊍~cupor~⩅~cups~∪︀~curarr~↷~curarrm~⤼~curlyeqprec~⋞~curlyeqsucc~⋟~curlyvee~⋎~curlywedge~⋏~curvearrowleft~↶~curvearrowright~↷~cuvee~⋎~cuwed~⋏~cwconint~∲~cwint~∱~cylcty~⌭~dHar~⥥~daleth~ℸ~dash~‐~dashv~⊣~dbkarow~⤏~dblac~˝~dcaron~ď~dcy~д~dd~ⅆ~ddagger~‡~ddarr~⇊~ddotseq~⩷~demptyv~⦱~dfisht~⥿~dfr~\uD835\uDD21~dharl~⇃~dharr~⇂~diam~⋄~diamond~⋄~diamondsuit~♦~die~\xa8~digamma~ϝ~disin~⋲~div~\xf7~divideontimes~⋇~divonx~⋇~djcy~ђ~dlcorn~⌞~dlcrop~⌍~dollar~$~dopf~\uD835\uDD55~dot~˙~doteq~≐~doteqdot~≑~dotminus~∸~dotplus~∔~dotsquare~⊡~doublebarwedge~⌆~downarrow~↓~downdownarrows~⇊~downharpoonleft~⇃~downharpoonright~⇂~drbkarow~⤐~drcorn~⌟~drcrop~⌌~dscr~\uD835\uDCB9~dscy~ѕ~dsol~⧶~dstrok~đ~dtdot~⋱~dtri~▿~dtrif~▾~duarr~⇵~duhar~⥯~dwangle~⦦~dzcy~џ~dzigrarr~⟿~eDDot~⩷~eDot~≑~easter~⩮~ecaron~ě~ecir~≖~ecolon~≕~ecy~э~edot~ė~ee~ⅇ~efDot~≒~efr~\uD835\uDD22~eg~⪚~egs~⪖~egsdot~⪘~el~⪙~elinters~⏧~ell~ℓ~els~⪕~elsdot~⪗~emacr~ē~emptyset~∅~emptyv~∅~emsp13~ ~emsp14~ ~eng~ŋ~eogon~ę~eopf~\uD835\uDD56~epar~⋕~eparsl~⧣~eplus~⩱~epsi~ε~epsiv~ϵ~eqcirc~≖~eqcolon~≕~eqsim~≂~eqslantgtr~⪖~eqslantless~⪕~equals~=~equest~≟~equivDD~⩸~eqvparsl~⧥~erDot~≓~erarr~⥱~escr~ℯ~esdot~≐~esim~≂~excl~!~expectation~ℰ~exponentiale~ⅇ~fallingdotseq~≒~fcy~ф~female~♀~ffilig~ﬃ~fflig~ﬀ~ffllig~ﬄ~ffr~\uD835\uDD23~filig~ﬁ~fjlig~fj~flat~♭~fllig~ﬂ~fltns~▱~fopf~\uD835\uDD57~fork~⋔~forkv~⫙~fpartint~⨍~frac13~⅓~frac15~⅕~frac16~⅙~frac18~⅛~frac23~⅔~frac25~⅖~frac35~⅗~frac38~⅜~frac45~⅘~frac56~⅚~frac58~⅝~frac78~⅞~frown~⌢~fscr~\uD835\uDCBB~gE~≧~gEl~⪌~gacute~ǵ~gammad~ϝ~gap~⪆~gbreve~ğ~gcirc~ĝ~gcy~г~gdot~ġ~gel~⋛~geq~≥~geqq~≧~geqslant~⩾~ges~⩾~gescc~⪩~gesdot~⪀~gesdoto~⪂~gesdotol~⪄~gesl~⋛︀~gesles~⪔~gfr~\uD835\uDD24~gg~≫~ggg~⋙~gimel~ℷ~gjcy~ѓ~gl~≷~glE~⪒~gla~⪥~glj~⪤~gnE~≩~gnap~⪊~gnapprox~⪊~gne~⪈~gneq~⪈~gneqq~≩~gnsim~⋧~gopf~\uD835\uDD58~grave~`~gscr~ℊ~gsim~≳~gsime~⪎~gsiml~⪐~gtcc~⪧~gtcir~⩺~gtdot~⋗~gtlPar~⦕~gtquest~⩼~gtrapprox~⪆~gtrarr~⥸~gtrdot~⋗~gtreqless~⋛~gtreqqless~⪌~gtrless~≷~gtrsim~≳~gvertneqq~≩︀~gvnE~≩︀~hairsp~ ~half~\xbd~hamilt~ℋ~hardcy~ъ~harrcir~⥈~harrw~↭~hbar~ℏ~hcirc~ĥ~heartsuit~♥~hercon~⊹~hfr~\uD835\uDD25~hksearow~⤥~hkswarow~⤦~hoarr~⇿~homtht~∻~hookleftarrow~↩~hookrightarrow~↪~hopf~\uD835\uDD59~horbar~―~hscr~\uD835\uDCBD~hslash~ℏ~hstrok~ħ~hybull~⁃~hyphen~‐~ic~⁣~icy~и~iecy~е~iff~⇔~ifr~\uD835\uDD26~ii~ⅈ~iiiint~⨌~iiint~∭~iinfin~⧜~iiota~℩~ijlig~ĳ~imacr~ī~imagline~ℐ~imagpart~ℑ~imath~ı~imof~⊷~imped~Ƶ~in~∈~incare~℅~infintie~⧝~inodot~ı~intcal~⊺~integers~ℤ~intercal~⊺~intlarhk~⨗~intprod~⨼~iocy~ё~iogon~į~iopf~\uD835\uDD5A~iprod~⨼~iscr~\uD835\uDCBE~isinE~⋹~isindot~⋵~isins~⋴~isinsv~⋳~isinv~∈~it~⁢~itilde~ĩ~iukcy~і~jcirc~ĵ~jcy~й~jfr~\uD835\uDD27~jmath~ȷ~jopf~\uD835\uDD5B~jscr~\uD835\uDCBF~jsercy~ј~jukcy~є~kappav~ϰ~kcedil~ķ~kcy~к~kfr~\uD835\uDD28~kgreen~ĸ~khcy~х~kjcy~ќ~kopf~\uD835\uDD5C~kscr~\uD835\uDCC0~lAarr~⇚~lAtail~⤛~lBarr~⤎~lE~≦~lEg~⪋~lHar~⥢~lacute~ĺ~laemptyv~⦴~lagran~ℒ~langd~⦑~langle~⟨~lap~⪅~larrb~⇤~larrbfs~⤟~larrfs~⤝~larrhk~↩~larrlp~↫~larrpl~⤹~larrsim~⥳~larrtl~↢~lat~⪫~latail~⤙~late~⪭~lates~⪭︀~lbarr~⤌~lbbrk~❲~lbrace~{~lbrack~[~lbrke~⦋~lbrksld~⦏~lbrkslu~⦍~lcaron~ľ~lcedil~ļ~lcub~{~lcy~л~ldca~⤶~ldquor~„~ldrdhar~⥧~ldrushar~⥋~ldsh~↲~leftarrow~←~leftarrowtail~↢~leftharpoondown~↽~leftharpoonup~↼~leftleftarrows~⇇~leftrightarrow~↔~leftrightarrows~⇆~leftrightharpoons~⇋~leftrightsquigarrow~↭~leftthreetimes~⋋~leg~⋚~leq~≤~leqq~≦~leqslant~⩽~les~⩽~lescc~⪨~lesdot~⩿~lesdoto~⪁~lesdotor~⪃~lesg~⋚︀~lesges~⪓~lessapprox~⪅~lessdot~⋖~lesseqgtr~⋚~lesseqqgtr~⪋~lessgtr~≶~lesssim~≲~lfisht~⥼~lfr~\uD835\uDD29~lg~≶~lgE~⪑~lhard~↽~lharu~↼~lharul~⥪~lhblk~▄~ljcy~љ~ll~≪~llarr~⇇~llcorner~⌞~llhard~⥫~lltri~◺~lmidot~ŀ~lmoust~⎰~lmoustache~⎰~lnE~≨~lnap~⪉~lnapprox~⪉~lne~⪇~lneq~⪇~lneqq~≨~lnsim~⋦~loang~⟬~loarr~⇽~lobrk~⟦~longleftarrow~⟵~longleftrightarrow~⟷~longmapsto~⟼~longrightarrow~⟶~looparrowleft~↫~looparrowright~↬~lopar~⦅~lopf~\uD835\uDD5D~loplus~⨭~lotimes~⨴~lowbar~_~lozenge~◊~lozf~⧫~lpar~(~lparlt~⦓~lrarr~⇆~lrcorner~⌟~lrhar~⇋~lrhard~⥭~lrtri~⊿~lscr~\uD835\uDCC1~lsh~↰~lsim~≲~lsime~⪍~lsimg~⪏~lsqb~[~lsquor~‚~lstrok~ł~ltcc~⪦~ltcir~⩹~ltdot~⋖~lthree~⋋~ltimes~⋉~ltlarr~⥶~ltquest~⩻~ltrPar~⦖~ltri~◃~ltrie~⊴~ltrif~◂~lurdshar~⥊~luruhar~⥦~lvertneqq~≨︀~lvnE~≨︀~mDDot~∺~male~♂~malt~✠~maltese~✠~map~↦~mapsto~↦~mapstodown~↧~mapstoleft~↤~mapstoup~↥~marker~▮~mcomma~⨩~mcy~м~measuredangle~∡~mfr~\uD835\uDD2A~mho~℧~mid~∣~midast~*~midcir~⫰~minusb~⊟~minusd~∸~minusdu~⨪~mlcp~⫛~mldr~…~mnplus~∓~models~⊧~mopf~\uD835\uDD5E~mp~∓~mscr~\uD835\uDCC2~mstpos~∾~multimap~⊸~mumap~⊸~nGg~⋙̸~nGt~≫⃒~nGtv~≫̸~nLeftarrow~⇍~nLeftrightarrow~⇎~nLl~⋘̸~nLt~≪⃒~nLtv~≪̸~nRightarrow~⇏~nVDash~⊯~nVdash~⊮~nacute~ń~nang~∠⃒~nap~≉~napE~⩰̸~napid~≋̸~napos~ŉ~napprox~≉~natur~♮~natural~♮~naturals~ℕ~nbump~≎̸~nbumpe~≏̸~ncap~⩃~ncaron~ň~ncedil~ņ~ncong~≇~ncongdot~⩭̸~ncup~⩂~ncy~н~neArr~⇗~nearhk~⤤~nearr~↗~nearrow~↗~nedot~≐̸~nequiv~≢~nesear~⤨~nesim~≂̸~nexist~∄~nexists~∄~nfr~\uD835\uDD2B~ngE~≧̸~nge~≱~ngeq~≱~ngeqq~≧̸~ngeqslant~⩾̸~nges~⩾̸~ngsim~≵~ngt~≯~ngtr~≯~nhArr~⇎~nharr~↮~nhpar~⫲~nis~⋼~nisd~⋺~niv~∋~njcy~њ~nlArr~⇍~nlE~≦̸~nlarr~↚~nldr~‥~nle~≰~nleftarrow~↚~nleftrightarrow~↮~nleq~≰~nleqq~≦̸~nleqslant~⩽̸~nles~⩽̸~nless~≮~nlsim~≴~nlt~≮~nltri~⋪~nltrie~⋬~nmid~∤~nopf~\uD835\uDD5F~notinE~⋹̸~notindot~⋵̸~notinva~∉~notinvb~⋷~notinvc~⋶~notni~∌~notniva~∌~notnivb~⋾~notnivc~⋽~npar~∦~nparallel~∦~nparsl~⫽⃥~npart~∂̸~npolint~⨔~npr~⊀~nprcue~⋠~npre~⪯̸~nprec~⊀~npreceq~⪯̸~nrArr~⇏~nrarr~↛~nrarrc~⤳̸~nrarrw~↝̸~nrightarrow~↛~nrtri~⋫~nrtrie~⋭~nsc~⊁~nsccue~⋡~nsce~⪰̸~nscr~\uD835\uDCC3~nshortmid~∤~nshortparallel~∦~nsim~≁~nsime~≄~nsimeq~≄~nsmid~∤~nspar~∦~nsqsube~⋢~nsqsupe~⋣~nsubE~⫅̸~nsube~⊈~nsubset~⊂⃒~nsubseteq~⊈~nsubseteqq~⫅̸~nsucc~⊁~nsucceq~⪰̸~nsup~⊅~nsupE~⫆̸~nsupe~⊉~nsupset~⊃⃒~nsupseteq~⊉~nsupseteqq~⫆̸~ntgl~≹~ntlg~≸~ntriangleleft~⋪~ntrianglelefteq~⋬~ntriangleright~⋫~ntrianglerighteq~⋭~num~#~numero~№~numsp~ ~nvDash~⊭~nvHarr~⤄~nvap~≍⃒~nvdash~⊬~nvge~≥⃒~nvgt~>⃒~nvinfin~⧞~nvlArr~⤂~nvle~≤⃒~nvlt~<⃒~nvltrie~⊴⃒~nvrArr~⤃~nvrtrie~⊵⃒~nvsim~∼⃒~nwArr~⇖~nwarhk~⤣~nwarr~↖~nwarrow~↖~nwnear~⤧~oS~Ⓢ~oast~⊛~ocir~⊚~ocy~о~odash~⊝~odblac~ő~odiv~⨸~odot~⊙~odsold~⦼~ofcir~⦿~ofr~\uD835\uDD2C~ogon~˛~ogt~⧁~ohbar~⦵~ohm~Ω~oint~∮~olarr~↺~olcir~⦾~olcross~⦻~olt~⧀~omacr~ō~omid~⦶~ominus~⊖~oopf~\uD835\uDD60~opar~⦷~operp~⦹~orarr~↻~ord~⩝~order~ℴ~orderof~ℴ~origof~⊶~oror~⩖~orslope~⩗~orv~⩛~oscr~ℴ~osol~⊘~otimesas~⨶~ovbar~⌽~par~∥~parallel~∥~parsim~⫳~parsl~⫽~pcy~п~percnt~%~period~.~pertenk~‱~pfr~\uD835\uDD2D~phiv~ϕ~phmmat~ℳ~phone~☎~pitchfork~⋔~planck~ℏ~planckh~ℎ~plankv~ℏ~plus~+~plusacir~⨣~plusb~⊞~pluscir~⨢~plusdo~∔~plusdu~⨥~pluse~⩲~plussim~⨦~plustwo~⨧~pm~\xb1~pointint~⨕~popf~\uD835\uDD61~pr~≺~prE~⪳~prap~⪷~prcue~≼~pre~⪯~prec~≺~precapprox~⪷~preccurlyeq~≼~preceq~⪯~precnapprox~⪹~precneqq~⪵~precnsim~⋨~precsim~≾~primes~ℙ~prnE~⪵~prnap~⪹~prnsim~⋨~profalar~⌮~profline~⌒~profsurf~⌓~propto~∝~prsim~≾~prurel~⊰~pscr~\uD835\uDCC5~puncsp~ ~qfr~\uD835\uDD2E~qint~⨌~qopf~\uD835\uDD62~qprime~⁗~qscr~\uD835\uDCC6~quaternions~ℍ~quatint~⨖~quest~?~questeq~≟~rAarr~⇛~rAtail~⤜~rBarr~⤏~rHar~⥤~race~∽̱~racute~ŕ~raemptyv~⦳~rangd~⦒~range~⦥~rangle~⟩~rarrap~⥵~rarrb~⇥~rarrbfs~⤠~rarrc~⤳~rarrfs~⤞~rarrhk~↪~rarrlp~↬~rarrpl~⥅~rarrsim~⥴~rarrtl~↣~rarrw~↝~ratail~⤚~ratio~∶~rationals~ℚ~rbarr~⤍~rbbrk~❳~rbrace~}~rbrack~]~rbrke~⦌~rbrksld~⦎~rbrkslu~⦐~rcaron~ř~rcedil~ŗ~rcub~}~rcy~р~rdca~⤷~rdldhar~⥩~rdquor~”~rdsh~↳~realine~ℛ~realpart~ℜ~reals~ℝ~rect~▭~rfisht~⥽~rfr~\uD835\uDD2F~rhard~⇁~rharu~⇀~rharul~⥬~rhov~ϱ~rightarrow~→~rightarrowtail~↣~rightharpoondown~⇁~rightharpoonup~⇀~rightleftarrows~⇄~rightleftharpoons~⇌~rightrightarrows~⇉~rightsquigarrow~↝~rightthreetimes~⋌~ring~˚~risingdotseq~≓~rlarr~⇄~rlhar~⇌~rmoust~⎱~rmoustache~⎱~rnmid~⫮~roang~⟭~roarr~⇾~robrk~⟧~ropar~⦆~ropf~\uD835\uDD63~roplus~⨮~rotimes~⨵~rpar~)~rpargt~⦔~rppolint~⨒~rrarr~⇉~rscr~\uD835\uDCC7~rsh~↱~rsqb~]~rsquor~’~rthree~⋌~rtimes~⋊~rtri~▹~rtrie~⊵~rtrif~▸~rtriltri~⧎~ruluhar~⥨~rx~℞~sacute~ś~sc~≻~scE~⪴~scap~⪸~sccue~≽~sce~⪰~scedil~ş~scirc~ŝ~scnE~⪶~scnap~⪺~scnsim~⋩~scpolint~⨓~scsim~≿~scy~с~sdotb~⊡~sdote~⩦~seArr~⇘~searhk~⤥~searr~↘~searrow~↘~semi~;~seswar~⤩~setminus~∖~setmn~∖~sext~✶~sfr~\uD835\uDD30~sfrown~⌢~sharp~♯~shchcy~щ~shcy~ш~shortmid~∣~shortparallel~∥~sigmav~ς~simdot~⩪~sime~≃~simeq~≃~simg~⪞~simgE~⪠~siml~⪝~simlE~⪟~simne~≆~simplus~⨤~simrarr~⥲~slarr~←~smallsetminus~∖~smashp~⨳~smeparsl~⧤~smid~∣~smile~⌣~smt~⪪~smte~⪬~smtes~⪬︀~softcy~ь~sol~/~solb~⧄~solbar~⌿~sopf~\uD835\uDD64~spadesuit~♠~spar~∥~sqcap~⊓~sqcaps~⊓︀~sqcup~⊔~sqcups~⊔︀~sqsub~⊏~sqsube~⊑~sqsubset~⊏~sqsubseteq~⊑~sqsup~⊐~sqsupe~⊒~sqsupset~⊐~sqsupseteq~⊒~squ~□~square~□~squarf~▪~squf~▪~srarr~→~sscr~\uD835\uDCC8~ssetmn~∖~ssmile~⌣~sstarf~⋆~star~☆~starf~★~straightepsilon~ϵ~straightphi~ϕ~strns~\xaf~subE~⫅~subdot~⪽~subedot~⫃~submult~⫁~subnE~⫋~subne~⊊~subplus~⪿~subrarr~⥹~subset~⊂~subseteq~⊆~subseteqq~⫅~subsetneq~⊊~subsetneqq~⫋~subsim~⫇~subsub~⫕~subsup~⫓~succ~≻~succapprox~⪸~succcurlyeq~≽~succeq~⪰~succnapprox~⪺~succneqq~⪶~succnsim~⋩~succsim~≿~sung~♪~supE~⫆~supdot~⪾~supdsub~⫘~supedot~⫄~suphsol~⟉~suphsub~⫗~suplarr~⥻~supmult~⫂~supnE~⫌~supne~⊋~supplus~⫀~supset~⊃~supseteq~⊇~supseteqq~⫆~supsetneq~⊋~supsetneqq~⫌~supsim~⫈~supsub~⫔~supsup~⫖~swArr~⇙~swarhk~⤦~swarr~↙~swarrow~↙~swnwar~⤪~target~⌖~tbrk~⎴~tcaron~ť~tcedil~ţ~tcy~т~tdot~⃛~telrec~⌕~tfr~\uD835\uDD31~therefore~∴~thetav~ϑ~thickapprox~≈~thicksim~∼~thkap~≈~thksim~∼~timesb~⊠~timesbar~⨱~timesd~⨰~tint~∭~toea~⤨~top~⊤~topbot~⌶~topcir~⫱~topf~\uD835\uDD65~topfork~⫚~tosa~⤩~tprime~‴~triangle~▵~triangledown~▿~triangleleft~◃~trianglelefteq~⊴~triangleq~≜~triangleright~▹~trianglerighteq~⊵~tridot~◬~trie~≜~triminus~⨺~triplus~⨹~trisb~⧍~tritime~⨻~trpezium~⏢~tscr~\uD835\uDCC9~tscy~ц~tshcy~ћ~tstrok~ŧ~twixt~≬~twoheadleftarrow~↞~twoheadrightarrow~↠~uHar~⥣~ubrcy~ў~ubreve~ŭ~ucy~у~udarr~⇅~udblac~ű~udhar~⥮~ufisht~⥾~ufr~\uD835\uDD32~uharl~↿~uharr~↾~uhblk~▀~ulcorn~⌜~ulcorner~⌜~ulcrop~⌏~ultri~◸~umacr~ū~uogon~ų~uopf~\uD835\uDD66~uparrow~↑~updownarrow~↕~upharpoonleft~↿~upharpoonright~↾~uplus~⊎~upsi~υ~upuparrows~⇈~urcorn~⌝~urcorner~⌝~urcrop~⌎~uring~ů~urtri~◹~uscr~\uD835\uDCCA~utdot~⋰~utilde~ũ~utri~▵~utrif~▴~uuarr~⇈~uwangle~⦧~vArr~⇕~vBar~⫨~vBarv~⫩~vDash~⊨~vangrt~⦜~varepsilon~ϵ~varkappa~ϰ~varnothing~∅~varphi~ϕ~varpi~ϖ~varpropto~∝~varr~↕~varrho~ϱ~varsigma~ς~varsubsetneq~⊊︀~varsubsetneqq~⫋︀~varsupsetneq~⊋︀~varsupsetneqq~⫌︀~vartheta~ϑ~vartriangleleft~⊲~vartriangleright~⊳~vcy~в~vdash~⊢~vee~∨~veebar~⊻~veeeq~≚~vellip~⋮~verbar~|~vert~|~vfr~\uD835\uDD33~vltri~⊲~vnsub~⊂⃒~vnsup~⊃⃒~vopf~\uD835\uDD67~vprop~∝~vrtri~⊳~vscr~\uD835\uDCCB~vsubnE~⫋︀~vsubne~⊊︀~vsupnE~⫌︀~vsupne~⊋︀~vzigzag~⦚~wcirc~ŵ~wedbar~⩟~wedge~∧~wedgeq~≙~wfr~\uD835\uDD34~wopf~\uD835\uDD68~wp~℘~wr~≀~wreath~≀~wscr~\uD835\uDCCC~xcap~⋂~xcirc~◯~xcup~⋃~xdtri~▽~xfr~\uD835\uDD35~xhArr~⟺~xharr~⟷~xlArr~⟸~xlarr~⟵~xmap~⟼~xnis~⋻~xodot~⨀~xopf~\uD835\uDD69~xoplus~⨁~xotime~⨂~xrArr~⟹~xrarr~⟶~xscr~\uD835\uDCCD~xsqcup~⨆~xuplus~⨄~xutri~△~xvee~⋁~xwedge~⋀~yacy~я~ycirc~ŷ~ycy~ы~yfr~\uD835\uDD36~yicy~ї~yopf~\uD835\uDD6A~yscr~\uD835\uDCCE~yucy~ю~zacute~ź~zcaron~ž~zcy~з~zdot~ż~zeetrf~ℨ~zfr~\uD835\uDD37~zhcy~ж~zigrarr~⇝~zopf~\uD835\uDD6B~zscr~\uD835\uDCCF~~AMP~&~COPY~\xa9~GT~>~LT~<~QUOT~"~REG~\xae', eW.html4);
            var eV = {
                    0: 65533,
                    128: 8364,
                    130: 8218,
                    131: 402,
                    132: 8222,
                    133: 8230,
                    134: 8224,
                    135: 8225,
                    136: 710,
                    137: 8240,
                    138: 352,
                    139: 8249,
                    140: 338,
                    142: 381,
                    145: 8216,
                    146: 8217,
                    147: 8220,
                    148: 8221,
                    149: 8226,
                    150: 8211,
                    151: 8212,
                    152: 732,
                    153: 8482,
                    154: 353,
                    155: 8250,
                    156: 339,
                    158: 382,
                    159: 376
                },
                eU = String.fromCodePoint || function(e) {
                    return String.fromCharCode(Math.floor((e - 65536) / 1024) + 55296, (e - 65536) % 1024 + 56320)
                };
            String.prototype.codePointAt;
            var eM = function() {
                    return (eM = Object.assign || function(e) {
                        for (var r, t = 1, n = arguments.length; t < n; t++)
                            for (var a in r = arguments[t]) Object.prototype.hasOwnProperty.call(r, a) && (e[a] = r[a]);
                        return e
                    }).apply(this, arguments)
                },
                ez = eM(eM({}, eW), {
                    all: eW.html5
                }),
                eG = {
                    scope: "body",
                    level: "all"
                },
                eJ = /&(?:#\d+|#[xX][\da-fA-F]+|[0-9a-zA-Z]+);/g,
                eK = /&(?:#\d+|#[xX][\da-fA-F]+|[0-9a-zA-Z]+)[;=]?/g,
                eZ = {
                    xml: {
                        strict: eJ,
                        attribute: eK,
                        body: /&(?:#\d+|#[xX][\da-fA-F]+|[0-9a-zA-Z]+);?/g
                    },
                    html4: {
                        strict: eJ,
                        attribute: eK,
                        body: /&notin;|&(?:nbsp|iexcl|cent|pound|curren|yen|brvbar|sect|uml|copy|ordf|laquo|not|shy|reg|macr|deg|plusmn|sup2|sup3|acute|micro|para|middot|cedil|sup1|ordm|raquo|frac14|frac12|frac34|iquest|Agrave|Aacute|Acirc|Atilde|Auml|Aring|AElig|Ccedil|Egrave|Eacute|Ecirc|Euml|Igrave|Iacute|Icirc|Iuml|ETH|Ntilde|Ograve|Oacute|Ocirc|Otilde|Ouml|times|Oslash|Ugrave|Uacute|Ucirc|Uuml|Yacute|THORN|szlig|agrave|aacute|acirc|atilde|auml|aring|aelig|ccedil|egrave|eacute|ecirc|euml|igrave|iacute|icirc|iuml|eth|ntilde|ograve|oacute|ocirc|otilde|ouml|divide|oslash|ugrave|uacute|ucirc|uuml|yacute|thorn|yuml|quot|amp|lt|gt|#\d+|#[xX][\da-fA-F]+|[0-9a-zA-Z]+);?/g
                    },
                    html5: {
                        strict: eJ,
                        attribute: eK,
                        body: /&centerdot;|&copysr;|&divideontimes;|&gtcc;|&gtcir;|&gtdot;|&gtlPar;|&gtquest;|&gtrapprox;|&gtrarr;|&gtrdot;|&gtreqless;|&gtreqqless;|&gtrless;|&gtrsim;|&ltcc;|&ltcir;|&ltdot;|&lthree;|&ltimes;|&ltlarr;|&ltquest;|&ltrPar;|&ltri;|&ltrie;|&ltrif;|&notin;|&notinE;|&notindot;|&notinva;|&notinvb;|&notinvc;|&notni;|&notniva;|&notnivb;|&notnivc;|&parallel;|&timesb;|&timesbar;|&timesd;|&(?:AElig|AMP|Aacute|Acirc|Agrave|Aring|Atilde|Auml|COPY|Ccedil|ETH|Eacute|Ecirc|Egrave|Euml|GT|Iacute|Icirc|Igrave|Iuml|LT|Ntilde|Oacute|Ocirc|Ograve|Oslash|Otilde|Ouml|QUOT|REG|THORN|Uacute|Ucirc|Ugrave|Uuml|Yacute|aacute|acirc|acute|aelig|agrave|amp|aring|atilde|auml|brvbar|ccedil|cedil|cent|copy|curren|deg|divide|eacute|ecirc|egrave|eth|euml|frac12|frac14|frac34|gt|iacute|icirc|iexcl|igrave|iquest|iuml|laquo|lt|macr|micro|middot|nbsp|not|ntilde|oacute|ocirc|ograve|ordf|ordm|oslash|otilde|ouml|para|plusmn|pound|quot|raquo|reg|sect|shy|sup1|sup2|sup3|szlig|thorn|times|uacute|ucirc|ugrave|uml|uuml|yacute|yen|yuml|#\d+|#[xX][\da-fA-F]+|[0-9a-zA-Z]+);?/g
                    }
                },
                eY = eM(eM({}, eZ), {
                    all: eZ.html5
                }),
                eX = String.fromCharCode,
                eQ = eX(65533);

            function e1(e, r) {
                var t = void 0 === r ? eG : r,
                    n = t.level,
                    a = void 0 === n ? "all" : n,
                    s = t.scope,
                    o = void 0 === s ? "xml" === a ? "strict" : "body" : s;
                if (!e) return "";
                var i = eY[a][o],
                    l = ez[a].entities,
                    u = "attribute" === o,
                    c = "strict" === o;
                return e.replace(i, function(e) {
                    return function(e, r, t, n) {
                        var a = e,
                            s = e[e.length - 1];
                        if (t && "=" === s) a = e;
                        else if (n && ";" !== s) a = e;
                        else {
                            var o = r[e];
                            if (o) a = o;
                            else if ("&" === e[0] && "#" === e[1]) {
                                var i = e[2],
                                    l = "x" == i || "X" == i ? parseInt(e.substr(3), 16) : parseInt(e.substr(2));
                                a = l >= 1114111 ? eQ : l > 65535 ? eU(l) : eX(eV[l] || l)
                            }
                        }
                        return a
                    }(e, l, u, c)
                })
            }
            var e0 = {
                strictlyTwoElementsInRangeArrays: !1,
                progressFn: null
            };

            function e2(e, r) {
                if (!Array.isArray(e) || !e.length) return e;
                let t = { ...e0,
                        ...r
                    },
                    n, a;
                if (t.strictlyTwoElementsInRangeArrays && !e.every((e, r) => !!Array.isArray(e) && 2 === e.length || (n = r, a = e.length, !1))) throw TypeError(`ranges-sort: [THROW_ID_03] The first argument should be an array and must consist of arrays which are natural number indexes representing TWO string index ranges. However, ${n}th range (${JSON.stringify(e[n],null,4)}) has not two but ${a} elements!`);
                if (!e.every((e, r) => !!(Array.isArray(e) && Number.isInteger(e[0]) && !(e[0] < 0) && Number.isInteger(e[1])) && !(e[1] < 0) || (n = r, !1))) throw TypeError(`ranges-sort: [THROW_ID_04] The first argument should be an array and must consist of arrays which are natural number indexes representing string index ranges. However, ${n}th range (${JSON.stringify(e[n],null,4)}) does not consist of only natural numbers!`);
                let s = e.length ** 2,
                    o = 0;
                return Array.from(e).sort((e, r) => (t.progressFn && (o += 1, t.progressFn(Math.floor(100 * o / s))), e[0] === r[0] ? e[1] < r[1] ? -1 : e[1] > r[1] ? 1 : 0 : e[0] < r[0] ? -1 : 1))
            }
            var e4 = {
                    mergeType: 1,
                    progressFn: null,
                    joinRangesThatTouchEdges: !0
                },
                e3 = "Invariant failed";

            function e5(e, r = 1) {
                function t(e) {
                    return Array.from(e).reverse().join("")
                }

                function n(e, r, t) {
                    let n = t ? `
` : "\r",
                        a = t ? "\r" : `
`;
                    if (!e) return e;
                    let s = 0,
                        o = "";
                    for (let t = 0, i = e.length; t < i; t++)(e[t] === n || e[t] === a && e[t - 1] !== n) && s++, `\r
`.includes(e[t]) || "\xa0" === e[t] ? "\xa0" === e[t] ? o += e[t] : e[t] === n ? s <= r && (o += e[t], e[t + 1] === a && (o += e[t + 1], t++)) : e[t] === a && e ? .[t - 1] !== n && s <= r && (o += e[t]) : e[t + 1] || s || (o += " ");
                    return o
                }
                if ("string" == typeof e && e.length) {
                    let a = 1;
                    "number" == typeof + r && Number.isInteger(+r) && +r >= 0 && (a = +r);
                    let s = "",
                        o = "";
                    if (e.trim()) {
                        if (!e[0].trim()) {
                            for (let r = 0, t = e.length; r < t; r++)
                                if (e[r].trim()) {
                                    s = e.slice(0, r);
                                    break
                                }
                        }
                    } else s = e;
                    if (e.trim() && ("" === e.slice(-1).trim() || "\xa0" === e.slice(-1))) {
                        for (let r = e.length; r--;)
                            if (e[r].trim()) {
                                o = e.slice(r + 1);
                                break
                            }
                    }
                    return `${n(s,a,!1)}${e.trim()}${t(n(t(o),a,!0))}`
                }
                return e
            }
            var e8 = {
                    mergeType: 1,
                    progressFn: null,
                    joinRangesThatTouchEdges: !0
                },
                e6 = {
                    limitToBeAddedWhitespace: !1,
                    limitLinebreaksCount: 1,
                    mergeType: 1
                },
                e9 = class {
                    constructor(e) {
                        let r = { ...e6,
                            ...e
                        };
                        if (r.mergeType && 1 !== r.mergeType && 2 !== r.mergeType) {
                            if (g(r.mergeType) && "1" === r.mergeType.trim()) r.mergeType = 1;
                            else if (g(r.mergeType) && "2" === r.mergeType.trim()) r.mergeType = 2;
                            else throw Error(`ranges-push: [THROW_ID_02] opts.mergeType was customised to a wrong thing! It was given of a type: "${typeof r.mergeType}", equal to ${JSON.stringify(r.mergeType,null,4)}`)
                        }
                        this.opts = r, this.ranges = []
                    }
                    ranges;
                    opts;
                    add(e, r, t) {
                        if (null == e && null == r) return;
                        if (h(e) && !h(r)) {
                            if (Array.isArray(e)) {
                                if (e.length) {
                                    if (e.some(e => Array.isArray(e))) {
                                        e.forEach(e => {
                                            Array.isArray(e) && this.add(...e)
                                        });
                                        return
                                    }
                                    e.length && f(+e[0]) && f(+e[1]) && this.add(...e)
                                }
                                return
                            }
                            throw TypeError(`ranges-push/Ranges/add(): [THROW_ID_12] the first input argument, "from" is set (${JSON.stringify(e,null,0)}) but second-one, "to" is not (${JSON.stringify(r,null,0)})`)
                        }
                        if (!h(e) && h(r)) throw TypeError(`ranges-push/Ranges/add(): [THROW_ID_13] the second input argument, "to" is set (${JSON.stringify(r,null,0)}) but first-one, "from" is not (${JSON.stringify(e,null,0)})`);
                        let n = +e,
                            a = +r;
                        if (f(n) && f(a)) {
                            if (h(t) && !g(t) && !Number.isFinite(t)) throw TypeError(`ranges-push/Ranges/add(): [THROW_ID_08] The third argument, the value to add, was given not as string but ${typeof t}, equal to:
${JSON.stringify(t,null,4)}`);
                            if (h(this.ranges) && Array.isArray(this.last()) && n === this.last()[1]) {
                                if (this.last()[1] = a, this.last()[2], null !== this.last()[2] && h(t)) {
                                    let e = this.last()[2] && this.last()[2].length && (!this.opts ? .mergeType || 1 === this.opts.mergeType) ? `${this.last()[2]}${t}` : t;
                                    this.opts.limitToBeAddedWhitespace && (e = e5(e, this.opts.limitLinebreaksCount)), g(e) && !e.length || (this.last()[2] = e)
                                }
                            } else {
                                this.ranges || (this.ranges = []);
                                let e = void 0 === t || g(t) && !t.length ? [n, a] : [n, a, t && this.opts.limitToBeAddedWhitespace ? e5(t, this.opts.limitLinebreaksCount) : t];
                                this.ranges.push(e)
                            }
                        } else throw f(n) && n >= 0 ? TypeError(`ranges-push/Ranges/add(): [THROW_ID_10] "to" value, the second input argument, must be a natural number or zero! Currently it's of a type "${typeof a}" equal to: ${JSON.stringify(a,null,4)}`) : TypeError(`ranges-push/Ranges/add(): [THROW_ID_09] "from" value, the first input argument, must be a natural number or zero! Currently it's of a type "${typeof n}" equal to: ${JSON.stringify(n,null,4)}`)
                    }
                    push(e, r, t) {
                        this.add(e, r, t)
                    }
                    current() {
                        return Array.isArray(this.ranges) && this.ranges.length ? (this.ranges = function(e, r) {
                            let t;

                            function n(e) {
                                return !!e && "object" == typeof e && !Array.isArray(e)
                            }
                            if (!Array.isArray(e) || !e.length) return null;
                            if (r) {
                                if (n(r)) {
                                    if ((t = { ...e8,
                                            ...r
                                        }).progressFn && n(t.progressFn) && !Object.keys(t.progressFn).length) t.progressFn = null;
                                    else if (t.progressFn && "function" != typeof t.progressFn) throw Error(`ranges-merge: [THROW_ID_01] resolvedOpts.progressFn must be a function! It was given of a type: "${typeof t.progressFn}", equal to ${JSON.stringify(t.progressFn,null,4)}`);
                                    if (![1, 2, "1", "2"].includes(t.mergeType)) throw Error(`ranges-merge: [THROW_ID_02] resolvedOpts.mergeType was customised to a wrong thing! It was given of a type: "${typeof t.mergeType}", equal to ${JSON.stringify(t.mergeType,null,4)}`);
                                    if ("boolean" != typeof t.joinRangesThatTouchEdges) throw Error(`ranges-merge: [THROW_ID_04] resolvedOpts.joinRangesThatTouchEdges was customised to a wrong thing! It was given of a type: "${typeof t.joinRangesThatTouchEdges}", equal to ${JSON.stringify(t.joinRangesThatTouchEdges,null,4)}`)
                                } else throw Error(`ranges-merge: [THROW_ID_03] the second input argument must be a plain object. It was given as:
${JSON.stringify(r,null,4)} (type ${typeof r})`)
                            } else t = { ...e8
                            };
                            let a = e.filter(e => Array.isArray(e)).map(e => [...e]).filter(e => void 0 !== e[2] || e[0] !== e[1]),
                                s, o, i, l = (s = t.progressFn ? e2(a, {
                                    progressFn: e => {
                                        (i = Math.floor(e / 5)) !== o && (o = i, null != t.progressFn && t.progressFn(i))
                                    }
                                }) : e2(a)).length - 1;
                            for (let e = l; e > 0; e--) t.progressFn && (i = Math.floor((1 - e / l) * 78) + 21) !== o && i > o && (o = i, t.progressFn(i)), (s[e][0] <= s[e - 1][0] || !t.joinRangesThatTouchEdges && s[e][0] < s[e - 1][1] || t.joinRangesThatTouchEdges && s[e][0] <= s[e - 1][1]) && (s[e - 1][0] = Math.min(s[e][0], s[e - 1][0]), s[e - 1][1] = Math.max(s[e][1], s[e - 1][1]), void 0 !== s[e][2] && (s[e - 1][0] >= s[e][0] || s[e - 1][1] <= s[e][1]) && null !== s[e - 1][2] && (null === s[e][2] && null !== s[e - 1][2] ? s[e - 1][2] = null : null != s[e - 1][2] ? 2 == +(t || {}) ? .mergeType && s[e - 1][0] === s[e][0] ? s[e - 1][2] = s[e][2] : s[e - 1][2] += s[e][2] : s[e - 1][2] = s[e][2]), s.splice(e, 1), e = s.length);
                            return s.length ? s : null
                        }(this.ranges, {
                            mergeType: this.opts.mergeType
                        }), this.ranges && this.opts.limitToBeAddedWhitespace ? this.ranges.map(e => h(e[2]) ? [e[0], e[1], e5(e[2], this.opts.limitLinebreaksCount)] : e) : this.ranges) : null
                    }
                    wipe() {
                        this.ranges = []
                    }
                    replace(e) {
                        if (Array.isArray(e) && e.length) {
                            if (Array.isArray(e[0]) && f(e[0][0])) this.ranges = Array.from(e);
                            else throw Error(`ranges-push/Ranges/replace(): [THROW_ID_11] Single range was given but we expected array of arrays! The first element, ${JSON.stringify(e[0],null,4)} should be an array and its first element should be an integer, a string index.`)
                        } else this.ranges = []
                    }
                    last() {
                        return Array.isArray(this.ranges) && this.ranges.length ? this.ranges[this.ranges.length - 1] : null
                    }
                };

            function e7(e, r = 0) {
                return function({
                    str: e,
                    idx: r = 0,
                    stopAtNewlines: t = !1,
                    stopAtRawNbsp: n = !1
                }) {
                    if ("string" != typeof e || !e.length || (r && "number" == typeof r || (r = 0), !e[r + 1])) return null;
                    if (e[r + 1] && (e[r + 1].trim() || t && `
\r`.includes(e[r + 1]) || n && "\xa0" === e[r + 1])) return r + 1;
                    if (e[r + 2] && (e[r + 2].trim() || t && `
\r`.includes(e[r + 2]) || n && "\xa0" === e[r + 2])) return r + 2;
                    for (let a = r + 1, s = e.length; a < s; a++)
                        if (e[a].trim() || t && `
\r`.includes(e[a]) || n && "\xa0" === e[a]) return a;
                    return null
                }({
                    str: e,
                    idx: r,
                    stopAtNewlines: !1,
                    stopAtRawNbsp: !1
                })
            }

            function re(e, r) {
                if (!e) return [];
                if (Array.isArray(e)) return e.filter(e => "string" == typeof e && e.trim());
                if ("string" == typeof e) return e.trim() ? [e] : [];
                throw TypeError(`string-strip-html/stripHtml(): [THROW_ID_05] ${r} must be array containing zero or more strings or something falsey. Currently it's equal to: ${e}, that a type of ${typeof e}.`)
            }

            function rr(e, r, t, n) {
                for (let a = r, s = e.length; a < s; a++) {
                    if (e.startsWith(t, a)) return !0;
                    if (e.startsWith(n, a)) break
                }
                return !1
            }

            function rt(e, r, t) {
                return e ? .quotes, e ? .quotes ? .value && rr(r, t + 1, e.quotes.value, ">"), e ? .quotes ? .next, rr(r, e ? .quotes ? .next - 1, e ? .quotes ? .value, ">"), !e ? .quotes || !rr(r, t + 1, e.quotes.value, ">") && e ? .quotes ? .next !== -1 && rr(r, e ? .quotes ? .next - 1, e ? .quotes ? .value, ">")
            }
            c();
            var rn = new Set(["!doctype", "abbr", "address", "area", "article", "aside", "audio", "base", "bdi", "bdo", "blockquote", "body", "br", "button", "canvas", "caption", "cite", "code", "col", "colgroup", "data", "datalist", "dd", "del", "details", "dfn", "dialog", "div", "dl", "doctype", "dt", "em", "embed", "fieldset", "figcaption", "figure", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "iframe", "img", "input", "ins", "kbd", "keygen", "label", "legend", "li", "link", "main", "map", "mark", "math", "menu", "menuitem", "meta", "meter", "nav", "noscript", "object", "ol", "optgroup", "option", "output", "param", "picture", "pre", "progress", "rb", "rp", "rt", "rtc", "ruby", "samp", "script", "section", "select", "slot", "small", "source", "span", "strong", "style", "sub", "summary", "sup", "svg", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "title", "tr", "track", "ul", "var", "video", "wbr", "xml"]),
                ra = new Set(["a", "b", "i", "p", "q", "s", "u"]),
                rs = new Set([".", ",", ";", "!", "?"]),
                ro = new Set([".", ",", "?", ";", ")", "…", '"', "\xbb"]),
                ri = new Set(["a", "abbr", "acronym", "audio", "b", "bdi", "bdo", "big", "button", "canvas", "cite", "code", "data", "datalist", "del", "dfn", "em", "embed", "i", "iframe", "input", "ins", "kbd", "label", "map", "mark", "meter", "noscript", "object", "output", "picture", "progress", "q", "ruby", "s", "samp", "select", "slot", "small", "span", "strong", "sub", "sup", "svg", "template", "textarea", "time", "u", "tt", "var", "video", "wbr"]),
                rl = {
                    ignoreTags: [],
                    ignoreTagsWithTheirContents: [],
                    onlyStripTags: [],
                    stripTogetherWithTheirContents: ["script", "style", "xml"],
                    skipHtmlDecoding: !1,
                    trimOnlySpaces: !1,
                    stripRecognisedHTMLOnly: !1,
                    dumpLinkHrefsNearby: {
                        enabled: !1,
                        putOnNewLine: !1,
                        wrapHeads: "",
                        wrapTails: ""
                    },
                    ignoreIndentations: !1,
                    cb: null,
                    reportProgressFunc: null,
                    reportProgressFuncFrom: 0,
                    reportProgressFuncTo: 100
                }
        }
    }
]);