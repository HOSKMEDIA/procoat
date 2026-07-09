"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7209], {
        47209: function(e, r, t) {
            t.r(r), t.d(r, {
                addRandomPhotosToServices: function() {
                    return P
                },
                default: function() {
                    return S
                },
                getGridCols: function() {
                    return I
                },
                isVariantAvailable: function() {
                    return A
                }
            });
            var s = t(67842),
                a = t(92344),
                i = t(15762),
                l = t(292),
                n = t(29548),
                c = t(26538),
                o = t(13535);
            let d = e => e <= 1 ? "" : 2 === e ? "sm:basis-1/2" : 3 === e ? "sm:basis-1/2 lg:basis-1/3" : 4 === e ? "sm:basis-1/2 lg:basis-1/4" : e <= 6 ? "sm:basis-1/2 lg:basis-1/3" : e <= 8 ? "sm:basis-1/2 lg:basis-1/4" : e >= 9 ? "sm:basis-1/2 lg:basis-1/3" : void 0;
            var g = t(18805),
                m = t(48326);

            function x(e) {
                let {
                    className: r = ""
                } = e;
                return (0, s.jsxs)("svg", {
                    width: "100%",
                    height: "100%",
                    viewBox: "0 0 1440 742",
                    fill: "none",
                    preserveAspectRatio: "xMidYMid slice",
                    className: r,
                    children: [(0, s.jsx)("rect", {
                        opacity: "0.3",
                        width: "1440",
                        height: "741.3",
                        fill: "url(#pattern0_458_1421)"
                    }), (0, s.jsxs)("defs", {
                        children: [(0, s.jsx)("pattern", {
                            id: "pattern0_458_1421",
                            patternContentUnits: "objectBoundingBox",
                            width: "0.0472222",
                            height: "0.0789154",
                            children: (0, s.jsx)("use", {
                                href: "#image0_458_1421",
                                transform: "scale(0.000347222 0.000674491)"
                            })
                        }), (0, s.jsx)("image", {
                            id: "image0_458_1421",
                            width: "136",
                            height: "117",
                            href: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIgAAAB1CAMAAACiaFmnAAABblBMVEVHcEzGxsbZ2dnX19fa2trY2NjV1dXU6em/v7/////f39/b29vb29vV2dnV2trY2Nj///+/v7/W1tbZ2dnb29vd3d3c3NzX19fU1NTX19fW1tbQ0NDZ2dnX19fX29va2tra2trl5eX////W1tbZ2dnY2NjX19fX19fV1dXd3d1/f3/U1NTb29vZ2dnZ2dnU39/G4uKqqqr////p6enX3NzW1tbd3d0AAADf39/T09Pb29vc3NzMzMzMzMza2trW1tbMzMza2trU1NTY2NjQ0NDa2trT09Pa2trY2NjW2trS0tLW29va2trd3d3V3Nzi4uLU1NTh4eHX19fk5OTIyMjb29vc3NzT29vV29vW1tbe3t7W1tbd3d3b29vS0tLX19fY2NjX19fS0tLc3NzY2NjZ3t7V2dnZ3d3W5OTV1dXd3d3W29vh4eHc3Nzi4uLPz8/U1NTZ2dnX19fZ2dnU1NTW3d3U3d3Z2dnX3NzT2dm+9bk3AAAAenRSTlMACRstPzsfDAQCECs6PjEUAQgZNkA2JQ0GJz8LIjRAOBwKAxMvPDpBMR4CEiQwNxgJAwQMMyYPAQgjOSwKBQ45DxUqNRYHHTEhOBc5KhclCSQaMxMOHTMdKzIvOC0yIhooIBEWLjc3NhMlJjIRNBIQDD5AKRgmHj00KZ2c6mwAAANLSURBVHgB7NtVe9tIFAbgLywIKFZaj0LCgkkOkzHMzMy4jP35C1dWu2CS1ifPji5n5tB7rYPPvrr6hsam5hbBcyRKcmtbe4egeI46Q2rXm7dhbyTr0Lq7tQ7mPevp7evXDdMqnCiW7bx7L0ui55XQ0tz04WPEGxhlsXjCdZIDg4WzoeH6hD4yOjY4Xng2YU+qUykj7SmQyUYacn2RfMbT7sT0zKzbMDfvqZrJLiy6ztJwYarxQTOpLevayudTxVVXS5qeosrwUmJ1JDLGPH0we01VU+tpy1MgH+nLNUSyGY/bRGgm527MbYqe3rJbi66zPTxUOBocSDrLO9ruvC8eQtUe8754CHv7B1V6iL54hPdlnYJH+HBHT1HwODziHtzjf+WBuv/A41g/KeYRRX3wHsenifpiHgxnQXvsn+c+9oaLeDAJXacBe5xPHS/sZYp4xC7wLhGwx9T5VlYs5nHhYOmyJ1iP8/1scQ91Ffkei4DH6g4ylkLA4+gQIOFxGAZIeIQFIh4CFQ/lFXtwD+7BPUQiHpBoeFiQaXik0UrCI72ONhIehox2Eh7yLDpIeLh9EEh49F1BIeFxfQOQ8LgRQMNjXiHiobxiD+7BPbiH6KcHxPR6hR7o9NNDnL+9u6/IQ0HIT4/NuY2H+0o8lHmofnrMNTyea08VeAg36PLT41l9eKnI4+Yab/z0UL96sSvyuOrDWxIefTmESXi4dwAJj7tmgIRHqIeIR49CxEOopQf3SKk0PFJT6tLXpXh80xywh7r2baYEj7PrsYA9Ju3O4h6rs9dS0B42ixb1WHWWvgvcYyL6bx5gf3qoFzFWWw8FsT89LiQWra2HhTgJD+t7/EDCo+cSP5LwuPwJayQ8Pur4mYSH7qKThMdiHCDhEe8ASHjEGBEPRsUjyj24B/fgHlV7oIeGRxS9NDwY+kh4sBj6SXh0xKGT8IgnYJDwUF2YJDxcBxYJDy0JBOQxzqQyPJIDCMhjfHDsl5GHkj3MwcA8xn7dWS7dYzA4j9EdtQyPce7BPbhH+R4KFQ+Lhgdg0/AYgkPCQxnGJxIew/X4VAMP91RLfrnVA+ev/zssa8F6LOqJUPrLLSf8PmX08EirqOSnbXjIF2PZ5QQAqNQWii6facUAAAAASUVORK5CYII="
                        })]
                    })]
                })
            }
            var u = t(21990);
            let h = u.forwardRef((e, r) => {
                let {
                    className: t,
                    ...a
                } = e;
                return (0, s.jsx)("div", {
                    ref: r,
                    className: (0, o.cn)("rounded-dynamic border bg-card text-card-foreground shadow", t),
                    ...a
                })
            });
            h.displayName = "Card", u.forwardRef((e, r) => {
                let {
                    className: t,
                    ...a
                } = e;
                return (0, s.jsx)("div", {
                    ref: r,
                    className: (0, o.cn)("flex flex-col space-y-1.5 p-6", t),
                    ...a
                })
            }).displayName = "CardHeader", u.forwardRef((e, r) => {
                let {
                    className: t,
                    ...a
                } = e;
                return (0, s.jsx)("h3", {
                    ref: r,
                    className: (0, o.cn)("font-semibold leading-none tracking-tight", t),
                    ...a
                })
            }).displayName = "CardTitle", u.forwardRef((e, r) => {
                let {
                    className: t,
                    ...a
                } = e;
                return (0, s.jsx)("p", {
                    ref: r,
                    className: (0, o.cn)("text-sm text-muted-foreground", t),
                    ...a
                })
            }).displayName = "CardDescription", u.forwardRef((e, r) => {
                let {
                    className: t,
                    ...a
                } = e;
                return (0, s.jsx)("div", {
                    ref: r,
                    className: (0, o.cn)("p-6 pt-0", t),
                    ...a
                })
            }).displayName = "CardContent", u.forwardRef((e, r) => {
                let {
                    className: t,
                    ...a
                } = e;
                return (0, s.jsx)("div", {
                    ref: r,
                    className: (0, o.cn)("flex items-center p-6 pt-0", t),
                    ...a
                })
            }).displayName = "CardFooter";
            var b = t(75375),
                f = e => {
                    let {
                        services: r,
                        content: t
                    } = e, [a, l] = (0, u.useState)(r[0]), [c, o] = (0, u.useState)(null), d = e => {
                        o(a), l(e)
                    };
                    return (0, s.jsxs)("div", {
                        className: "grab-services-section relative min-h-[700px] w-full overflow-hidden bg-white",
                        children: [c && (0, s.jsx)("div", {
                            className: "grab-services-previous-image absolute inset-0",
                            children: (0, s.jsx)(n.default, {
                                src: c.photo,
                                alt: c.name,
                                fill: !0,
                                className: "grab-service-image object-cover",
                                priority: !0
                            })
                        }), (0, s.jsx)("div", {
                            className: "grab-services-active-image absolute inset-0 animate-fade-in-right",
                            children: (0, s.jsx)(n.default, {
                                src: a.photo,
                                alt: a.name,
                                fill: !0,
                                className: "grab-service-image object-cover",
                                priority: !0
                            })
                        }, a.id), (0, s.jsx)("div", {
                            className: "grab-services-overlay absolute inset-0 bg-gradient-to-b from-derivative-900/80 to-derivative-900/20 md:bg-gradient-to-r"
                        }), (0, s.jsxs)("div", {
                            className: "grab-services-container mx-auto h-full max-w-7xl py-16",
                            children: [(0, s.jsx)("div", {
                                className: "grab-services-grid absolute inset-0 z-20 flex flex-col divide-y divide-white/60 md:flex-row md:divide-x md:divide-y-0",
                                children: r.map((e, t) => (0, s.jsxs)(i.default, {
                                    href: `/services/${e.slug}`,
                                    className: "grab-service-link group relative flex flex-1 cursor-pointer items-end justify-end p-4 py-20 transition-all duration-300",
                                    onMouseEnter: () => d(e),
                                    children: [(0, s.jsx)("div", {
                                        className: `absolute bottom-0 left-0 h-[1px] w-full sm:right-0 sm:top-0 sm:h-full sm:w-[1px] ${e.id===r.length?"hidden":""} grab-service-divider -z-10 bg-gradient-to-r from-white/0 via-white to-white/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:bg-gradient-to-b`
                                    }), (0, s.jsxs)("span", {
                                        className: `-rotate-90 transform whitespace-nowrap text-sm font-medium uppercase tracking-wider text-white transition-all duration-300 ${a.id===e.id?"text-white":"text-white/60 group-hover:text-white"} grab-service-number`,
                                        children: ["Service ", t + 1]
                                    })]
                                }, e.id))
                            }), (0, s.jsx)("div", {
                                className: "grab-services-content pointer-events-none relative z-20 flex h-full flex-col px-4 sm:px-6 lg:px-8",
                                children: (0, s.jsxs)("div", {
                                    className: "grab-services-header flex max-w-3xl flex-col gap-8",
                                    children: [(0, s.jsxs)("p", {
                                        className: "grab-services-label font-pairing-secondary text-xs font-bold uppercase tracking-widest text-white/80",
                                        children: ["— ", t.header]
                                    }), (0, s.jsxs)("div", {
                                        className: "grab-service-content flex animate-fade-in-right flex-col gap-8",
                                        children: [(0, s.jsxs)("div", {
                                            className: "flex flex-col gap-8",
                                            children: [(0, s.jsx)("h3", {
                                                className: "grab-service-name font-pairing-primary text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl md:text-7xl",
                                                children: a.name
                                            }), (0, s.jsx)("p", {
                                                className: "grab-service-description max-w-sm font-pairing-secondary text-lg text-white/90 sm:text-xl",
                                                children: a.blurb
                                            })]
                                        }), (0, s.jsx)("div", {
                                            className: "grab-service-button-wrapper pointer-events-auto inline-block w-fit",
                                            children: (0, s.jsxs)(g.z, {
                                                variant: "link",
                                                className: "grab-service-button w-fit items-center p-0 font-bold text-white underline",
                                                children: ["Learn more", (0, s.jsx)(b.Z, {
                                                    className: "grab-service-arrow ml-2 h-4 w-4"
                                                })]
                                            })
                                        })]
                                    }, a.id)]
                                })
                            })]
                        })]
                    })
                },
                v = t(94537),
                p = t(9764),
                y = t(54670),
                j = t(76725),
                w = t(14665),
                N = e => {
                    let {
                        services: r,
                        primaryColor: t,
                        groups: a
                    } = e, l = (0, o.pt)(t), n = a || (0, o.jA)(r), [c, d] = (0, u.useState)(n[0] || null);
                    (0, u.useEffect)(() => {
                        n.length > 0 ? c && n.find(e => e.key === c.key) || d(n[0]) : d(null)
                    }, [n, c]);
                    let g = c ? r.filter(e => (0, o.rE)(e).key === c.key) : [],
                        [m, x] = (0, u.useState)(null),
                        [h, b] = (0, u.useState)(!1),
                        [f, N] = (0, u.useState)(!1);
                    return (0, u.useEffect)(() => {
                        if (!m) return;
                        let e = () => {
                            b(m.canScrollPrev()), N(m.canScrollNext())
                        };
                        return e(), m.on("reInit", e), m.on("select", e), () => {
                            m.off("select", e), m.off("reInit", e)
                        }
                    }, [m]), (0, u.useEffect)(() => {
                        m ? .scrollTo(0)
                    }, [c, m]), (0, s.jsxs)(s.Fragment, {
                        children: [n.length > 0 && (0, s.jsx)("div", {
                            className: "grab-services-tabs z-20 -mt-[8rem] lg:relative lg:-mt-12",
                            children: (0, s.jsx)("div", {
                                className: (0, o.cn)("grab-services-tabs-container px-4 md:px-0 lg:mx-auto lg:max-w-7xl", n.length > 3 && "lg:overflow-x-auto"),
                                children: (0, s.jsx)(w.mQ, {
                                    value: c ? .key || "",
                                    onValueChange: e => {
                                        let r = n.find(r => r.key === e);
                                        r && d(r)
                                    },
                                    className: "w-full lg:bg-transparent lg:pb-0",
                                    children: (0, s.jsx)(w.dr, {
                                        className: (0, o.cn)("relative z-20 mb-2 flex h-auto w-full rounded-2xl bg-white p-2 shadow-md", "flex-col gap-2 lg:inline-flex lg:h-auto lg:min-w-max lg:flex-row lg:gap-0 lg:max-h-none lg:overflow-y-visible lg:overflow-x-visible", n.length > 3 && "max-h-[232px] overflow-y-auto"),
                                        children: n.map(e => {
                                            let r = c ? .key === e.key;
                                            return (0, s.jsxs)(w.SP, {
                                                value: e.key,
                                                className: (0, o.cn)("grab-service-tab flex w-full min-w-0 items-center justify-center gap-2.5 px-4 py-5 transition-all lg:flex-1 lg:px-14", n.length > 3 && "lg:min-w-[325px]", "data-[state=active]:bg-primary data-[state=inactive]:bg-white", r ? "rounded-xl" : "rounded-2xl"),
                                                style: r ? {
                                                    backgroundColor: t
                                                } : {
                                                    backgroundColor: "white"
                                                },
                                                children: [(0, s.jsx)(v.Z, {
                                                    className: "aspect-square h-8 w-8 flex-shrink-0",
                                                    style: {
                                                        color: r ? l : t
                                                    }
                                                }), (0, s.jsx)("span", {
                                                    className: "font-pairing-primary text-xl font-bold leading-6 tracking-[-0.4px]",
                                                    style: {
                                                        color: r ? l : t
                                                    },
                                                    children: e.name
                                                })]
                                            }, e.key)
                                        })
                                    })
                                })
                            })
                        }), g.length > 0 && (0, s.jsx)("div", {
                            className: "grab-services-carousel-section relative z-0 bg-white px-4 py-4 md:px-6 md:py-12 lg:py-8",
                            children: (0, s.jsxs)("div", {
                                className: "grab-services-carousel-container relative z-0 mx-auto max-w-7xl",
                                children: [(0, s.jsx)("nav", {
                                    className: "sr-only",
                                    "aria-label": "Services navigation",
                                    children: (0, s.jsx)("ul", {
                                        children: g.filter(e => e.slug && e.name).map(e => (0, s.jsx)("li", {
                                            children: (0, s.jsx)(i.default, {
                                                href: `/services/${e.slug}`,
                                                children: e.name
                                            })
                                        }, e.slug))
                                    })
                                }), (0, s.jsxs)(j.lr, {
                                    className: "grab-services-carousel w-full",
                                    setApi: x,
                                    opts: {
                                        align: "start",
                                        slidesToScroll: "auto"
                                    },
                                    children: [(0, s.jsx)(j.KI, {
                                        className: "-ml-2 md:-ml-4",
                                        children: g.filter(e => e.slug && e.name).map(e => (0, s.jsx)(j.d$, {
                                            className: "basis-full pl-2 md:pl-4 lg:basis-1/3",
                                            children: (0, s.jsx)("article", {
                                                children: (0, s.jsx)(i.default, {
                                                    href: `/services/${e.slug}`,
                                                    className: "grab-service-card group relative flex min-h-[329.68px] w-full flex-col items-start justify-end overflow-hidden rounded-xl bg-cover bg-center bg-no-repeat p-5 md:h-auto md:min-h-[400px] md:rounded-2xl md:p-6",
                                                    style: {
                                                        backgroundImage: e.photo ? `linear-gradient(180deg, rgba(0, 0, 0, 0.00) 0%, rgba(0, 0, 0, 0.37) 37%), url(${e.photo})` : void 0
                                                    },
                                                    "aria-label": `View ${e.name} service`,
                                                    children: (0, s.jsx)("h3", {
                                                        className: "grab-service-label m-0 w-full font-pairing-primary text-2xl font-semibold leading-8 tracking-[-0.48px] text-white opacity-100 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100",
                                                        children: e.name
                                                    })
                                                })
                                            })
                                        }, e.slug))
                                    }), (h || f) && (0, s.jsxs)(s.Fragment, {
                                        children: [(0, s.jsx)("button", {
                                            onClick: () => m ? .scrollPrev(),
                                            disabled: !h,
                                            className: (0, o.cn)("grab-carousel-prev absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg transition-all hover:scale-110 disabled:cursor-not-allowed disabled:opacity-50", "left-2 lg:-left-4"),
                                            "aria-label": "Previous slide",
                                            children: (0, s.jsx)(p.Z, {
                                                className: "h-5 w-5 text-primary"
                                            })
                                        }), (0, s.jsx)("button", {
                                            onClick: () => m ? .scrollNext(),
                                            disabled: !f,
                                            className: (0, o.cn)("grab-carousel-next absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg transition-all hover:scale-110 disabled:cursor-not-allowed disabled:opacity-50", "right-2 lg:-right-4"),
                                            "aria-label": "Next slide",
                                            children: (0, s.jsx)(y.Z, {
                                                className: "h-5 w-5 text-primary"
                                            })
                                        })]
                                    })]
                                })]
                            })
                        })]
                    })
                },
                k = e => {
                    let {
                        primaryColor: r,
                        textColor: t,
                        groups: a,
                        servicesByGroup: l,
                        content: n
                    } = e, [c, d] = (0, u.useState)(a[0] || null), [g, m] = (0, u.useState)(null), [x, h] = (0, u.useState)(!1), [b, f] = (0, u.useState)(!1), v = (0, u.useRef)(null), p = (0, u.useRef)(null), j = (0, u.useRef)(new Map), w = (0, u.useRef)({
                        selectedGroup: c,
                        selectedService: g
                    });
                    (0, u.useEffect)(() => {
                        w.current = {
                            selectedGroup: c,
                            selectedService: g
                        }
                    }, [c, g]), (0, u.useEffect)(() => {
                        let e = v.current;
                        if (!e) return;
                        let r = new IntersectionObserver(e => {
                            let [r] = e;
                            return f(r.isIntersecting)
                        }, {
                            threshold: .2
                        });
                        return r.observe(e), () => r.disconnect()
                    }, []), (0, u.useEffect)(() => {
                        a.length > 0 ? c && a.find(e => e.key === c.key) || d(a[0]) : d(null)
                    }, [a, c]);
                    let N = c && l[c.key] || [];
                    (0, u.useEffect)(() => {
                        if (0 === N.length) {
                            m(null);
                            return
                        }
                        g && N.some(e => e.slug === g.slug) || m(N[0])
                    }, [c ? .key, N, g]), (0, u.useEffect)(() => {
                        if (!g ? .slug) return;
                        let e = setTimeout(() => {
                            let e = j.current.get(g.slug);
                            if (!e) return;
                            let r = p.current;
                            if (!r) return;
                            let t = e.getBoundingClientRect(),
                                s = r.getBoundingClientRect(),
                                a = t.top < s.top,
                                i = t.bottom > s.bottom;
                            (a || i) && e.scrollIntoView({
                                behavior: "smooth",
                                block: "nearest"
                            })
                        }, 100);
                        return () => clearTimeout(e)
                    }, [g ? .slug]), (0, u.useEffect)(() => {
                        if (!g || !N.length) return;
                        let e = (N.findIndex(e => e.slug === g.slug) + 1) % N.length,
                            r = N[e];
                        r ? .photo && (new Image().src = r.photo)
                    }, [g, N]), (0, u.useEffect)(() => {
                        if (x || !b || 0 === a.length) return;
                        let e = setInterval(() => {
                            let {
                                selectedGroup: e,
                                selectedService: r
                            } = w.current;
                            if (!e) return;
                            let t = l[e.key] || [];
                            if (0 === t.length) {
                                let r = a.findIndex(r => r.key === e.key);
                                d(a[(r + 1) % a.length]);
                                return
                            }
                            let s = t.findIndex(e => e.slug === r ? .slug);
                            if (-1 === s || s >= t.length - 1) {
                                let r = a.findIndex(r => r.key === e.key);
                                d(a[(r + 1) % a.length])
                            } else m(t[s + 1])
                        }, 3e3);
                        return () => clearInterval(e)
                    }, [x, b, a, l]);
                    let k = (0, o.a7)(r, .8),
                        z = (0, o.r5)(r, 30),
                        C = (0, o.a7)(z, .6),
                        A = (0, o.pt)(z),
                        S = g ? .photo ? `linear-gradient(180deg, ${C} 0%, ${C} 100%), url(${g.photo})` : void 0,
                        P = () => h(!0),
                        I = e => {
                            P(), m(e)
                        },
                        R = e => {
                            P(), d(e)
                        };
                    return (0, s.jsxs)("div", {
                        ref: v,
                        className: "flex flex-col lg:flex-row lg:items-stretch",
                        onMouseEnter: P,
                        onMouseLeave: () => h(!1),
                        children: [(0, s.jsxs)("div", {
                            className: "mb-6 flex flex-col justify-between lg:mb-0 lg:mr-6 lg:w-[435px] lg:shrink-0",
                            children: [(0, s.jsxs)("div", {
                                className: "mb-6 lg:mb-0",
                                children: [n ? .overline && (0, s.jsx)("p", {
                                    className: "grab-services-overline mb-4 font-pairing-primary text-base font-semibold uppercase leading-5 tracking-tight text-derivative-400 md:text-xl md:leading-6",
                                    children: n.overline
                                }), n ? .header && (0, s.jsx)("h2", {
                                    className: "grab-services-title mb-4 font-pairing-secondary text-3xl font-bold leading-10 tracking-tighter text-derivative-900 md:text-5xl md:leading-[3.5rem]",
                                    children: n.header
                                })]
                            }), a.length > 0 && (0, s.jsx)("div", {
                                className: "grab-services-variant7-tabs",
                                role: "tablist",
                                "aria-label": "Service categories",
                                children: (0, s.jsx)("div", {
                                    className: "flex flex-col gap-2",
                                    children: a.map(e => {
                                        let a = c ? .key === e.key;
                                        return (0, s.jsxs)("button", {
                                            role: "tab",
                                            id: `tab-${e.key}`,
                                            "aria-selected": a,
                                            "aria-controls": "services-tabpanel",
                                            onClick: () => R(e),
                                            className: (0, o.cn)("grab-service-group-tab flex items-center rounded-lg transition-all", "w-full justify-center px-4 py-3 lg:h-[72px] lg:w-[435px] lg:justify-between lg:p-6", a ? "shadow-md" : "border border-neutral-200 bg-transparent hover:bg-gray-50 lg:border-0"),
                                            style: a ? {
                                                backgroundColor: r,
                                                color: t
                                            } : {
                                                color: r
                                            },
                                            children: [(0, s.jsx)("span", {
                                                className: "text-center font-pairing-primary text-lg font-semibold lg:flex-1 lg:text-left",
                                                children: e.name
                                            }), (0, s.jsx)(y.Z, {
                                                className: (0, o.cn)("hidden h-5 w-5 flex-shrink-0 lg:block", a ? "opacity-100" : "opacity-0"),
                                                style: {
                                                    color: a ? t : "transparent"
                                                },
                                                "aria-hidden": "true"
                                            })]
                                        }, e.key)
                                    })
                                })
                            })]
                        }), (0, s.jsx)("div", {
                            className: "w-full min-w-0 flex-1",
                            children: N.length > 0 && (0, s.jsxs)("div", {
                                role: "tabpanel",
                                id: "services-tabpanel",
                                "aria-labelledby": `tab-${c?.key}`,
                                className: (0, o.cn)("grab-services-variant7-list relative w-full overflow-hidden rounded-lg", "h-[560px] lg:max-w-[893px]", "flex flex-col p-6"),
                                style: {
                                    backgroundColor: C
                                },
                                children: [(0, s.jsx)("div", {
                                    className: "absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-500 ease-in-out",
                                    style: {
                                        backgroundImage: S,
                                        opacity: S ? 1 : 0
                                    },
                                    "aria-hidden": "true"
                                }), (0, s.jsx)("div", {
                                    ref: p,
                                    className: (0, o.cn)("scrollbar-thin relative z-10 min-h-0 w-full flex-1 overflow-y-auto", N.length > 5 && "pr-2.5"),
                                    children: (0, s.jsx)("ul", {
                                        className: "flex flex-col",
                                        "aria-label": `Services in ${c?.name||"selected category"}`,
                                        children: N.map(e => {
                                            let t = g ? .slug === e.slug;
                                            return (0, s.jsx)("li", {
                                                ref: r => {
                                                    r ? j.current.set(e.slug, r) : j.current.delete(e.slug)
                                                },
                                                children: (0, s.jsxs)(i.default, {
                                                    href: `/services/${e.slug}`,
                                                    onClick: () => I(e),
                                                    onMouseEnter: () => I(e),
                                                    onFocus: () => I(e),
                                                    className: (0, o.cn)("grab-service-item group flex items-center justify-between gap-4 rounded-lg p-6 transition-all", !t && "bg-transparent hover:bg-white/90 hover:shadow-md", t && "shadow-lg"),
                                                    style: {
                                                        backgroundColor: t ? k : "transparent"
                                                    },
                                                    "aria-label": `${e.name}${e.blurb?`: ${e.blurb}`:""}`,
                                                    "aria-current": t ? "page" : void 0,
                                                    children: [(0, s.jsxs)("div", {
                                                        className: "min-w-0 flex-1",
                                                        children: [(0, s.jsx)("h3", {
                                                            className: "grab-service-name mb-2 font-pairing-primary text-xl font-bold leading-6 tracking-tight",
                                                            style: {
                                                                color: A
                                                            },
                                                            children: e.name
                                                        }), e.blurb && (0, s.jsx)("p", {
                                                            className: "grab-service-description font-pairing-secondary text-sm font-normal leading-5 tracking-tight opacity-70",
                                                            style: {
                                                                color: A
                                                            },
                                                            children: e.blurb
                                                        })]
                                                    }), (0, s.jsx)("div", {
                                                        className: (0, o.cn)("flex aspect-square h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white p-1 transition-opacity", t ? "opacity-100" : "opacity-0 group-hover:opacity-100"),
                                                        "aria-hidden": "true",
                                                        children: (0, s.jsx)(y.Z, {
                                                            className: "h-4 w-4 shrink-0",
                                                            style: {
                                                                color: r
                                                            }
                                                        })
                                                    })]
                                                })
                                            }, `${c?.key}-${e.slug}`)
                                        })
                                    }, c ? .key || "no-group")
                                })]
                            })
                        })]
                    })
                };
            let z = {
                    0: e => {
                        let {
                            content: r,
                            website: t
                        } = e, {
                            services: n
                        } = t;
                        return (0, s.jsx)("div", {
                            className: "grab-services-section bg-white py-16 sm:py-20",
                            children: (0, s.jsxs)(a.Z, {
                                className: "grab-services-container sm:px-4 xl:px-0",
                                children: [(0, s.jsx)("span", {
                                    className: "section-intro grab-services-label",
                                    children: "Services"
                                }), (0, s.jsx)("h2", {
                                    className: "grab-services-title mb-8 font-pairing-primary text-3xl font-semibold text-derivative-900 md:mb-12 md:text-4xl",
                                    children: r.header
                                }), n ? .length > 0 && (0, s.jsx)(l.Z, {
                                    childrenArray: n.filter(e => e.slug && e.name).map(e => (0, s.jsxs)(i.default, {
                                        href: `/services/${e.slug}`,
                                        className: "grab-service-card flex min-h-52 grow basis-0 flex-col justify-between rounded-dynamic border bg-derivative-50 px-6 py-6 text-derivative-900",
                                        children: [(0, s.jsxs)("div", {
                                            className: "grab-service-content",
                                            children: [(0, s.jsx)("h3", {
                                                className: "grab-service-name mb-1 font-pairing-primary text-xl font-bold text-derivative-900",
                                                children: e.name
                                            }), e.blurb && (0, s.jsx)("p", {
                                                className: "grab-service-description font-pairing-secondary text-derivative-700",
                                                children: e.blurb
                                            })]
                                        }), (0, s.jsxs)("div", {
                                            className: "grab-service-link-wrapper",
                                            children: [(0, s.jsx)("span", {
                                                className: "grab-service-link-text mt-3 inline-block border-b border-opacity-50 font-pairing-secondary text-sm font-semibold",
                                                children: "Learn more"
                                            }), (0, s.jsx)("span", {
                                                className: "grab-service-arrow ml-2 inline-block",
                                                children: "→"
                                            })]
                                        })]
                                    }, e.slug))
                                })]
                            })
                        })
                    },
                    1: e => {
                        let {
                            content: r,
                            website: t
                        } = e, {
                            services: g
                        } = t;
                        g = P(g, t.images || t.googPhotos);
                        let m = a.Z;
                        return (0, s.jsx)("div", {
                            className: "grab-services-section bg-white py-16 sm:py-20",
                            children: (0, s.jsxs)(m, {
                                children: [(0, s.jsxs)("div", {
                                    className: "grab-services-header text-center",
                                    children: [(0, s.jsx)("span", {
                                        className: "section-intro grab-services-label",
                                        children: "Services"
                                    }), (0, s.jsx)("h2", {
                                        className: "grab-services-title -mt-2 mb-10 font-pairing-primary text-3xl font-semibold text-derivative-900 md:mb-12 md:text-4xl",
                                        children: r.header
                                    })]
                                }), g ? .length > 0 && (0, s.jsx)(l.Z, {
                                    childrenArray: g.filter(e => e.slug && e.name).map(e => (0, s.jsxs)(i.default, {
                                        href: `/services/${e.slug}`,
                                        className: (0, o.cn)("grab-service-card group relative flex h-52 shrink-0 grow basis-full overflow-hidden rounded-dynamic border-2 border-transparent md:h-64 md:border-4", d(g.filter(e => e.slug && e.name).length)),
                                        children: [e.photo ? (0, s.jsx)(n.default, {
                                            src: e.photo,
                                            alt: `${e.name} image`,
                                            fill: !0,
                                            sizes: "(max-width: 640px) 200px, 400px",
                                            quality: 40,
                                            className: "grab-service-image inset-0 z-0 scale-110 object-cover transition-all duration-500 group-hover:translate-x-2 group-hover:translate-y-2 group-hover:blur-sm"
                                        }) : (0, s.jsx)("div", {
                                            className: "grab-service-placeholder absolute inset-0 z-0 h-full w-full bg-secondary"
                                        }), (0, s.jsxs)("div", {
                                            className: "grab-service-overlay absolute inset-0 z-10 flex h-full w-full flex-col items-center justify-center bg-derivative-900/20 px-8 py-6 text-center hover:bg-derivative-900/25 lg:px-10",
                                            children: [(0, s.jsx)("h3", {
                                                className: "grab-service-name font-pairing-primary text-2xl font-bold tracking-tight text-white shadow-derivative-900 [text-shadow:_0_0_20px_var(--tw-shadow-color)] group-hover:hidden sm:text-3xl",
                                                children: e.name
                                            }), e.blurb && (0, s.jsx)("p", {
                                                className: "grab-service-description hidden font-pairing-secondary font-medium text-white shadow-derivative-900 [text-shadow:_0_0_3px_var(--tw-shadow-color)] group-hover:block",
                                                children: e.blurb
                                            }), (0, s.jsx)(c.Z, {
                                                className: "grab-service-arrow absolute bottom-6 left-1/2 mt-4 h-8 w-8 -translate-x-1/2 rounded-dynamic border border-white p-1 text-white opacity-0 transition-opacity group-hover:opacity-100"
                                            })]
                                        })]
                                    }, e.slug))
                                })]
                            })
                        })
                    },
                    2: e => {
                        let {
                            content: r,
                            website: t
                        } = e, {
                            services: n
                        } = t;
                        return n = P(n, t.images || t.googPhotos), (0, s.jsx)("div", {
                            className: "grab-services-section bg-white py-16 sm:py-20",
                            children: (0, s.jsxs)(a.Z, {
                                className: "grab-services-container flex flex-col items-center justify-center sm:px-4 xl:px-0",
                                children: [(0, s.jsx)("h2", {
                                    className: "grab-services-title mb-8 text-center font-pairing-primary text-3xl font-bold text-derivative-900 md:mb-12 md:text-4xl",
                                    children: r.header
                                }), n ? .length > 0 && (0, s.jsx)(l.Z, {
                                    childrenArray: n.filter(e => e.slug && e.name).map(e => (0, s.jsx)("div", {
                                        className: "grab-service-card h-full w-full rounded-dynamic bg-derivative-100 p-4 md:p-8",
                                        style: e.photo ? {
                                            backgroundImage: `url(${e.photo})`,
                                            backgroundSize: "cover",
                                            backgroundPosition: "center"
                                        } : {},
                                        children: (0, s.jsxs)("div", {
                                            className: (0, o.cn)("grab-service-content flex h-full basis-0 flex-col items-center justify-between gap-14 rounded-dynamic p-6 text-center text-derivative-900 md:p-9", e.photo ? "bg-derivative-100/90" : "bg-derivative-100"),
                                            children: [(0, s.jsxs)("div", {
                                                className: "grab-service-header flex flex-col items-center gap-4 text-center",
                                                children: [(0, s.jsx)("h3", {
                                                    className: "grab-service-name font-pairing-primary text-2xl font-bold text-derivative-900",
                                                    children: e.name
                                                }), e.blurb && (0, s.jsx)("p", {
                                                    className: "grab-service-description font-pairing-secondary text-derivative-700",
                                                    children: e.blurb
                                                })]
                                            }), (0, s.jsx)(g.z, {
                                                asChild: !0,
                                                className: "grab-service-button grab-service-link flex w-fit items-center justify-center font-pairing-secondary text-sm text-primaryContrast hover:bg-primary/90",
                                                children: (0, s.jsx)(i.default, {
                                                    href: `/services/${e.slug}`,
                                                    "aria-label": `Learn more about ${e.name}`,
                                                    children: "Learn more"
                                                })
                                            })]
                                        })
                                    }, e.slug))
                                })]
                            })
                        })
                    },
                    3: e => {
                        let {
                            content: r,
                            website: t
                        } = e, {
                            services: a
                        } = t;
                        return a = P(a, t.images || t.googPhotos), (0, s.jsxs)("section", {
                            className: "grab-services-section relative bg-white px-4 py-16 md:px-6",
                            children: [(0, s.jsx)("div", {
                                className: "grab-services-background absolute inset-0 overflow-hidden",
                                children: (0, s.jsx)(x, {
                                    className: "grab-services-grid h-full w-full object-cover"
                                })
                            }), (0, s.jsxs)("div", {
                                className: "grab-services-container relative mx-auto max-w-7xl",
                                children: [(0, s.jsxs)("div", {
                                    className: "grab-services-label mb-8 flex w-fit items-center gap-2 rounded-dynamic px-3 py-1.5 text-sm text-primary outline outline-1 outline-derivative-200",
                                    children: [(0, s.jsx)(m.Z, {
                                        className: "size-4"
                                    }), (0, s.jsx)("p", {
                                        className: "grab-services-label-text inline-flex items-center font-pairing-secondary",
                                        children: "Services"
                                    })]
                                }), (0, s.jsx)("h2", {
                                    className: "grab-services-header mb-8 font-pairing-primary text-4xl font-bold text-primary md:text-5xl lg:text-6xl",
                                    children: r.header
                                }), a ? .length > 0 && (0, s.jsx)(l.Z, {
                                    childrenArray: a.filter(e => e.slug && e.name).map(e => (0, s.jsxs)(i.default, {
                                        href: `/services/${e.slug}`,
                                        className: "grab-service-card group relative z-10 flex h-full flex-col rounded-dynamic bg-white transition-all duration-300 hover:scale-[1.02]",
                                        children: [(0, s.jsx)("div", {
                                            className: "grab-service-card-background absolute inset-0 rounded-dynamic bg-primary/10"
                                        }), e.photo && (0, s.jsx)("div", {
                                            className: "grab-service-image-container mb-3 p-4 pb-0",
                                            children: (0, s.jsx)("div", {
                                                className: "grab-service-image-wrapper relative h-[150px] overflow-hidden rounded-dynamic",
                                                children: (0, s.jsx)(n.default, {
                                                    src: e.photo,
                                                    fill: !0,
                                                    alt: `${e.name} image`,
                                                    className: "grab-service-image object-cover",
                                                    sizes: "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
                                                    role: "article",
                                                    "aria-labelledby": `service-title-${e.slug}`
                                                })
                                            })
                                        }), (0, s.jsx)("hr", {
                                            className: "grab-service-divider mb-3.5 h-[1px] w-full bg-primary/10"
                                        }), (0, s.jsxs)("div", {
                                            className: "grab-service-content flex h-full flex-col justify-between gap-6 px-6 pb-6 pr-[88px]",
                                            children: [e.blurb && (0, s.jsx)("p", {
                                                className: "grab-service-description font-pairing-secondary text-derivative-400",
                                                children: e.blurb
                                            }), (0, s.jsxs)("div", {
                                                className: "grab-service-footer flex items-center justify-between",
                                                children: [(0, s.jsx)("span", {
                                                    id: `service-title-${e.slug}`,
                                                    className: "grab-service-title font-pairing-primary text-xl font-semibold text-primary",
                                                    children: e.name
                                                }), (0, s.jsx)("div", {
                                                    className: "grab-service-button absolute bottom-0 right-0 rounded-tl-dynamic bg-white pl-5 pt-5",
                                                    children: (0, s.jsx)("div", {
                                                        className: "grab-service-button-inner rounded-dynamic bg-primary/10 p-5 transition-all duration-300 group-hover:shadow-md",
                                                        children: (0, s.jsx)(c.Z, {
                                                            className: "grab-service-button-arrow size-7 text-primary"
                                                        })
                                                    })
                                                })]
                                            })]
                                        })]
                                    }, e.slug))
                                })]
                            })]
                        })
                    },
                    4: e => {
                        let {
                            content: r,
                            website: t
                        } = e, {
                            services: a
                        } = t;
                        return a = P(a, t.images || t.googPhotos), (0, s.jsx)("section", {
                            className: "grab-services-section bg-white px-4 py-16 md:px-6",
                            children: (0, s.jsxs)("div", {
                                className: "grab-services-container mx-auto max-w-7xl",
                                children: [(0, s.jsxs)("div", {
                                    className: "grab-services-header mb-8 space-y-8",
                                    children: [(0, s.jsx)("p", {
                                        className: "grab-services-label font-pairing-secondary text-xs font-bold uppercase tracking-widest",
                                        children: "— Our Top Services"
                                    }), (0, s.jsx)("h2", {
                                        className: "grab-services-title text-center font-pairing-primary text-3xl font-semibold md:text-4xl lg:text-start lg:text-5xl",
                                        children: r.header
                                    })]
                                }), a ? .length > 0 && (0, s.jsx)(l.Z, {
                                    childrenArray: a.filter(e => e.slug && e.name).map(e => (0, s.jsx)(i.default, {
                                        href: `/services/${e.slug}`,
                                        className: "grab-service-link w-full",
                                        children: (0, s.jsxs)(h, {
                                            className: "grab-service-card group relative mx-auto flex h-[500px] w-full flex-col justify-between overflow-hidden rounded-dynamic border-0 px-7 pb-16 pt-4",
                                            children: [(0, s.jsx)("div", {
                                                className: "grab-service-image absolute inset-0 z-0 transition-transform duration-300 group-hover:scale-110",
                                                style: e.photo ? {
                                                    backgroundImage: `url(${e.photo})`,
                                                    backgroundSize: "cover",
                                                    backgroundPosition: "center"
                                                } : {}
                                            }), (0, s.jsx)("div", {
                                                className: "grab-service-overlay-dark absolute inset-0 bg-derivative-900 opacity-25"
                                            }), (0, s.jsx)("div", {
                                                className: "grab-service-overlay absolute inset-0 z-10 bg-gradient-to-b from-primary/10 to-primary/50"
                                            }), (0, s.jsxs)("div", {
                                                className: "grab-service-header z-20 flex items-center justify-between text-derivative-900",
                                                children: [(0, s.jsx)("div", {
                                                    className: "grab-service-label rounded-dynamic bg-white/90 px-4 py-1 font-pairing-secondary text-sm hover:bg-white/90",
                                                    children: "Services"
                                                }), (0, s.jsxs)("div", {
                                                    className: "grab-service-button flex items-center justify-center rounded-dynamic bg-white p-4 transition-transform group-hover:scale-110",
                                                    children: [(0, s.jsx)(c.Z, {
                                                        className: "grab-service-arrow size-6"
                                                    }), (0, s.jsxs)("span", {
                                                        className: "grab-service-button-text sr-only",
                                                        children: ["View ", e.name, " details"]
                                                    })]
                                                })]
                                            }), (0, s.jsxs)("div", {
                                                className: "grab-service-content z-20 flex flex-col gap-4 text-white",
                                                children: [(0, s.jsx)("h3", {
                                                    className: "grab-service-name font-pairing-primary text-2xl font-medium",
                                                    children: e.name
                                                }), e.blurb && (0, s.jsx)("p", {
                                                    className: "grab-service-description font-pairing-secondary text-sm text-white/90",
                                                    children: e.blurb
                                                })]
                                            })]
                                        })
                                    }, e.slug))
                                })]
                            })
                        })
                    },
                    5: e => {
                        let {
                            content: r,
                            website: t
                        } = e, {
                            services: a
                        } = t;
                        return a = P(a, t.images || t.googPhotos), (0, s.jsx)(f, {
                            services: a,
                            content: r,
                            className: "grab-services-section"
                        })
                    },
                    6: e => {
                        let {
                            content: r,
                            website: t
                        } = e, a = t ? .primaryColor || "#262626", i = (0, o.pt)(a), {
                            services: l
                        } = t;
                        l = P(l, t.images || t.googPhotos);
                        let n = (0, o.jA)(l);
                        return (0, s.jsxs)("section", {
                            className: "grab-services-section",
                            children: [(0, s.jsxs)("div", {
                                className: "grab-services-header relative min-h-[341px] overflow-hidden px-4 py-12 md:px-6 md:py-16",
                                style: {
                                    backgroundColor: a
                                },
                                children: [(0, s.jsxs)("div", {
                                    className: "pointer-events-none absolute inset-0 z-0",
                                    "aria-hidden": "true",
                                    children: [(0, s.jsx)("svg", {
                                        className: (0, o.cn)("absolute", "right-[-8rem] top-[-6rem]", "lg:right-0 lg:top-0", "h-[22.535rem] w-[12.069rem]", "lg:h-[20rem] lg:w-[16.563rem]"),
                                        viewBox: "0 0 265 302",
                                        fill: "none",
                                        xmlns: "http://www.w3.org/2000/svg",
                                        "aria-hidden": "true",
                                        children: (0, s.jsx)("rect", {
                                            x: "247.032",
                                            y: "-245",
                                            width: "286",
                                            height: "534",
                                            rx: "143",
                                            transform: "rotate(34.5574 247.032 -245)",
                                            fill: i,
                                            fillOpacity: "0.1"
                                        })
                                    }), (0, s.jsx)("svg", {
                                        className: (0, o.cn)("absolute right-[4.25rem] top-[1.25rem] lg:right-[16.25rem] lg:top-[2.25rem]", "h-[1.266rem] w-[1.266rem]", "lg:h-[1.875rem] lg:w-[1.875rem]"),
                                        viewBox: "0 0 30 30",
                                        fill: "none",
                                        xmlns: "http://www.w3.org/2000/svg",
                                        "aria-hidden": "true",
                                        children: (0, s.jsx)("circle", {
                                            cx: "15",
                                            cy: "15",
                                            r: "15",
                                            fill: "white",
                                            fillOpacity: "0.2"
                                        })
                                    }), (0, s.jsx)("svg", {
                                        className: (0, o.cn)("absolute right-[2.7rem] top-[3rem] lg:right-[14.2rem] lg:top-[5rem]", "h-[2.701rem] w-[2.701rem]", "lg:h-[4rem] lg:w-[4rem]"),
                                        viewBox: "0 0 64 64",
                                        fill: "none",
                                        xmlns: "http://www.w3.org/2000/svg",
                                        "aria-hidden": "true",
                                        children: (0, s.jsx)("circle", {
                                            cx: "32",
                                            cy: "32",
                                            r: "32",
                                            fill: "white",
                                            fillOpacity: "0.2"
                                        })
                                    })]
                                }), (0, s.jsxs)("div", {
                                    className: "grab-services-header-content relative z-10 mx-auto max-w-7xl pb-[6rem] lg:pb-0",
                                    children: [r ? .header && (0, s.jsx)("h2", {
                                        className: "grab-services-title mb-4 font-pairing-primary text-4xl font-bold md:text-5xl lg:text-6xl",
                                        style: {
                                            color: i
                                        },
                                        children: r.header
                                    }), r ? .subheader && (0, s.jsx)("p", {
                                        className: "grab-services-subheader mb-4 max-w-3xl whitespace-pre-line font-pairing-secondary text-base md:text-lg",
                                        style: {
                                            color: i
                                        },
                                        children: r.subheader
                                    }), r ? .description && (0, s.jsx)("p", {
                                        className: "grab-services-description max-w-2xl font-pairing-secondary text-base md:text-lg",
                                        style: {
                                            color: i
                                        },
                                        children: r.description
                                    })]
                                })]
                            }), (0, s.jsx)(N, {
                                services: l,
                                primaryColor: a,
                                groups: n
                            })]
                        })
                    },
                    7: e => {
                        let {
                            content: r,
                            website: t
                        } = e, a = t ? .primaryColor || "#262626", i = (0, o.pt)(a), l = t ? .services || [];
                        l = P(l, t.images || t.googPhotos);
                        let n = (0, o.jA)(l),
                            c = {};
                        n.forEach(e => {
                            let r = l.filter(r => (0, o.rE)(r).key === e.key).filter(e => e.slug && e.name);
                            c[e.key] = r
                        });
                        let d = n.filter(e => {
                            let r = c[e.key];
                            return r && r.length > 0
                        });
                        return (0, s.jsx)("section", {
                            className: "grab-services-section",
                            children: (0, s.jsx)("div", {
                                className: "grab-services-variant7-container mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16",
                                children: (0, s.jsx)(k, {
                                    primaryColor: a,
                                    textColor: i,
                                    groups: d,
                                    servicesByGroup: c,
                                    content: r
                                })
                            })
                        })
                    },
                    8: e => {
                        let {
                            content: r,
                            website: t
                        } = e, {
                            services: l
                        } = t, {
                            first: n,
                            second: c
                        } = (0, o.Kn)(r.header || "");
                        return (0, s.jsx)("section", {
                            className: "grab-services-section bg-derivative-900 py-20 sm:py-28",
                            children: (0, s.jsxs)(a.Z, {
                                className: "grab-services-container sm:px-4 xl:px-0",
                                children: [(0, s.jsxs)("div", {
                                    className: "grab-services-header mx-auto mb-14 max-w-3xl text-center md:mb-20",
                                    children: [r.overline && (0, s.jsx)("p", {
                                        className: "grab-services-label mb-4 font-pairing-secondary text-xs font-bold uppercase tracking-[0.2em] text-primary",
                                        children: r.overline
                                    }), (0, s.jsxs)("h2", {
                                        className: "grab-services-title font-pairing-primary text-3xl font-extrabold uppercase leading-tight tracking-tight md:text-4xl lg:text-5xl",
                                        children: [(0, s.jsxs)("span", {
                                            className: "text-white",
                                            children: [n, " "]
                                        }), c && (0, s.jsx)("span", {
                                            className: "text-primary",
                                            children: c
                                        })]
                                    }), r.subheader && (0, s.jsx)("p", {
                                        className: "grab-services-subtitle mx-auto mt-5 max-w-2xl font-pairing-secondary text-base leading-relaxed text-white/60 md:text-lg",
                                        children: r.subheader
                                    })]
                                }), l ? .length > 0 && (0, s.jsx)("div", {
                                    className: `grab-services-grid grid gap-4 md:gap-5 ${I(l.filter(e=>e.slug&&e.name).length)}`,
                                    children: l.filter(e => e.slug && e.name).map(e => (0, s.jsxs)(i.default, {
                                        href: `/services/${e.slug}`,
                                        className: "grab-service-card group flex min-h-52 flex-col justify-between overflow-hidden rounded-dynamic border border-white/[0.08] bg-white/[0.03] px-6 py-6 transition-all duration-300 hover:border-primary/30 hover:bg-white/[0.06]",
                                        children: [(0, s.jsx)("div", {
                                            className: "grab-service-accent -mx-6 -mt-6 mb-5 h-[2px] bg-gradient-to-r from-primary/60 via-primary/30 to-transparent"
                                        }), (0, s.jsxs)("div", {
                                            className: "grab-service-content",
                                            children: [(0, s.jsx)("h3", {
                                                className: "grab-service-name mb-2 font-pairing-primary text-lg font-bold uppercase tracking-wide text-white",
                                                children: e.name
                                            }), e.blurb && (0, s.jsx)("p", {
                                                className: "grab-service-description font-pairing-secondary text-sm leading-relaxed text-white/50",
                                                children: e.blurb
                                            })]
                                        }), (0, s.jsxs)("div", {
                                            className: "grab-service-link-wrapper mt-5 flex items-center gap-2",
                                            children: [(0, s.jsx)("span", {
                                                className: "grab-service-link-text font-pairing-secondary text-sm font-semibold uppercase tracking-wider text-white/40 transition-colors group-hover:text-primary",
                                                children: "Learn more"
                                            }), (0, s.jsx)(b.Z, {
                                                className: "grab-service-arrow h-3.5 w-3.5 text-white/40 transition-all group-hover:translate-x-1 group-hover:text-primary"
                                            })]
                                        })]
                                    }, e.slug))
                                })]
                            })
                        })
                    }
                },
                C = Object.keys(z).length;

            function A(e, r) {
                return 6 === e || 7 === e ? !!r ? .services && (0, o.jA)(r.services).length > 1 : e >= 0 && e < C
            }

            function S(e) {
                let { ...r
                } = e, t = r.selectedShuffleSection ? .variant ? ? r ? .content ? .variantNumber ? ? 0, a = z[A(t, r.website) ? t : 0];
                return (0, s.jsx)(a, { ...r
                })
            }
            S.variantsCount = C, S.isVariantAvailable = A;
            let P = function(e) {
                    let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
                    return e.map((e, t) => ({ ...e,
                        photo: e.serviceImg || (0, o.xH)(r[t] || r[0] || "https://images.unsplash.com/photo-1592595896551-12b371d546d5?q=60&w=1000&auto=format&fit=crop&ixlib=rb-4.0.3")
                    }))
                },
                I = e => e <= 1 ? "grid-cols-1" : 2 === e ? "grid-cols-1 sm:grid-cols-2" : 3 === e || 4 === e || e <= 6 ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : e <= 8 ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        },
        292: function(e, r, t) {
            t.d(r, {
                Z: function() {
                    return l
                }
            });
            var s = t(67842),
                a = t(13535);
            t(21990);
            let i = e => {
                if (0 === e) return [];
                let r = Math.floor(Math.sqrt(e)),
                    t = Math.min(Math.ceil(e / r), 4),
                    s = Math.min(t, 2),
                    a = e % t,
                    i = e % s;
                return Array.from({
                    length: e
                }, (e, r) => ({
                    lgSpan: r < a ? 12 / a : 12 / t,
                    smSpan: r < i ? 12 / i : 12 / s
                }))
            };

            function l(e) {
                let {
                    childrenArray: r
                } = e, t = i(r.length);
                return (0, s.jsx)("div", {
                    className: (0, a.cn)("grab-services-grid grid grid-cols-12 gap-2"),
                    children: r.length > 0 && r.map((e, r) => (0, s.jsx)("div", {
                        className: (0, a.cn)("col-span-12", `sm:col-span-${t[r].smSpan}`, `lg:col-span-${t[r].lgSpan}`),
                        children: e
                    }, r))
                })
            }
        },
        18805: function(e, r, t) {
            t.d(r, {
                z: function() {
                    return o
                }
            });
            var s = t(67842),
                a = t(21990),
                i = t(15211),
                l = t(83307),
                n = t(13535);
            let c = (0, l.j)("inline-flex items-center justify-center whitespace-nowrap rounded-dynamic text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50", {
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
                o = a.forwardRef((e, r) => {
                    let {
                        className: t,
                        variant: a,
                        size: l,
                        asChild: o = !1,
                        ...d
                    } = e, g = o ? i.g7 : "button";
                    return (0, s.jsx)(g, {
                        className: (0, n.cn)(c({
                            variant: a,
                            size: l,
                            className: t
                        })),
                        ref: r,
                        ...d
                    })
                });
            o.displayName = "Button"
        },
        76725: function(e, r, t) {
            t.d(r, {
                KI: function() {
                    return m
                },
                Pz: function() {
                    return h
                },
                am: function() {
                    return u
                },
                d$: function() {
                    return x
                },
                lr: function() {
                    return g
                }
            });
            var s = t(67842),
                a = t(21990),
                i = t(99971),
                l = t(47471),
                n = t(13535),
                c = t(18805);
            let o = a.createContext(null);

            function d() {
                let e = a.useContext(o);
                if (!e) throw Error("useCarousel must be used within a <Carousel />");
                return e
            }
            let g = a.forwardRef((e, r) => {
                let {
                    orientation: t = "horizontal",
                    opts: i,
                    setApi: c,
                    plugins: d,
                    className: g,
                    children: m,
                    ...x
                } = e, [u, h] = (0, l.Z)({ ...i,
                    axis: "horizontal" === t ? "x" : "y"
                }, d), [b, f] = a.useState(!1), [v, p] = a.useState(!1), y = a.useCallback(e => {
                    e && (f(e.canScrollPrev()), p(e.canScrollNext()))
                }, []), j = a.useCallback(() => {
                    h ? .scrollPrev()
                }, [h]), w = a.useCallback(() => {
                    h ? .scrollNext()
                }, [h]), N = a.useCallback(e => {
                    "ArrowLeft" === e.key ? (e.preventDefault(), j()) : "ArrowRight" === e.key && (e.preventDefault(), w())
                }, [j, w]);
                return a.useEffect(() => {
                    h && c && c(h)
                }, [h, c]), a.useEffect(() => {
                    if (h) return y(h), h.on("reInit", y), h.on("select", y), () => {
                        h ? .off("select", y)
                    }
                }, [h, y]), (0, s.jsx)(o.Provider, {
                    value: {
                        carouselRef: u,
                        api: h,
                        opts: i,
                        orientation: t || (i ? .axis === "y" ? "vertical" : "horizontal"),
                        scrollPrev: j,
                        scrollNext: w,
                        canScrollPrev: b,
                        canScrollNext: v
                    },
                    children: (0, s.jsx)("div", {
                        ref: r,
                        onKeyDownCapture: N,
                        className: (0, n.cn)("relative", g),
                        role: "region",
                        "aria-roledescription": "carousel",
                        ...x,
                        children: m
                    })
                })
            });
            g.displayName = "Carousel";
            let m = a.forwardRef((e, r) => {
                let {
                    className: t,
                    ...a
                } = e, {
                    carouselRef: i,
                    orientation: l
                } = d();
                return (0, s.jsx)("div", {
                    ref: i,
                    className: "overflow-hidden",
                    children: (0, s.jsx)("div", {
                        ref: r,
                        className: (0, n.cn)("flex", "horizontal" === l ? "-ml-4" : "-mt-4 flex-col", t),
                        ...a
                    })
                })
            });
            m.displayName = "CarouselContent";
            let x = a.forwardRef((e, r) => {
                let {
                    className: t,
                    ...a
                } = e, {
                    orientation: i
                } = d();
                return (0, s.jsx)("div", {
                    ref: r,
                    role: "group",
                    "aria-roledescription": "slide",
                    className: (0, n.cn)("min-w-0 shrink-0 grow-0 basis-full", "horizontal" === i ? "pl-4" : "pt-4", t),
                    ...a
                })
            });
            x.displayName = "CarouselItem";
            let u = a.forwardRef((e, r) => {
                let {
                    className: t,
                    variant: a = "outline",
                    size: l = "icon",
                    icon: o,
                    ...g
                } = e, {
                    orientation: m,
                    scrollPrev: x,
                    canScrollPrev: u,
                    canScrollNext: h
                } = d();
                return (u || h) && (0, s.jsxs)(c.z, {
                    ref: r,
                    variant: a,
                    size: l,
                    className: (0, n.cn)("absolute  h-8 w-8 rounded-dynamic", "horizontal" === m ? "-left-12 top-1/2 -translate-y-1/2" : "-top-12 left-1/2 -translate-x-1/2 rotate-90", t),
                    disabled: !u,
                    onClick: x,
                    ...g,
                    children: [o || (0, s.jsx)(i.Y4O, {
                        className: "h-4 w-4"
                    }), (0, s.jsx)("span", {
                        className: "sr-only",
                        children: "Previous slide"
                    })]
                })
            });
            u.displayName = "CarouselPrevious";
            let h = a.forwardRef((e, r) => {
                let {
                    className: t,
                    variant: a = "outline",
                    size: l = "icon",
                    icon: o,
                    ...g
                } = e, {
                    orientation: m,
                    scrollNext: x,
                    canScrollNext: u,
                    canScrollPrev: h
                } = d();
                return (u || h) && (0, s.jsxs)(c.z, {
                    ref: r,
                    variant: a,
                    size: l,
                    className: (0, n.cn)("absolute h-8 w-8 rounded-dynamic", "horizontal" === m ? "-right-12 top-1/2 -translate-y-1/2" : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90", t),
                    disabled: !u,
                    onClick: x,
                    ...g,
                    children: [o || (0, s.jsx)(i.LZ3, {
                        className: "h-4 w-4"
                    }), (0, s.jsx)("span", {
                        className: "sr-only",
                        children: "Next slide"
                    })]
                })
            });
            h.displayName = "CarouselNext"
        },
        14665: function(e, r, t) {
            t.d(r, {
                SP: function() {
                    return o
                },
                dr: function() {
                    return c
                },
                mQ: function() {
                    return n
                }
            });
            var s = t(67842),
                a = t(21990),
                i = t(52031),
                l = t(13535);
            let n = i.fC,
                c = a.forwardRef((e, r) => {
                    let {
                        className: t,
                        ...a
                    } = e;
                    return (0, s.jsx)(i.aV, {
                        ref: r,
                        className: (0, l.cn)("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground", t),
                        ...a
                    })
                });
            c.displayName = i.aV.displayName;
            let o = a.forwardRef((e, r) => {
                let {
                    className: t,
                    ...a
                } = e;
                return (0, s.jsx)(i.xz, {
                    ref: r,
                    className: (0, l.cn)("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow", t),
                    ...a
                })
            });
            o.displayName = i.xz.displayName, a.forwardRef((e, r) => {
                let {
                    className: t,
                    ...a
                } = e;
                return (0, s.jsx)(i.VY, {
                    ref: r,
                    className: (0, l.cn)("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", t),
                    ...a
                })
            }).displayName = i.VY.displayName
        }
    }
]);