"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [1081], {
        16775: function(e, t, l) {
            l.d(t, {
                Q: function() {
                    return b
                }
            });
            var r = l(67842),
                n = l(21990),
                a = l(93346),
                o = l(57711),
                s = l(33731),
                i = l(40305);

            function c(e) {
                let {
                    className: t
                } = e;
                return (0, r.jsxs)("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    width: "48",
                    height: "48",
                    viewBox: "0 0 48 48",
                    fill: "currentColor",
                    className: t,
                    children: [(0, r.jsx)("path", {
                        d: "M40 20.0007C40 29.9867 28.922 40.3867 25.202 43.5987C24.8554 43.8593 24.4336 44.0002 24 44.0002C23.5664 44.0002 23.1446 43.8593 22.798 43.5987C19.078 40.3867 8 29.9867 8 20.0007C8 15.7573 9.68571 11.6876 12.6863 8.68702C15.6869 5.68644 19.7565 4.00073 24 4.00073C28.2435 4.00073 32.3131 5.68644 35.3137 8.68702C38.3143 11.6876 40 15.7573 40 20.0007Z"
                    }), (0, r.jsx)("path", {
                        d: "M24 25.9993C27.3137 25.9993 30 23.313 30 19.9993C30 16.6856 27.3137 13.9993 24 13.9993C20.6863 13.9993 18 16.6856 18 19.9993C18 23.313 20.6863 25.9993 24 25.9993Z",
                        fill: "white"
                    })]
                })
            }
            var u = l(18805),
                d = l(15762),
                f = l(29548),
                h = l(9764),
                m = l(54670),
                x = l(76725),
                g = l(13535);

            function p(e) {
                let {
                    activeProject: t
                } = e, [l, a] = (0, n.useState)(), [o, s] = (0, n.useState)(0), i = t.photos ? ? [] ? ? [], c = t.image ? [{
                    url: t.image
                }, ...i] : i, u = c.length > 0;
                return (0, n.useEffect)(() => {
                    if (!l) return;
                    s(l.selectedScrollSnap());
                    let e = () => {
                        s(l.selectedScrollSnap())
                    };
                    return l.on("select", e), () => {
                        l.off("select", e)
                    }
                }, [l]), (0, r.jsxs)("div", {
                    className: "w-64 select-none overflow-hidden rounded-dynamic",
                    children: [(0, r.jsx)("div", {
                        className: "relative h-40 w-full",
                        children: u ? (0, r.jsxs)(x.lr, {
                            setApi: a,
                            opts: {
                                watchDrag: !1
                            },
                            className: "h-full w-full",
                            children: [(0, r.jsx)(x.KI, {
                                className: "-ml-0 rounded-dynamic",
                                children: c.map((e, l) => (0, r.jsx)(x.d$, {
                                    className: "rounded-dynamic pl-0",
                                    children: (0, r.jsx)("div", {
                                        className: "relative h-40 w-full select-none",
                                        children: (0, r.jsx)(f.default, {
                                            src: e.url,
                                            alt: `${t.title} - ${l+1}`,
                                            fill: !0,
                                            draggable: !1,
                                            onDragStart: e => e.preventDefault(),
                                            className: "pointer-events-none select-none object-cover"
                                        })
                                    })
                                }, l))
                            }), c.length > 1 && (0, r.jsxs)(r.Fragment, {
                                children: [(0, r.jsx)(x.am, {
                                    className: "left-2 h-5 w-5 rounded-full border-0 bg-black/60 text-white hover:bg-black/70 hover:text-white",
                                    icon: (0, r.jsx)(h.Z, {
                                        className: "h-4 w-4"
                                    })
                                }), (0, r.jsx)(x.Pz, {
                                    className: "right-2 h-5 w-5 rounded-full border-0 bg-black/60 text-white hover:bg-black/70 hover:text-white",
                                    icon: (0, r.jsx)(m.Z, {
                                        className: "h-4 w-4"
                                    })
                                }), (0, r.jsx)("div", {
                                    className: "absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5",
                                    children: c.map((e, t) => (0, r.jsx)("button", {
                                        onClick: () => l ? .scrollTo(t),
                                        className: (0, g.cn)("h-2 w-2 rounded-full transition-colors", o === t ? "bg-white" : "bg-white/50")
                                    }, t))
                                })]
                            })]
                        }) : (0, r.jsx)("div", {
                            className: "bg-ash-200 h-full w-full animate-pulse"
                        })
                    }), (0, r.jsx)("div", {
                        className: "flex w-full flex-col gap-1 p-4 pb-5",
                        children: (0, r.jsx)(d.default, {
                            href: `/projects/${t.slug}`,
                            target: "_blank",
                            className: "text-ash-900 line-clamp-2 font-pairing-primary text-base font-semibold hover:underline",
                            children: t.title
                        })
                    })]
                })
            }
            l(17994);
            let b = (0, n.forwardRef)((e, t) => {
                let {
                    projects: l,
                    activeProject: d,
                    onSelectProject: f,
                    isLoading: h = !1,
                    className: m,
                    hidePopup: x = !1,
                    controlSide: b = "right"
                } = e, v = (0, n.useRef)(null), w = (0, n.useRef)(null), [j, N] = (0, n.useState)(!1), [y, C] = (0, n.useState)({
                    zoom: 10,
                    bounds: null
                });
                (0, n.useImperativeHandle)(t, () => v.current), (0, n.useEffect)(() => {
                    j && d ? .latitude && d ? .longitude && v.current ? .flyTo({
                        center: [d.longitude, d.latitude],
                        zoom: 14,
                        duration: 1e3
                    })
                }, [d, j]), (0, n.useEffect)(() => {
                    if (!w.current || !j) return;
                    let e = new ResizeObserver(() => {
                        v.current ? .resize()
                    });
                    return e.observe(w.current), () => e.disconnect()
                }, [j]);
                let k = (0, n.useMemo)(() => {
                        let e = new i.Z({
                                radius: 60,
                                maxZoom: 16,
                                minPoints: 3
                            }),
                            t = l.filter(e => e.latitude && e.longitude).map(e => ({
                                type: "Feature",
                                properties: {
                                    id: e.id,
                                    pin: e
                                },
                                geometry: {
                                    type: "Point",
                                    coordinates: [e.longitude, e.latitude]
                                }
                            }));
                        return e.load(t), e
                    }, [l]),
                    z = (0, n.useMemo)(() => y.bounds ? k.getClusters(y.bounds, Math.floor(y.zoom)) : [], [k, y]),
                    P = () => {
                        let e = v.current ? .getBounds();
                        e && C({
                            zoom: v.current ? .getZoom() ? ? 10,
                            bounds: [e.getWest(), e.getSouth(), e.getEast(), e.getNorth()]
                        })
                    };
                return (0, r.jsxs)("div", {
                    ref: w,
                    className: (0, g.cn)("relative h-full w-full overflow-hidden rounded-dynamic", m),
                    children: [(0, r.jsx)("div", {
                        className: (0, g.cn)("absolute top-6 z-20 flex select-none items-center justify-center", "left" === b ? "left-6" : "right-6"),
                        children: (0, r.jsx)("div", {
                            className: "flex flex-col items-center gap-2",
                            children: (0, r.jsxs)("div", {
                                className: "flex flex-col items-center",
                                children: [(0, r.jsx)(u.z, {
                                    className: "text-ash-700 border-ash-300 hover:bg-ash-100 hover:text-ash-900 inline-flex whitespace-nowrap rounded-full rounded-b-none border bg-white !p-2.5 text-base font-semibold leading-6 tracking-tight text-black transition-all duration-200 ease-in-out",
                                    onClick: () => {
                                        v.current ? .zoomIn()
                                    },
                                    children: (0, r.jsx)(a.Z, {
                                        className: "h-5 w-5"
                                    })
                                }), (0, r.jsx)(u.z, {
                                    className: "text-ash-700 border-ash-300 hover:bg-ash-100 hover:text-ash-900 inline-flex whitespace-nowrap rounded-full rounded-t-none border bg-white !p-2.5 text-base font-semibold leading-6 tracking-tight text-black transition-all duration-200 ease-in-out",
                                    onClick: () => {
                                        v.current ? .zoomOut()
                                    },
                                    children: (0, r.jsx)(o.Z, {
                                        className: "h-5 w-5"
                                    })
                                })]
                            })
                        })
                    }), !h && (0, r.jsxs)(s.ZP, {
                        ref: v,
                        mapboxAccessToken: "pk.eyJ1IjoibWl0Y2hlbGxyZWJvbHQiLCJhIjoiY21pNmk3NzUzMDBiZTJqb2ZtMnJpbXg0aiJ9.XiP032lsxuMppZTCmz4p_g",
                        initialViewState: {
                            longitude: l[0] ? .longitude ? ? -98.5795,
                            latitude: l[0] ? .latitude ? ? 39.8282,
                            zoom: l ? .length > 0 ? 10 : 2
                        },
                        style: {
                            width: "100%",
                            height: "100%"
                        },
                        mapStyle: "mapbox://styles/mitchellrebolt/cmi6ilya300dx01ry7u4rccay",
                        cooperativeGestures: !0,
                        onClick: e => {
                            e.originalEvent.target === v.current ? .getCanvas() && f && f(null)
                        },
                        onMoveEnd: P,
                        onLoad: () => {
                            P(), N(!0)
                        },
                        children: [z.map(e => {
                            let [t, l] = e.geometry.coordinates, n = e.properties;
                            if (n.cluster && void 0 !== n.cluster_id) return (0, r.jsx)(s.Jx, {
                                longitude: t,
                                latitude: l,
                                onClick: e => {
                                    e.originalEvent.stopPropagation();
                                    let r = k.getClusterExpansionZoom(n.cluster_id);
                                    v.current ? .easeTo({
                                        center: [t, l],
                                        zoom: r
                                    })
                                },
                                style: {
                                    cursor: "pointer"
                                },
                                children: (0, r.jsx)("div", {
                                    className: "flex min-h-10 min-w-10 items-center justify-center rounded-full border-2 border-derivative-500 bg-black text-xl font-semibold leading-none text-white",
                                    children: n.point_count
                                })
                            }, `cluster-${n.cluster_id}`);
                            let a = n.pin;
                            return (0, r.jsx)(s.Jx, {
                                longitude: t,
                                latitude: l,
                                anchor: "bottom",
                                onClick: e => {
                                    e.originalEvent.stopPropagation(), f && f(a)
                                },
                                style: {
                                    cursor: "pointer"
                                },
                                children: (0, r.jsx)(c, {
                                    className: (0, g.cn)("text-black", d ? .id === a ? .id && "text-derivative-500")
                                })
                            }, a ? .id)
                        }), !x && d && f && null != d.latitude && null != d.longitude && (0, r.jsx)(s.GI, {
                            longitude: d.longitude,
                            latitude: d.latitude,
                            anchor: "bottom-right",
                            offset: [0, -60],
                            closeButton: !1,
                            className: "project-popup",
                            children: (0, r.jsx)(p, {
                                activeProject: d
                            })
                        })]
                    })]
                })
            });
            b.displayName = "ProjectsMap"
        },
        39478: function(e, t, l) {
            l.d(t, {
                E: function() {
                    return n
                }
            });
            var r = l(21990);

            function n(e) {
                let [t, l] = (0, r.useState)(null), n = (0, r.useRef)(null), a = (0, r.useRef)(null), o = (0, r.useRef)(new Map), s = (0, r.useMemo)(() => e ? .filter(e => e.latitude && e.longitude && !e.hiddenAt) ? ? [], [e]);
                return {
                    activeProject: t,
                    geotaggedProjectsWithRandomizedPins: (0, r.useMemo)(() => s.map(e => ({ ...e,
                        latitude: e.latitude + (.008 * Math.random() - .004),
                        longitude: e.longitude + (.008 * Math.random() - .004)
                    })), [s]),
                    handleSelectProject: (0, r.useCallback)(e => {
                        if (l(e), !e) return;
                        let t = o.current.get(e.id),
                            r = a.current;
                        if (t && r) {
                            let e = t.offsetTop - r.offsetTop - r.clientHeight / 2 + t.clientHeight / 2;
                            r.scrollTo({
                                top: e,
                                behavior: "smooth"
                            })
                        }
                    }, []),
                    mapRef: n,
                    listContainerRef: a,
                    projectRefs: o
                }
            }
        },
        18805: function(e, t, l) {
            l.d(t, {
                z: function() {
                    return c
                }
            });
            var r = l(67842),
                n = l(21990),
                a = l(15211),
                o = l(83307),
                s = l(13535);
            let i = (0, o.j)("inline-flex items-center justify-center whitespace-nowrap rounded-dynamic text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50", {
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
                c = n.forwardRef((e, t) => {
                    let {
                        className: l,
                        variant: n,
                        size: o,
                        asChild: c = !1,
                        ...u
                    } = e, d = c ? a.g7 : "button";
                    return (0, r.jsx)(d, {
                        className: (0, s.cn)(i({
                            variant: n,
                            size: o,
                            className: l
                        })),
                        ref: t,
                        ...u
                    })
                });
            c.displayName = "Button"
        },
        76725: function(e, t, l) {
            l.d(t, {
                KI: function() {
                    return f
                },
                Pz: function() {
                    return x
                },
                am: function() {
                    return m
                },
                d$: function() {
                    return h
                },
                lr: function() {
                    return d
                }
            });
            var r = l(67842),
                n = l(21990),
                a = l(99971),
                o = l(47471),
                s = l(13535),
                i = l(18805);
            let c = n.createContext(null);

            function u() {
                let e = n.useContext(c);
                if (!e) throw Error("useCarousel must be used within a <Carousel />");
                return e
            }
            let d = n.forwardRef((e, t) => {
                let {
                    orientation: l = "horizontal",
                    opts: a,
                    setApi: i,
                    plugins: u,
                    className: d,
                    children: f,
                    ...h
                } = e, [m, x] = (0, o.Z)({ ...a,
                    axis: "horizontal" === l ? "x" : "y"
                }, u), [g, p] = n.useState(!1), [b, v] = n.useState(!1), w = n.useCallback(e => {
                    e && (p(e.canScrollPrev()), v(e.canScrollNext()))
                }, []), j = n.useCallback(() => {
                    x ? .scrollPrev()
                }, [x]), N = n.useCallback(() => {
                    x ? .scrollNext()
                }, [x]), y = n.useCallback(e => {
                    "ArrowLeft" === e.key ? (e.preventDefault(), j()) : "ArrowRight" === e.key && (e.preventDefault(), N())
                }, [j, N]);
                return n.useEffect(() => {
                    x && i && i(x)
                }, [x, i]), n.useEffect(() => {
                    if (x) return w(x), x.on("reInit", w), x.on("select", w), () => {
                        x ? .off("select", w)
                    }
                }, [x, w]), (0, r.jsx)(c.Provider, {
                    value: {
                        carouselRef: m,
                        api: x,
                        opts: a,
                        orientation: l || (a ? .axis === "y" ? "vertical" : "horizontal"),
                        scrollPrev: j,
                        scrollNext: N,
                        canScrollPrev: g,
                        canScrollNext: b
                    },
                    children: (0, r.jsx)("div", {
                        ref: t,
                        onKeyDownCapture: y,
                        className: (0, s.cn)("relative", d),
                        role: "region",
                        "aria-roledescription": "carousel",
                        ...h,
                        children: f
                    })
                })
            });
            d.displayName = "Carousel";
            let f = n.forwardRef((e, t) => {
                let {
                    className: l,
                    ...n
                } = e, {
                    carouselRef: a,
                    orientation: o
                } = u();
                return (0, r.jsx)("div", {
                    ref: a,
                    className: "overflow-hidden",
                    children: (0, r.jsx)("div", {
                        ref: t,
                        className: (0, s.cn)("flex", "horizontal" === o ? "-ml-4" : "-mt-4 flex-col", l),
                        ...n
                    })
                })
            });
            f.displayName = "CarouselContent";
            let h = n.forwardRef((e, t) => {
                let {
                    className: l,
                    ...n
                } = e, {
                    orientation: a
                } = u();
                return (0, r.jsx)("div", {
                    ref: t,
                    role: "group",
                    "aria-roledescription": "slide",
                    className: (0, s.cn)("min-w-0 shrink-0 grow-0 basis-full", "horizontal" === a ? "pl-4" : "pt-4", l),
                    ...n
                })
            });
            h.displayName = "CarouselItem";
            let m = n.forwardRef((e, t) => {
                let {
                    className: l,
                    variant: n = "outline",
                    size: o = "icon",
                    icon: c,
                    ...d
                } = e, {
                    orientation: f,
                    scrollPrev: h,
                    canScrollPrev: m,
                    canScrollNext: x
                } = u();
                return (m || x) && (0, r.jsxs)(i.z, {
                    ref: t,
                    variant: n,
                    size: o,
                    className: (0, s.cn)("absolute  h-8 w-8 rounded-dynamic", "horizontal" === f ? "-left-12 top-1/2 -translate-y-1/2" : "-top-12 left-1/2 -translate-x-1/2 rotate-90", l),
                    disabled: !m,
                    onClick: h,
                    ...d,
                    children: [c || (0, r.jsx)(a.Y4O, {
                        className: "h-4 w-4"
                    }), (0, r.jsx)("span", {
                        className: "sr-only",
                        children: "Previous slide"
                    })]
                })
            });
            m.displayName = "CarouselPrevious";
            let x = n.forwardRef((e, t) => {
                let {
                    className: l,
                    variant: n = "outline",
                    size: o = "icon",
                    icon: c,
                    ...d
                } = e, {
                    orientation: f,
                    scrollNext: h,
                    canScrollNext: m,
                    canScrollPrev: x
                } = u();
                return (m || x) && (0, r.jsxs)(i.z, {
                    ref: t,
                    variant: n,
                    size: o,
                    className: (0, s.cn)("absolute h-8 w-8 rounded-dynamic", "horizontal" === f ? "-right-12 top-1/2 -translate-y-1/2" : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90", l),
                    disabled: !m,
                    onClick: h,
                    ...d,
                    children: [c || (0, r.jsx)(a.LZ3, {
                        className: "h-4 w-4"
                    }), (0, r.jsx)("span", {
                        className: "sr-only",
                        children: "Next slide"
                    })]
                })
            });
            x.displayName = "CarouselNext"
        }
    }
]);