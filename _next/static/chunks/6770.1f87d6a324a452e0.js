"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [6770], {
        16770: function(e, t, r) {
            function n(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function o(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? n(Object(r), !0).forEach(function(t) {
                        a(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : n(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function a(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function i() {
                return (i = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                }).apply(this, arguments)
            }

            function u(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function l(e, t) {
                var r = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                if (!r) {
                    if (Array.isArray(e) || (r = function(e, t) {
                            if (e) {
                                if ("string" == typeof e) return u(e, void 0);
                                var r = Object.prototype.toString.call(e).slice(8, -1);
                                return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? u(e, void 0) : void 0
                            }
                        }(e)) || t) {
                        r && (e = r);
                        var n = 0,
                            o = function() {};
                        return {
                            s: o,
                            n: function() {
                                return n >= e.length ? {
                                    done: !0
                                } : {
                                    done: !1,
                                    value: e[n++]
                                }
                            },
                            e: function(e) {
                                throw e
                            },
                            f: o
                        }
                    }
                    throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }
                var a, i = !0,
                    l = !1;
                return {
                    s: function() {
                        r = r.call(e)
                    },
                    n: function() {
                        var e = r.next();
                        return i = e.done, e
                    },
                    e: function(e) {
                        l = !0, a = e
                    },
                    f: function() {
                        try {
                            i || null == r.return || r.return()
                        } finally {
                            if (l) throw a
                        }
                    }
                }
            }

            function c(e, t) {
                var r, n = t.replacementChars,
                    o = t.replacement,
                    a = t.separate,
                    i = n,
                    u = "",
                    c = l(e);
                try {
                    for (c.s(); !(r = c.n()).done;) {
                        var s, p = r.value,
                            d = !Object.prototype.hasOwnProperty.call(o, p) && (null === (s = o[i[0]]) || void 0 === s ? void 0 : s.test(p));
                        (a && p === i[0] || d) && (i = i.slice(1), u += p)
                    }
                } catch (e) {
                    c.e(e)
                } finally {
                    c.f()
                }
                return u
            }

            function s(e) {
                return e.length > 0 ? a({}, e, /./) : {}
            }

            function p(e, t) {
                var r, n = t.mask,
                    o = t.replacement,
                    a = t.showMask,
                    i = 0,
                    u = "",
                    c = l(n);
                try {
                    for (c.s(); !(r = c.n()).done;) {
                        var s = r.value;
                        if (!a && void 0 === e[i]) break;
                        Object.prototype.hasOwnProperty.call(o, s) && void 0 !== e[i] ? u += e[i++] : u += s
                    }
                } catch (e) {
                    c.e(e)
                } finally {
                    c.f()
                }
                return u
            }

            function d(e, t) {
                for (var r = t.mask, n = t.replacement, o = [], a = 0; a < r.length; a++) {
                    var i, u = null !== (i = e[a]) && void 0 !== i ? i : r[a],
                        l = Object.prototype.hasOwnProperty.call(n, u) ? "replacement" : void 0 !== e[a] && e[a] !== r[a] ? "input" : "mask";
                    o.push({
                        type: l,
                        value: u,
                        index: a
                    })
                }
                return o
            }

            function f(e, t) {
                for (var r = t.start, n = void 0 === r ? 0 : r, o = t.end, a = t.mask, i = t.replacement, u = t.separate, l = e.slice(n, o), c = a.slice(n, o), s = "", p = 0; p < c.length; p++) {
                    var d = Object.prototype.hasOwnProperty.call(i, c[p]);
                    d && void 0 !== l[p] && l[p] !== c[p] ? s += l[p] : d && u && (s += c[p])
                }
                return s
            }

            function v(e, t) {
                var r = t.mask,
                    n = t.replacement,
                    o = "string" == typeof n ? s(n) : n,
                    a = RegExp("[^".concat(Object.keys(o).join(""), "]"), "g");
                return p(c(e, {
                    replacementChars: r.replace(a, ""),
                    replacement: o,
                    separate: !1
                }), {
                    mask: r,
                    replacement: o,
                    showMask: !1
                })
            }

            function m(e, t) {
                var r = t.mask,
                    n = t.replacement,
                    o = "string" == typeof n ? s(n) : n,
                    a = f(e, {
                        mask: r,
                        replacement: o,
                        separate: !1
                    }),
                    i = RegExp("[^".concat(Object.keys(o).join(""), "]"), "g");
                return c(a, {
                    replacementChars: r.replace(i, ""),
                    replacement: o,
                    separate: !1
                })
            }

            function y(e, t) {
                var r = t.mask,
                    n = t.replacement,
                    o = "string" == typeof n ? s(n) : n;
                return d(v(e, {
                    mask: r,
                    replacement: o
                }), {
                    mask: r,
                    replacement: o
                })
            }

            function h(e) {
                for (var t = e.mask, r = e.replacement, n = arguments.length > 1 && void 0 !== arguments[1] && arguments[1], o = "string" == typeof r ? s(r) : r, a = ["[", "]", "\\", "/", "^", "$", ".", "|", "?", "*", "+", "(", ")", "{", "}"], i = "", u = 0; u < t.length; u++) {
                    var l = Object.prototype.hasOwnProperty.call(o, t[u]),
                        c = n ? "(?!".concat(t[u], ")") : "";
                    0 === u && (i += "^"), i += l ? "".concat(c, "(").concat(o[t[u]].toString().slice(1, -1), ")") : a.includes(t[u]) ? "\\".concat(t[u]) : t[u], u === t.length - 1 && (i += "$")
                }
                return i
            }
            r.r(t), r.d(t, {
                InputMask: function() {
                    return M
                },
                format: function() {
                    return v
                },
                formatToParts: function() {
                    return y
                },
                generatePattern: function() {
                    return h
                },
                unformat: function() {
                    return m
                },
                useMask: function() {
                    return P
                }
            });
            var b = r(21990);

            function g() {
                try {
                    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}))
                } catch (e) {}
                return (g = function() {
                    return !!e
                })()
            }

            function k(e) {
                return (k = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function w(e) {
                return (w = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                })(e)
            }

            function O(e, t) {
                return (O = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                    return e.__proto__ = t, e
                })(e, t)
            }

            function j(e) {
                var t = "function" == typeof Map ? new Map : void 0;
                return (j = function(e) {
                    if (null === e || ! function(e) {
                            try {
                                return -1 !== Function.toString.call(e).indexOf("[native code]")
                            } catch (t) {
                                return "function" == typeof e
                            }
                        }(e)) return e;
                    if ("function" != typeof e) throw TypeError("Super expression must either be null or a function");
                    if (void 0 !== t) {
                        if (t.has(e)) return t.get(e);
                        t.set(e, r)
                    }

                    function r() {
                        return function(e, t, r) {
                            if (g()) return Reflect.construct.apply(null, arguments);
                            var n = [null];
                            n.push.apply(n, t);
                            var o = new(e.bind.apply(e, n));
                            return r && O(o, r.prototype), o
                        }(e, arguments, w(this).constructor)
                    }
                    return r.prototype = Object.create(e.prototype, {
                        constructor: {
                            value: r,
                            enumerable: !1,
                            writable: !0,
                            configurable: !0
                        }
                    }), O(r, e)
                })(e)
            }
            var E = r(45934),
                S = function(e) {
                    function t(e, r) {
                        var n, o, a;
                        return function(e, t) {
                            if (!(e instanceof t)) throw TypeError("Cannot call a class as a function")
                        }(this, t), (o = t, a = [e], o = w(o), n = function(e, t) {
                            if (t && ("object" == typeof t || "function" == typeof t)) return t;
                            if (void 0 !== t) throw TypeError("Derived constructors may only return object or undefined");
                            return function(e) {
                                if (void 0 === e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
                                return e
                            }(e)
                        }(this, g() ? Reflect.construct(o, a || [], w(this).constructor) : o.apply(this, a))).name = "SyntheticChangeError", n.cause = r, n
                    }
                    return function(e, t) {
                        if ("function" != typeof t && null !== t) throw TypeError("Super expression must either be null or a function");
                        e.prototype = Object.create(t && t.prototype, {
                            constructor: {
                                value: e,
                                writable: !0,
                                configurable: !0
                            }
                        }), Object.defineProperty(e, "prototype", {
                            writable: !1
                        }), t && O(e, t)
                    }(t, e), Object.defineProperty(t, "prototype", {
                        writable: !1
                    }), t
                }(j(Error));

            function T(e, t) {
                var r = t.value,
                    n = t.selectionStart,
                    o = t.selectionEnd;
                void 0 !== r && (e.value = r), void 0 !== n && void 0 !== o && e.setSelectionRange(n, o)
            }
            var _ = ["text", "email", "tel", "search", "url"];

            function P() {
                var e, t, r, n, a, i, u, l, v, m = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    y = m.mask,
                    g = void 0 === y ? "" : y,
                    k = m.replacement,
                    w = void 0 === k ? {} : k,
                    O = m.showMask,
                    j = void 0 !== O && O,
                    P = m.separate,
                    I = void 0 !== P && P,
                    M = m.track,
                    x = m.modify,
                    C = m.onMask,
                    V = "string" == typeof w ? s(w) : w,
                    R = (0, b.useRef)(null);
                return t = (e = {
                    init: function(e) {
                        var t = e.controlled,
                            r = e.initialValue;
                        r = t || r ? r : j ? g : "";
                        var n = {
                            mask: g,
                            replacement: V,
                            showMask: j,
                            separate: I
                        };
                        return R.current = {
                            value: r,
                            props: n,
                            fallbackProps: n
                        }, {
                            value: r
                        }
                    },
                    tracking: function(e) {
                        var t, r, n, a, i, u, l = e.inputType,
                            v = e.previousValue,
                            m = e.addedValue,
                            y = e.changeStart,
                            b = e.changeEnd;
                        if (null === R.current) throw new S("The state has not been initialized.");
                        R.current.value !== v ? R.current.props = R.current.fallbackProps : R.current.fallbackProps = R.current.props;
                        var k = f(v, {
                                end: y,
                                mask: R.current.props.mask,
                                replacement: R.current.props.replacement,
                                separate: R.current.props.separate
                            }),
                            w = RegExp("[^".concat(Object.keys(R.current.props.replacement).join(""), "]"), "g"),
                            O = R.current.props.mask.replace(w, "");
                        k && (k = c(k, {
                            replacementChars: O,
                            replacement: R.current.props.replacement,
                            separate: R.current.props.separate
                        }));
                        var E = null == M ? void 0 : M(o(o({}, "insert" === l ? {
                            inputType: l,
                            data: m
                        } : {
                            inputType: l,
                            data: null
                        }), {}, {
                            value: v,
                            selectionStart: y,
                            selectionEnd: b
                        }));
                        if (!1 === E) throw new S("Custom trekking stop.");
                        if (null === E ? m = "" : !0 !== E && void 0 !== E && (m = E), m && (m = c(m, {
                                replacementChars: O.slice(k.length),
                                replacement: R.current.props.replacement,
                                separate: !1
                            })), "insert" === l && "" === m) throw new S("The character does not match the key value of the `replacement` object.");
                        var T = f(v, {
                            start: b,
                            mask: R.current.props.mask,
                            replacement: R.current.props.replacement,
                            separate: R.current.props.separate
                        });
                        if (R.current.props.separate) {
                            var _ = R.current.props.mask.slice(y, b).replace(w, ""),
                                P = _.length - m.length;
                            P < 0 ? T = T.slice(-P) : P > 0 && (T = _.slice(-P) + T)
                        }
                        T && (T = c(T, {
                            replacementChars: O.slice(k.length + m.length),
                            replacement: R.current.props.replacement,
                            separate: R.current.props.separate
                        }));
                        var C = k + m + T,
                            A = null !== (u = null == x ? void 0 : x(C)) && void 0 !== u ? u : {},
                            B = A.mask,
                            F = void 0 === B ? g : B,
                            D = A.replacement,
                            L = void 0 === D ? V : D,
                            H = A.showMask,
                            N = void 0 === H ? j : H,
                            U = A.separate,
                            $ = void 0 === U ? I : U;
                        "string" == typeof L && (L = s(L));
                        var z = (i = d(a = p(C, {
                                mask: r = (t = {
                                    mask: F,
                                    replacement: L,
                                    showMask: N
                                }).mask,
                                replacement: n = t.replacement,
                                showMask: t.showMask
                            }), {
                                mask: r,
                                replacement: n
                            }), {
                                value: a,
                                input: C,
                                parts: i,
                                pattern: h({
                                    mask: r,
                                    replacement: n
                                }),
                                isValid: RegExp(h({
                                    mask: r,
                                    replacement: n
                                }, !0)).test(a)
                            }),
                            q = function(e) {
                                var t, r, n, o = e.inputType,
                                    a = e.value,
                                    i = e.addedValue,
                                    u = e.beforeChangeValue,
                                    l = e.parts,
                                    c = e.replacement,
                                    s = e.separate,
                                    p = l.filter(function(e) {
                                        var t = e.type;
                                        return "input" === t || s && "replacement" === t
                                    }),
                                    d = null === (t = p[u.length + i.length - 1]) || void 0 === t ? void 0 : t.index,
                                    f = null === (r = p[u.length - 1]) || void 0 === r ? void 0 : r.index,
                                    v = null === (n = p[u.length + i.length]) || void 0 === n ? void 0 : n.index;
                                if ("insert" === o) {
                                    if (void 0 !== d) return d + 1;
                                    if (void 0 !== v) return v;
                                    if (void 0 !== f) return f + 1
                                }
                                if ("deleteForward" === o) {
                                    if (void 0 !== v) return v;
                                    if (void 0 !== f) return f + 1
                                }
                                if ("deleteBackward" === o) {
                                    if (void 0 !== f) return f + 1;
                                    if (void 0 !== v) return v
                                }
                                var m = a.split("").findIndex(function(e) {
                                    return Object.prototype.hasOwnProperty.call(c, e)
                                });
                                return -1 !== m ? m : a.length
                            }({
                                inputType: l,
                                value: z.value,
                                addedValue: m,
                                beforeChangeValue: k,
                                parts: z.parts,
                                replacement: L,
                                separate: $
                            });
                        return R.current.value = z.value, R.current.props = {
                            mask: F,
                            replacement: L,
                            showMask: N,
                            separate: $
                        }, {
                            value: z.value,
                            selectionStart: q,
                            selectionEnd: q,
                            __detail: z
                        }
                    },
                    eventType: "input-mask",
                    eventHandler: C
                }).init, r = e.tracking, n = e.eventType, a = e.eventHandler, i = (0, b.useRef)({
                    timeoutId: -1,
                    fallbackTimeoutId: -1,
                    cachedTimeoutId: -1,
                    start: 0,
                    end: 0
                }), u = (0, b.useRef)(!0), l = (0, b.useRef)(null), (v = (0, b.useRef)({
                    init: t,
                    tracking: r,
                    eventType: n,
                    eventHandler: a
                })).current.init = t, v.current.tracking = r, v.current.eventType = n, v.current.eventHandler = a, (0, b.useMemo)(function() {
                    var e, t, r, n, o;
                    return e = v.current.init, r = (t = {
                        onFocus: function() {
                            i.current.timeoutId = window.setTimeout(function e() {
                                var t, r, n, o;
                                u.current ? (i.current.start = null !== (t = null === (r = l.current) || void 0 === r ? void 0 : r.selectionStart) && void 0 !== t ? t : 0, i.current.end = null !== (n = null === (o = l.current) || void 0 === o ? void 0 : o.selectionEnd) && void 0 !== n ? n : 0, i.current.timeoutId = window.setTimeout(e)) : i.current.fallbackTimeoutId = window.setTimeout(e)
                            })
                        },
                        onBlur: function() {
                            window.clearTimeout(i.current.timeoutId), window.clearTimeout(i.current.fallbackTimeoutId), i.current.timeoutId = -1, i.current.fallbackTimeoutId = -1, i.current.cachedTimeoutId = -1
                        },
                        onInput: function(e) {
                            var t = l.current;
                            if (null !== t) try {
                                if (i.current.cachedTimeoutId === i.current.timeoutId) throw new S("The input selection has not been updated.");
                                i.current.cachedTimeoutId = i.current.timeoutId;
                                var r = t.value,
                                    n = t.selectionStart,
                                    o = t.selectionEnd;
                                if (null === n || null === o) throw new S("The selection attributes have not been initialized.");
                                var a, c, s, p, d, f, m = null !== (a = null === (c = t._valueTracker) || void 0 === c || null === (s = c.getValue) || void 0 === s ? void 0 : s.call(c)) && void 0 !== a ? a : "";
                                if (void 0 === e.inputType && (i.current.start = 0, i.current.end = m.length), n > i.current.start ? f = "insert" : n <= i.current.start && n < i.current.end ? f = "deleteBackward" : n === i.current.end && r.length < m.length && (f = "deleteForward"), void 0 === f || ("deleteBackward" === f || "deleteForward" === f) && r.length > m.length) throw new S("Input type detection error.");
                                var y = "",
                                    h = "",
                                    b = i.current.start,
                                    g = i.current.end;
                                if ("insert" === f) y = r.slice(i.current.start, n);
                                else {
                                    var k = m.length - r.length;
                                    b = n, g = n + k, h = m.slice(b, g)
                                }
                                var w = v.current.tracking({
                                    inputType: f,
                                    previousValue: m,
                                    value: r,
                                    addedValue: y,
                                    deletedValue: h,
                                    changeStart: b,
                                    changeEnd: g,
                                    selectionStart: n,
                                    selectionEnd: o
                                });
                                T(t, {
                                    value: w.value,
                                    selectionStart: w.selectionStart,
                                    selectionEnd: w.selectionEnd
                                });
                                var O = v.current.eventType,
                                    j = v.current.eventHandler;
                                if ("string" == typeof O && j) {
                                    var _ = t.value,
                                        P = t.selectionStart,
                                        I = t.selectionEnd;
                                    u.current = !1, requestAnimationFrame(function() {
                                        T(t, {
                                            value: _,
                                            selectionStart: null != P ? P : _.length,
                                            selectionEnd: null != I ? I : _.length
                                        });
                                        var e = new CustomEvent(O, {
                                            bubbles: !0,
                                            cancelable: !1,
                                            composed: !0,
                                            detail: w.__detail
                                        });
                                        t.dispatchEvent(e), E.unstable_batchedUpdates ? (0, E.unstable_batchedUpdates)(j, e) : j(e), u.current = !0
                                    })
                                }
                                null === (p = t._valueTracker) || void 0 === p || null === (d = p.setValue) || void 0 === d || d.call(p, m), i.current.start = w.selectionStart, i.current.end = w.selectionEnd
                            } catch (r) {
                                var M, x, C, V, R, A, B, F, D, L, H, N = r.name,
                                    U = r.cause;
                                if (T(t, {
                                        value: null !== (M = null !== (x = null == U || null === (C = U.__attributes) || void 0 === C ? void 0 : C.value) && void 0 !== x ? x : null === (V = t._valueTracker) || void 0 === V || null === (R = V.getValue) || void 0 === R ? void 0 : R.call(V)) && void 0 !== M ? M : "",
                                        selectionStart: null !== (A = null == U || null === (B = U.__attributes) || void 0 === B ? void 0 : B.selectionStart) && void 0 !== A ? A : i.current.start,
                                        selectionEnd: null !== (F = null == U || null === (D = U.__attributes) || void 0 === D ? void 0 : D.selectionEnd) && void 0 !== F ? F : i.current.end
                                    }), void 0 !== (null == U || null === (L = U.__attributes) || void 0 === L ? void 0 : L.selectionStart) && (i.current.start = U.__attributes.selectionStart), void 0 !== (null == U || null === (H = U.__attributes) || void 0 === H ? void 0 : H.selectionEnd) && (i.current.end = U.__attributes.selectionEnd), e.preventDefault(), e.stopPropagation(), "SyntheticChangeError" !== N) throw r
                            }
                        }
                    }).onFocus, n = t.onBlur, o = t.onInput, new Proxy(l, {
                        set: function(t, a, i) {
                            if ("current" !== a) return !1;
                            var u = null !== i && _.includes(i.type);
                            if (i !== l.current && (null !== l.current && (l.current.removeEventListener("focus", r), l.current.removeEventListener("blur", n), l.current.removeEventListener("input", o)), null !== i && u)) {
                                var c, s = null !== (c = i._wrapperState) && void 0 !== c ? c : {},
                                    p = s.controlled,
                                    d = s.initialValue,
                                    f = e({
                                        controlled: void 0 !== p && p,
                                        initialValue: i.value || (void 0 === d ? "" : d)
                                    });
                                T(i, {
                                    value: f.value
                                }), document.activeElement === i && r(), i.addEventListener("focus", r), i.addEventListener("blur", n), i.addEventListener("input", o)
                            }
                            return t[a] = i, !0
                        }
                    })
                }, [])
            }
            var I = ["component", "mask", "replacement", "showMask", "separate", "track", "modify", "onMask"],
                M = (0, b.forwardRef)(function(e, t) {
                    var r, n = e.component,
                        o = e.mask,
                        a = e.replacement,
                        u = e.showMask,
                        l = e.separate,
                        c = e.track,
                        s = e.modify,
                        p = e.onMask,
                        d = function(e, t) {
                            if (null == e) return {};
                            var r, n, o = function(e, t) {
                                if (null == e) return {};
                                var r, n, o = {},
                                    a = Object.keys(e);
                                for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) >= 0 || (o[r] = e[r]);
                                return o
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var a = Object.getOwnPropertySymbols(e);
                                for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) >= 0 || Object.prototype.propertyIsEnumerable.call(e, r) && (o[r] = e[r])
                            }
                            return o
                        }(e, I),
                        f = (r = P({
                            mask: o,
                            replacement: a,
                            showMask: u,
                            separate: l,
                            track: c,
                            modify: s,
                            onMask: p
                        }), (0, b.useCallback)(function(e) {
                            r.current = e, "function" == typeof t ? t(e) : "object" === k(t) && null !== t && (t.current = e)
                        }, [r, t]));
                    return n ? b.createElement(n, i({
                        ref: f
                    }, d)) : b.createElement("input", i({
                        ref: f
                    }, d))
                })
        }
    }
]);