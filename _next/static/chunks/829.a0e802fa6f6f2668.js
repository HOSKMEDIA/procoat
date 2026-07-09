"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [829], {
        18805: function(e, t, n) {
            n.d(t, {
                z: function() {
                    return u
                }
            });
            var r = n(67842),
                o = n(21990),
                a = n(15211),
                i = n(83307),
                l = n(13535);
            let s = (0, i.j)("inline-flex items-center justify-center whitespace-nowrap rounded-dynamic text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50", {
                    variants: {
                        variant: {
                            default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
                            destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
                            outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
                            ghost: "hover:bg-accent hover:text-accent-foreground",
                            link: "text-primary underline-offset-4 hover:underline"
                        },
                        size: {
                            default: "h-9 px-4 py-2",
                            sm: "h-8 rounded-dynamic px-3 text-xs",
                            lg: "h-10 rounded-dynamic px-8",
                            icon: "h-9 w-9"
                        }
                    },
                    defaultVariants: {
                        variant: "default",
                        size: "default"
                    }
                }),
                u = o.forwardRef((e, t) => {
                    let {
                        className: n,
                        variant: o,
                        size: i,
                        asChild: u = !1,
                        ...c
                    } = e, d = u ? a.g7 : "button";
                    return (0, r.jsx)(d, {
                        className: (0, l.cn)(s({
                            variant: o,
                            size: i,
                            className: n
                        })),
                        ref: t,
                        ...c
                    })
                });
            u.displayName = "Button"
        },
        76725: function(e, t, n) {
            n.d(t, {
                KI: function() {
                    return f
                },
                Pz: function() {
                    return m
                },
                am: function() {
                    return h
                },
                d$: function() {
                    return p
                },
                lr: function() {
                    return d
                }
            });
            var r = n(67842),
                o = n(21990),
                a = n(99971),
                i = n(47471),
                l = n(13535),
                s = n(18805);
            let u = o.createContext(null);

            function c() {
                let e = o.useContext(u);
                if (!e) throw Error("useCarousel must be used within a <Carousel />");
                return e
            }
            let d = o.forwardRef((e, t) => {
                let {
                    orientation: n = "horizontal",
                    opts: a,
                    setApi: s,
                    plugins: c,
                    className: d,
                    children: f,
                    ...p
                } = e, [h, m] = (0, i.Z)({ ...a,
                    axis: "horizontal" === n ? "x" : "y"
                }, c), [v, y] = o.useState(!1), [x, g] = o.useState(!1), b = o.useCallback(e => {
                    e && (y(e.canScrollPrev()), g(e.canScrollNext()))
                }, []), N = o.useCallback(() => {
                    m ? .scrollPrev()
                }, [m]), w = o.useCallback(() => {
                    m ? .scrollNext()
                }, [m]), C = o.useCallback(e => {
                    "ArrowLeft" === e.key ? (e.preventDefault(), N()) : "ArrowRight" === e.key && (e.preventDefault(), w())
                }, [N, w]);
                return o.useEffect(() => {
                    m && s && s(m)
                }, [m, s]), o.useEffect(() => {
                    if (m) return b(m), m.on("reInit", b), m.on("select", b), () => {
                        m ? .off("select", b)
                    }
                }, [m, b]), (0, r.jsx)(u.Provider, {
                    value: {
                        carouselRef: h,
                        api: m,
                        opts: a,
                        orientation: n || (a ? .axis === "y" ? "vertical" : "horizontal"),
                        scrollPrev: N,
                        scrollNext: w,
                        canScrollPrev: v,
                        canScrollNext: x
                    },
                    children: (0, r.jsx)("div", {
                        ref: t,
                        onKeyDownCapture: C,
                        className: (0, l.cn)("relative", d),
                        role: "region",
                        "aria-roledescription": "carousel",
                        ...p,
                        children: f
                    })
                })
            });
            d.displayName = "Carousel";
            let f = o.forwardRef((e, t) => {
                let {
                    className: n,
                    ...o
                } = e, {
                    carouselRef: a,
                    orientation: i
                } = c();
                return (0, r.jsx)("div", {
                    ref: a,
                    className: "overflow-hidden",
                    children: (0, r.jsx)("div", {
                        ref: t,
                        className: (0, l.cn)("flex", "horizontal" === i ? "-ml-4" : "-mt-4 flex-col", n),
                        ...o
                    })
                })
            });
            f.displayName = "CarouselContent";
            let p = o.forwardRef((e, t) => {
                let {
                    className: n,
                    ...o
                } = e, {
                    orientation: a
                } = c();
                return (0, r.jsx)("div", {
                    ref: t,
                    role: "group",
                    "aria-roledescription": "slide",
                    className: (0, l.cn)("min-w-0 shrink-0 grow-0 basis-full", "horizontal" === a ? "pl-4" : "pt-4", n),
                    ...o
                })
            });
            p.displayName = "CarouselItem";
            let h = o.forwardRef((e, t) => {
                let {
                    className: n,
                    variant: o = "outline",
                    size: i = "icon",
                    icon: u,
                    ...d
                } = e, {
                    orientation: f,
                    scrollPrev: p,
                    canScrollPrev: h,
                    canScrollNext: m
                } = c();
                return (h || m) && (0, r.jsxs)(s.z, {
                    ref: t,
                    variant: o,
                    size: i,
                    className: (0, l.cn)("absolute  h-8 w-8 rounded-dynamic", "horizontal" === f ? "-left-12 top-1/2 -translate-y-1/2" : "-top-12 left-1/2 -translate-x-1/2 rotate-90", n),
                    disabled: !h,
                    onClick: p,
                    ...d,
                    children: [u || (0, r.jsx)(a.Y4O, {
                        className: "h-4 w-4"
                    }), (0, r.jsx)("span", {
                        className: "sr-only",
                        children: "Previous slide"
                    })]
                })
            });
            h.displayName = "CarouselPrevious";
            let m = o.forwardRef((e, t) => {
                let {
                    className: n,
                    variant: o = "outline",
                    size: i = "icon",
                    icon: u,
                    ...d
                } = e, {
                    orientation: f,
                    scrollNext: p,
                    canScrollNext: h,
                    canScrollPrev: m
                } = c();
                return (h || m) && (0, r.jsxs)(s.z, {
                    ref: t,
                    variant: o,
                    size: i,
                    className: (0, l.cn)("absolute h-8 w-8 rounded-dynamic", "horizontal" === f ? "-right-12 top-1/2 -translate-y-1/2" : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90", n),
                    disabled: !h,
                    onClick: p,
                    ...d,
                    children: [u || (0, r.jsx)(a.LZ3, {
                        className: "h-4 w-4"
                    }), (0, r.jsx)("span", {
                        className: "sr-only",
                        children: "Next slide"
                    })]
                })
            });
            m.displayName = "CarouselNext"
        },
        14795: function(e, t, n) {
            n.d(t, {
                Z: function() {
                    return r
                }
            });
            let r = (0, n(89686).Z)("MessageSquare", [
                ["path", {
                    d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
                    key: "1lielz"
                }]
            ])
        },
        61906: function(e, t, n) {
            n.d(t, {
                Z: function() {
                    return o
                }
            });
            let r = {
                active: !0,
                breakpoints: {},
                delay: 4e3,
                jump: !1,
                playOnInit: !0,
                stopOnFocusIn: !0,
                stopOnInteraction: !0,
                stopOnMouseEnter: !1,
                stopOnLastSnap: !1,
                rootNode: null
            };

            function o(e = {}) {
                let t, n, a;
                let i = !1,
                    l = !0,
                    s = !1,
                    u = 0;

                function c() {
                    if (a || !l) return;
                    i || n.emit("autoplay:play");
                    let {
                        ownerWindow: e
                    } = n.internalEngine();
                    e.clearInterval(u), u = e.setInterval(m, t.delay), i = !0
                }

                function d() {
                    if (a) return;
                    i && n.emit("autoplay:stop");
                    let {
                        ownerWindow: e
                    } = n.internalEngine();
                    e.clearInterval(u), u = 0, i = !1
                }

                function f() {
                    if (p()) return l = i, d();
                    l && c()
                }

                function p() {
                    let {
                        ownerDocument: e
                    } = n.internalEngine();
                    return "hidden" === e.visibilityState
                }

                function h(e) {
                    void 0 !== e && (s = e), l = !0, c()
                }

                function m() {
                    let {
                        index: e
                    } = n.internalEngine(), r = e.clone().add(1).get(), o = n.scrollSnapList().length - 1;
                    t.stopOnLastSnap && r === o && d(), n.canScrollNext() ? n.scrollNext(s) : n.scrollTo(0, s)
                }
                return {
                    name: "autoplay",
                    options: e,
                    init: function(i, u) {
                        n = i;
                        let {
                            mergeOptions: h,
                            optionsAtMedia: m
                        } = u, v = h(r, o.globalOptions);
                        if (t = m(h(v, e)), n.scrollSnapList().length <= 1) return;
                        s = t.jump, a = !1;
                        let {
                            eventStore: y,
                            ownerDocument: x
                        } = n.internalEngine(), g = n.rootNode(), b = t.rootNode && t.rootNode(g) || g, N = n.containerNode();
                        n.on("pointerDown", d), t.stopOnInteraction || n.on("pointerUp", c), t.stopOnMouseEnter && (y.add(b, "mouseenter", () => {
                            l = !1, d()
                        }), t.stopOnInteraction || y.add(b, "mouseleave", () => {
                            l = !0, c()
                        })), t.stopOnFocusIn && (n.on("slideFocusStart", d), t.stopOnInteraction || y.add(N, "focusout", c)), y.add(x, "visibilitychange", f), t.playOnInit && !p() && c()
                    },
                    destroy: function() {
                        n.off("pointerDown", d).off("pointerUp", c).off("slideFocusStart", d), d(), a = !0, i = !1
                    },
                    play: h,
                    stop: function() {
                        i && d()
                    },
                    reset: function() {
                        i && h()
                    },
                    isPlaying: function() {
                        return i
                    }
                }
            }
            o.globalOptions = void 0
        }
    }
]);