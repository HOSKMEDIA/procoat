"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [5905], {
        536: function(e, t, r) {
            r.d(t, {
                Z: function() {
                    return c
                }
            });
            var a = r(67842),
                s = r(15762),
                o = r(13535),
                i = e => {
                    let {
                        buttons: t,
                        wrapperClass: r = "",
                        primaryClassName: i = "bg-primaryContrast text-primary",
                        secondaryClassName: l = "text-primaryContrast border-primaryContrast border bg-transparent"
                    } = e;
                    if (!t || 0 === t.length) return null;
                    let n = "font-pairing-secondary px-4 py-2.5 font-semibold text-primary block w-full md:w-auto text-center md:inline-block rounded-dynamic",
                        c = (0, o.cn)(n, "bg-primaryContrast border-primaryContrast border-2", i),
                        d = (0, o.cn)(n, "bg-transparent border-primaryContrast border text-primaryContrast", l);
                    return (0, a.jsx)("div", {
                        className: (0, o.cn)("flex flex-col items-center gap-4 sm:flex-row", r),
                        children: t.map((e, t) => (0, a.jsx)(s.default, {
                            href: (0, o.oq)(e),
                            className: 0 === t ? c : d,
                            children: e.label
                        }, t))
                    })
                },
                l = r(74400),
                n = r(68687),
                c = e => {
                    let {
                        content: t,
                        conversions: r,
                        primaryClassName: s,
                        secondaryClassName: o,
                        website: c,
                        referrer: d = n.ReferrerSource.GENERAL
                    } = e;
                    return t ? .showCustomButtons ? (0, a.jsx)(i, {
                        buttons: t.buttons,
                        primaryClassName: s,
                        secondaryClassName: o
                    }) : (0, a.jsx)(l.Z, {
                        website: c,
                        conversions: r,
                        primaryClassName: s,
                        secondaryClassName: o,
                        referrer: d
                    })
                }
        },
        15905: function(e, t, r) {
            r.r(t), r.d(t, {
                StarBoxRating: function() {
                    return w
                },
                StarOnlyRating: function() {
                    return v
                },
                default: function() {
                    return H
                },
                shouldShowRating: function() {
                    return j.S
                }
            });
            var a = r(67842),
                s = r(92344),
                o = r(536),
                i = r(13535),
                l = r(29548),
                n = r(5214);

            function c(e) {
                let {
                    className: t = ""
                } = e;
                return (0, a.jsxs)("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    width: "714",
                    height: "638",
                    fill: "none",
                    viewBox: "0 0 714 638",
                    className: t,
                    children: [(0, a.jsxs)("g", {
                        clipPath: "url(#clip0_58_93)",
                        children: [(0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M0 -2H142.8V133H0z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            fill: "#fff",
                            stroke: "#fff",
                            d: "M142.801 -2H285.601V133H142.801z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M285.6 -2H428.40000000000003V133H285.6z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M428.4 -2H571.2V133H428.4z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M571.199 -2H713.999V133H571.199z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M0 133H142.8V268H0z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M142.801 133H285.601V268H142.801z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            fill: "#fff",
                            stroke: "#fff",
                            d: "M285.6 133H428.40000000000003V268H285.6z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M428.4 133H571.2V268H428.4z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M571.199 133H713.999V268H571.199z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M0 268H142.8V403H0z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M142.801 268H285.601V403H142.801z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M285.6 268H428.40000000000003V403H285.6z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M428.4 268H571.2V403H428.4z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M571.199 268H713.999V403H571.199z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M0 403H142.8V538H0z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            fill: "#fff",
                            stroke: "#fff",
                            d: "M142.801 403H285.601V538H142.801z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M285.6 403H428.40000000000003V538H285.6z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M428.4 403H571.2V538H428.4z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M571.199 403H713.999V538H571.199z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M0 538H142.8V673H0z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M142.801 538H285.601V673H142.801z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M285.6 538H428.40000000000003V673H285.6z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M428.4 538H571.2V673H428.4z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            fill: "#fff",
                            stroke: "#fff",
                            d: "M571.199 538H713.999V673H571.199z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            fill: "url(#paint0_radial_58_93)",
                            d: "M1 -2H713V641H1z"
                        })]
                    }), (0, a.jsxs)("defs", {
                        children: [(0, a.jsxs)("radialGradient", {
                            id: "paint0_radial_58_93",
                            cx: "0",
                            cy: "0",
                            r: "1",
                            gradientTransform: "rotate(81.644 13.928 288.155) scale(412.883 457.189)",
                            gradientUnits: "userSpaceOnUse",
                            children: [(0, a.jsx)("stop", {
                                stopColor: "currentColor",
                                stopOpacity: "0"
                            }), (0, a.jsx)("stop", {
                                offset: "1",
                                stopColor: "currentColor"
                            })]
                        }), (0, a.jsx)("clipPath", {
                            id: "clip0_58_93",
                            children: (0, a.jsx)("rect", {
                                width: "714",
                                height: "643",
                                y: "-2",
                                fill: "#fff",
                                rx: "12"
                            })
                        })]
                    })]
                })
            }

            function d(e) {
                let {
                    className: t = ""
                } = e;
                return (0, a.jsx)("svg", {
                    viewBox: "0 0 1440 139",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    className: t,
                    preserveAspectRatio: "none",
                    children: (0, a.jsx)("path", {
                        d: "M818.785 58.9007C1065.64 103.023 1504.45 84.4244 1692.99 69.6099L1713 157.5L-373 151V32.6631C-122.54 6.53262 107.782 0 191.635 0C297.827 1.24941 571.926 14.7787 818.785 58.9007Z",
                        fill: "white"
                    })
                })
            }

            function x(e) {
                let {
                    className: t = ""
                } = e;
                return (0, a.jsxs)("svg", {
                    viewBox: "0 0 823 98",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    className: t,
                    preserveAspectRatio: "none",
                    children: [(0, a.jsx)("path", {
                        d: "M46.3297 12.3176C243.592 51.8328 641.947 26.3152 829.983 6.91905L825.197 75.1423C648.005 133.999 257.582 63.6477 46.3297 12.3176C29.6419 8.97475 14.3931 5.16646 0.83262 0.849658C14.8128 4.51388 30.0385 8.35919 46.3297 12.3176Z",
                        className: "fill-current"
                    }), (0, a.jsx)("defs", {
                        children: (0, a.jsxs)("linearGradient", {
                            id: "paint0_linear_47_160",
                            x1: "417.227",
                            y1: "-22.0405",
                            x2: "409.756",
                            y2: "84.4339",
                            gradientUnits: "userSpaceOnUse",
                            children: [(0, a.jsx)("stop", {
                                className: "text-primary",
                                stopColor: "currentColor"
                            }), (0, a.jsx)("stop", {
                                offset: "1",
                                className: "text-primary",
                                stopColor: "currentColor",
                                opacity: "0.8"
                            })]
                        })
                    })]
                })
            }

            function h(e) {
                let {
                    className: t = ""
                } = e;
                return (0, a.jsx)("svg", {
                    viewBox: "0 0 827 894",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    className: t,
                    preserveAspectRatio: "xMinYMin slice",
                    children: (0, a.jsx)("path", {
                        d: "M0 898C606.4 848.8 799.333 280.5 820 2.5L832.5 -27V898H0Z",
                        className: "fill-primary/80"
                    })
                })
            }

            function m(e) {
                let {
                    className: t = ""
                } = e;
                return (0, a.jsxs)("svg", {
                    width: "390",
                    height: "775",
                    viewBox: "0 0 390 775",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    className: t,
                    children: [(0, a.jsx)("rect", {
                        x: "85.5859",
                        y: "136.62",
                        width: "179.267",
                        height: "900.463",
                        rx: "89.6335",
                        transform: "rotate(-49.65 85.5859 136.62)",
                        fill: "url(#gradientMobile1)"
                    }), (0, a.jsx)("rect", {
                        x: "-201",
                        y: "191.615",
                        width: "179.267",
                        height: "900.463",
                        rx: "89.6335",
                        transform: "rotate(-49.6478 -201 191.615)",
                        fill: "url(#gradientMobile2)"
                    }), (0, a.jsxs)("defs", {
                        children: [(0, a.jsxs)("linearGradient", {
                            id: "gradientMobile1",
                            x1: "0%",
                            y1: "0%",
                            x2: "0%",
                            y2: "60%",
                            children: [(0, a.jsx)("stop", {
                                offset: "0%",
                                style: {
                                    stopColor: "white",
                                    stopOpacity: .7
                                }
                            }), (0, a.jsx)("stop", {
                                offset: "100%",
                                style: {
                                    stopColor: "currentColor"
                                }
                            })]
                        }), (0, a.jsxs)("linearGradient", {
                            id: "gradientMobile2",
                            x1: "0%",
                            y1: "0%",
                            x2: "0%",
                            y2: "100%",
                            children: [(0, a.jsx)("stop", {
                                offset: "0%",
                                style: {
                                    stopColor: "white",
                                    stopOpacity: .3
                                }
                            }), (0, a.jsx)("stop", {
                                offset: "100%",
                                style: {
                                    stopColor: "currentColor"
                                }
                            })]
                        })]
                    })]
                })
            }

            function g(e) {
                let {
                    className: t = ""
                } = e;
                return (0, a.jsxs)("svg", {
                    width: "882",
                    height: "827",
                    viewBox: "0 0 882 827",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    className: t,
                    children: [(0, a.jsxs)("defs", {
                        children: [(0, a.jsxs)("linearGradient", {
                            id: "gradient1",
                            x1: "0%",
                            y1: "0%",
                            x2: "0%",
                            y2: "60%",
                            children: [(0, a.jsx)("stop", {
                                offset: "0%",
                                style: {
                                    stopColor: "white",
                                    stopOpacity: .7
                                }
                            }), (0, a.jsx)("stop", {
                                offset: "100%",
                                style: {
                                    stopColor: "currentColor"
                                }
                            })]
                        }), (0, a.jsxs)("linearGradient", {
                            id: "gradient2",
                            x1: "0%",
                            y1: "0%",
                            x2: "0%",
                            y2: "60%",
                            children: [(0, a.jsx)("stop", {
                                offset: "0%",
                                style: {
                                    stopColor: "white",
                                    stopOpacity: .7
                                }
                            }), (0, a.jsx)("stop", {
                                offset: "100%",
                                style: {
                                    stopColor: "currentColor"
                                }
                            })]
                        })]
                    }), (0, a.jsx)("rect", {
                        x: "35",
                        y: "188.053",
                        width: "265.947",
                        height: "1335.86",
                        rx: "132.973",
                        transform: "rotate(-45 35 188.053)",
                        fill: "url(#gradient1)",
                        className: "text-primary"
                    }), (0, a.jsx)("rect", {
                        y: "660.053",
                        width: "265.947",
                        height: "1335.86",
                        rx: "132.973",
                        transform: "rotate(-45 0 660.053)",
                        fill: "url(#gradient2)",
                        className: "text-primary"
                    }), (0, a.jsx)("circle", {
                        cx: "770.5",
                        cy: "433.5",
                        r: "13.5",
                        fill: "white",
                        opacity: "0.4"
                    }), (0, a.jsx)("circle", {
                        cx: "828",
                        cy: "364",
                        r: "8",
                        fill: "white",
                        opacity: "0.4"
                    }), (0, a.jsx)("circle", {
                        cx: "125.048",
                        cy: "467.327",
                        r: "13.5",
                        transform: "rotate(-75 125.048 467.327)",
                        fill: "white",
                        opacity: "0.8"
                    }), (0, a.jsx)("circle", {
                        cx: "72.798",
                        cy: "393.798",
                        r: "8",
                        transform: "rotate(-75 72.798 393.798)",
                        fill: "white",
                        opacity: "0.8"
                    })]
                })
            }

            function p(e) {
                let {
                    className: t = ""
                } = e;
                return (0, a.jsxs)("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    width: "714",
                    height: "638",
                    fill: "none",
                    viewBox: "0 0 714 638",
                    className: t,
                    children: [(0, a.jsxs)("g", {
                        clipPath: "url(#clip0_58_93)",
                        children: [(0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M0 -2H142.8V133H0z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            fill: "#fff",
                            stroke: "#fff",
                            d: "M142.801 -2H285.601V133H142.801z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M285.6 -2H428.40000000000003V133H285.6z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M428.4 -2H571.2V133H428.4z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M571.199 -2H713.999V133H571.199z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M0 133H142.8V268H0z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M142.801 133H285.601V268H142.801z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M285.6 133H428.40000000000003V268H285.6z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M428.4 133H571.2V268H428.4z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M571.199 133H713.999V268H571.199z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M0 268H142.8V403H0z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M142.801 268H285.601V403H142.801z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M285.6 268H428.40000000000003V403H285.6z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M428.4 268H571.2V403H428.4z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M571.199 268H713.999V403H571.199z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M0 403H142.8V538H0z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            fill: "#fff",
                            stroke: "#fff",
                            d: "M142.801 403H285.601V538H142.801z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M285.6 403H428.40000000000003V538H285.6z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M428.4 403H571.2V538H428.4z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M571.199 403H713.999V538H571.199z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M0 538H142.8V673H0z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M142.801 538H285.601V673H142.801z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M285.6 538H428.40000000000003V673H285.6z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            stroke: "#fff",
                            d: "M428.4 538H571.2V673H428.4z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            fill: "#fff",
                            stroke: "#fff",
                            d: "M571.199 538H713.999V673H571.199z",
                            opacity: "0.05"
                        }), (0, a.jsx)("path", {
                            fill: "url(#paint0_radial_58_93)",
                            d: "M1 -2H713V641H1z"
                        })]
                    }), (0, a.jsxs)("defs", {
                        children: [(0, a.jsxs)("radialGradient", {
                            id: "paint0_radial_58_93",
                            cx: "0",
                            cy: "0",
                            r: "1",
                            gradientTransform: "rotate(81.644 13.928 288.155) scale(412.883 457.189)",
                            gradientUnits: "userSpaceOnUse",
                            children: [(0, a.jsx)("stop", {
                                stopColor: "currentColor",
                                stopOpacity: "0"
                            }), (0, a.jsx)("stop", {
                                offset: "1",
                                stopColor: "currentColor"
                            })]
                        }), (0, a.jsx)("clipPath", {
                            id: "clip0_58_93",
                            children: (0, a.jsx)("rect", {
                                width: "714",
                                height: "643",
                                y: "-2",
                                fill: "#fff",
                                rx: "12"
                            })
                        })]
                    })]
                })
            }
            var f = r(48081);

            function b(e) {
                let {
                    website: t
                } = e, r = (0, i.$5)(t);
                return (0, a.jsxs)("div", {
                    className: "grab-hero-rating inline-flex w-fit items-center gap-3 rounded-full border border-white/10 bg-white/[0.07] px-4 py-2 shadow-lg shadow-secondary/10 backdrop-blur-md",
                    children: [(0, a.jsx)("div", {
                        className: "flex gap-0.5 text-yellow-400",
                        children: [void 0, void 0, void 0, void 0, void 0].map((e, t) => (0, a.jsx)(f.Z, {
                            className: "h-3.5 w-3.5 fill-current"
                        }, t))
                    }), (0, a.jsx)("div", {
                        className: "h-4 w-px bg-white/20"
                    }), (0, a.jsxs)("a", {
                        target: "_blank",
                        rel: "noreferrer",
                        href: r,
                        className: "grab-hero-rating-text font-pairing-secondary text-sm font-medium text-white/90 transition-colors hover:text-white",
                        children: [t.googRating, " stars on Google"]
                    }), (0, a.jsx)(l.default, {
                        src: "/google-g-logo.svg",
                        width: 16,
                        height: 16,
                        loading: "eager",
                        alt: "Google logo"
                    })]
                })
            }

            function u(e) {
                let {
                    className: t = ""
                } = e;
                return (0, a.jsxs)("svg", {
                    width: "100%",
                    height: "100%",
                    xmlns: "http://www.w3.org/2000/svg",
                    className: t,
                    children: [(0, a.jsx)("defs", {
                        children: (0, a.jsx)("pattern", {
                            id: "heroGridPattern8",
                            x: "0",
                            y: "0",
                            width: "60",
                            height: "60",
                            patternUnits: "userSpaceOnUse",
                            children: (0, a.jsx)("path", {
                                d: "M 60 0 L 0 0 0 60",
                                fill: "none",
                                stroke: "white",
                                strokeWidth: "0.5"
                            })
                        })
                    }), (0, a.jsx)("rect", {
                        width: "100%",
                        height: "100%",
                        fill: "url(#heroGridPattern8)"
                    })]
                })
            }

            function y(e) {
                let {
                    website: t
                } = e, r = (0, i.$5)(t);
                return (0, a.jsxs)("div", {
                    className: "grab-hero-rating inline-flex w-fit items-center gap-3 rounded-full bg-white/40 px-4 py-2 backdrop-blur-md",
                    children: [(0, a.jsx)("div", {
                        className: "flex gap-1 text-yellow-400",
                        children: [void 0, void 0, void 0, void 0, void 0].map((e, t) => (0, a.jsx)(f.Z, {
                            className: "h-4 w-4 fill-current"
                        }, t))
                    }), (0, a.jsx)(l.default, {
                        src: "/google-g-logo.svg",
                        width: 20,
                        height: 20,
                        loading: "eager",
                        alt: "Google logo"
                    }), (0, a.jsxs)("a", {
                        target: "_blank",
                        rel: "noreferrer",
                        href: r,
                        className: "grab-hero-rating-text font-pairing-secondary text-sm font-semibold text-white transition-colors hover:text-white/80",
                        children: [t.googRating, " stars on Google"]
                    })]
                })
            }
            var j = r(40440);
            let v = e => {
                    let {
                        website: t,
                        className: r,
                        textClassName: s,
                        bgClassName: o
                    } = e, n = (0, i.$5)(t);
                    return (0, a.jsxs)("div", {
                        className: r,
                        children: [(0, a.jsxs)("div", {
                            className: (0, i.cn)("inline-flex gap-1 rounded-dynamic bg-white/30 px-3 py-1.5 text-yellow-400", o),
                            children: [(0, a.jsx)(f.Z, {
                                className: "h-4 w-4 fill-current"
                            }), (0, a.jsx)(f.Z, {
                                className: "h-4 w-4 fill-current"
                            }), (0, a.jsx)(f.Z, {
                                className: "h-4 w-4 fill-current"
                            }), (0, a.jsx)(f.Z, {
                                className: "h-4 w-4 fill-current"
                            }), (0, a.jsx)(f.Z, {
                                className: "h-4 w-4 fill-current"
                            })]
                        }), (0, a.jsxs)("a", {
                            target: "_blank",
                            rel: "noreferrer",
                            href: n,
                            className: s,
                            children: [t.googRating, " stars on Google"]
                        }), (0, a.jsx)(l.default, {
                            src: "/google-g-logo.svg",
                            width: 20,
                            height: 20,
                            loading: "eager",
                            alt: "google logo"
                        })]
                    })
                },
                w = e => {
                    let {
                        website: t,
                        className: r
                    } = e;
                    return (0, a.jsxs)("div", {
                        className: r,
                        children: [(0, a.jsx)(l.default, {
                            src: "/google-g-logo.svg",
                            width: 20,
                            height: 20,
                            loading: "eager",
                            alt: "google logo",
                            className: "mx-auto block"
                        }), (0, a.jsxs)("a", {
                            target: "_blank",
                            rel: "noreferrer",
                            href: (0, i.$5)(t),
                            className: "block font-pairing-secondary text-derivative-900",
                            children: [t.googRating, " stars on Google"]
                        }), (0, a.jsxs)("div", {
                            className: "mx-auto flex gap-1 text-yellow-400",
                            children: [(0, a.jsx)(f.Z, {
                                className: "h-4 w-4 fill-current"
                            }), (0, a.jsx)(f.Z, {
                                className: "h-4 w-4 fill-current"
                            }), (0, a.jsx)(f.Z, {
                                className: "h-4 w-4 fill-current"
                            }), (0, a.jsx)(f.Z, {
                                className: "h-4 w-4 fill-current"
                            }), (0, a.jsx)(f.Z, {
                                className: "h-4 w-4 fill-current"
                            })]
                        })]
                    })
                },
                N = {
                    0: e => {
                        let {
                            content: t,
                            website: r
                        } = e, c = t.heroMediaType || "bgImage";
                        return (0, a.jsx)("div", {
                            className: "grab-hero-section relative min-h-[700px] bg-secondary/10 bg-white md:px-4",
                            children: (0, a.jsx)(s.Z, {
                                className: "grab-hero-wrapper relative z-10 h-full px-0 pb-12 md:pt-20 lg:pb-40 xl:pb-48",
                                children: (0, a.jsx)("div", {
                                    className: "flex flex-col sm:flex-row",
                                    children: (0, a.jsxs)("section", {
                                        className: "grab-hero-content flex w-full max-w-7xl flex-col justify-center lg:gap-11",
                                        children: [(0, a.jsxs)("div", {
                                            className: "grab-hero-background relative flex min-h-[300px] w-full flex-col gap-4 bg-primary px-6 pb-32 pt-14 shadow-lg sm:px-12 md:gap-8 md:rounded-dynamic lg:pb-24 lg:pt-16",
                                            children: [(0, a.jsx)("h1", {
                                                className: "relative z-10 font-pairing-primary text-4xl font-bold text-primaryContrast md:text-5xl lg:max-w-md lg:text-6xl xl:max-w-[550px]",
                                                children: t.header
                                            }), t ? .subheader && (0, a.jsx)("p", {
                                                className: "grab-hero-subheader max-w-xl font-pairing-secondary text-xl tracking-tight text-primaryContrast lg:max-w-md xl:max-w-[550px]",
                                                children: t.subheader
                                            }), "bgImage" === c ? (0, a.jsx)("div", {
                                                className: "grab-hero-image absolute right-16 top-20 hidden h-[550px] w-[425px] rounded-dynamic border-[20px] border-white shadow-xl lg:block",
                                                children: (0, a.jsx)(l.default, {
                                                    src: (0, i.xH)(t.bgImage),
                                                    fill: !0,
                                                    sizes: "425px",
                                                    alt: "Hero image",
                                                    priority: !0,
                                                    className: "h-full w-full object-cover"
                                                })
                                            }) : (0, a.jsx)("div", {
                                                className: "grab-hero-image absolute right-16 top-20 hidden h-[550px] w-[425px] rounded-dynamic border-[20px] border-white shadow-xl lg:block",
                                                children: (0, a.jsx)(n.Z, {
                                                    src: t.videoUrl,
                                                    className: "h-full w-full object-cover",
                                                    hideVideoControls: t.hideVideoControls
                                                })
                                            })]
                                        }), (0, a.jsxs)("div", {
                                            className: "grab-hero-buttons -mt-20 flex flex-col-reverse justify-between gap-6 px-4 lg:-mt-0 lg:flex-row lg:pl-12 lg:pr-[500px] xl:pr-[550px]",
                                            children: [(0, a.jsxs)("div", {
                                                className: "flex flex-col gap-6",
                                                children: [(0, a.jsx)(o.Z, {
                                                    content: t,
                                                    conversions: r.conversions,
                                                    website: r,
                                                    primaryClassName: "grab-hero-button-primary block rounded-dynamic bg-secondary !px-8 py-3 text-sm font-medium text-secondaryContrast shadow hover:bg-secondary focus:outline-none focus:ring active:bg-primaryDarker",
                                                    secondaryClassName: "grab-hero-button-secondary block rounded-dynamic border border-primary !px-8 py-3 text-sm font-medium text-primary shadow hover:text-primaryDarker focus:outline-none focus:ring"
                                                }), (0, j.S)(r) && (0, a.jsx)(v, {
                                                    website: r,
                                                    className: "flex items-center gap-2",
                                                    bgClassName: "bg-transparent",
                                                    textClassName: "inline-block font-pairing-secondary text-sm !text-secondaryDarker"
                                                })]
                                            }), "bgImage" === c ? (0, a.jsx)("div", {
                                                className: "grab-hero-image-wrapper relative h-96 w-full rounded-dynamic border-[15px] border-white md:border-[20px] lg:hidden",
                                                children: (0, a.jsx)(l.default, {
                                                    src: (0, i.xH)(t.bgImage),
                                                    fill: !0,
                                                    sizes: "100vw",
                                                    alt: "Hero image",
                                                    priority: !0,
                                                    className: "grab-hero-image h-full w-full object-cover"
                                                })
                                            }) : (0, a.jsx)("div", {
                                                className: "grab-hero-image-wrapper relative h-96 w-full rounded-dynamic border-[15px] border-white md:border-[20px] lg:hidden",
                                                children: (0, a.jsx)(n.Z, {
                                                    src: t.videoUrl,
                                                    className: "h-full w-full object-cover",
                                                    hideVideoControls: t.hideVideoControls
                                                })
                                            })]
                                        })]
                                    })
                                })
                            })
                        })
                    },
                    1: e => {
                        let {
                            content: t,
                            website: r
                        } = e, d = t.heroMediaType || "bgImage";
                        return (0, a.jsx)("div", {
                            className: "grab-hero-section relative overflow-hidden rounded-b-dynamic text-primaryContrast md:mx-3 md:bg-primary md:py-24 lg:min-h-[600px] lg:py-32",
                            children: (0, a.jsxs)(s.Z, {
                                className: "grab-hero-wrapper px-0",
                                children: [(0, a.jsxs)("div", {
                                    className: "grab-hero-text-container bg-primary px-4 py-16 text-center md:w-1/2 md:bg-none md:py-0 md:pl-8 md:pr-12 md:text-left lg:pr-12 xl:pl-0 xl:pr-24",
                                    children: [(0, a.jsx)(c, {
                                        className: "grab-hero-grid absolute inset-y-0 left-0 w-full text-primary md:w-1/2"
                                    }), (0, a.jsxs)("div", {
                                        className: "grab-hero-content relative z-10",
                                        children: [(0, a.jsx)("h1", {
                                            className: "grab-hero-title mb-6 font-pairing-primary text-4xl font-extrabold text-primaryContrast md:text-5xl lg:text-6xl",
                                            children: t.header
                                        }), t ? .subheader && (0, a.jsx)("p", {
                                            className: "grab-hero-subtitle mb-10 font-pairing-secondary text-xl tracking-tight text-primaryContrast opacity-80 lg:text-2xl",
                                            children: t.subheader
                                        }), (0, a.jsx)("div", {
                                            className: "grab-hero-buttons",
                                            children: (0, a.jsx)(o.Z, {
                                                content: t,
                                                conversions: r.conversions,
                                                website: r
                                            })
                                        })]
                                    })]
                                }), "bgImage" === d ? (0, a.jsx)(l.default, {
                                    src: (0, i.xH)(t.bgImage),
                                    alt: "Hero image",
                                    width: 710,
                                    height: 628,
                                    sizes: "(max-width: 768px) 100vw, 50vw",
                                    priority: !0,
                                    className: "grab-hero-image relative inset-y-0 right-0 h-72 rounded-b-dynamic object-cover md:absolute md:h-full md:w-1/2 md:rounded-br-dynamic"
                                }) : (0, a.jsx)(n.Z, {
                                    src: t.videoUrl,
                                    className: "grab-hero-image relative inset-y-0 right-0 h-72 rounded-b-dynamic object-cover md:absolute md:h-full md:w-1/2 md:rounded-br-dynamic",
                                    hideVideoControls: t.hideVideoControls
                                }), (0, j.S)(r) && (0, a.jsx)(w, {
                                    website: r,
                                    className: "grab-hero-rating bottom-4 right-4 mt-8 flex flex-col gap-1 bg-white p-4 text-center md:absolute md:mt-0 md:rounded-dynamic"
                                })]
                            })
                        })
                    },
                    2: e => {
                        let {
                            content: t,
                            website: r
                        } = e, s = t.heroMediaType || "bgImage";
                        return (0, a.jsxs)("section", {
                            className: "grab-hero-section relative",
                            children: ["bgImage" === s && t.bgImage && (0, a.jsx)(l.default, {
                                src: (0, i.xH)(t.bgImage),
                                fill: !0,
                                sizes: "100vw",
                                alt: "Hero image",
                                priority: !0,
                                className: "grab-hero-background h-full w-full object-cover"
                            }), "video" === s && t.videoUrl && (0, a.jsx)(n.Z, {
                                src: t.videoUrl,
                                className: "grab-hero-background h-full w-full object-cover",
                                style: {
                                    position: "absolute",
                                    inset: 0,
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover"
                                },
                                hideVideoControls: t.hideVideoControls
                            }), (0, a.jsx)("div", {
                                className: "grab-hero-overlay absolute inset-0 bg-white/75 sm:bg-transparent sm:bg-gradient-to-r sm:from-white/95 sm:via-white/70 sm:to-white/25"
                            }), (0, a.jsx)(d, {
                                className: "grab-hero-wave absolute bottom-0 right-0 z-10 h-[60px] w-full sm:h-[110px]"
                            }), (0, a.jsx)(x, {
                                className: "grab-hero-accent-wave absolute bottom-0 right-0 z-0 h-[50px] w-full text-primary sm:h-[90px]"
                            }), (0, a.jsx)("div", {
                                className: "grab-hero-content relative mx-auto max-w-7xl px-4 py-32 sm:px-6 md:pb-64 md:pt-36 lg:flex lg:items-center xl:px-0",
                                children: (0, a.jsxs)("div", {
                                    className: "grab-hero-text-container max-w-5xl text-center sm:text-left",
                                    children: [(0, a.jsx)("h1", {
                                        className: "grab-hero-title font-pairing-primary text-4xl font-black sm:text-5xl lg:text-7xl",
                                        children: t.header
                                    }), t ? .subheader && (0, a.jsx)("p", {
                                        className: "grab-hero-subtitle mt-4 max-w-2xl font-pairing-secondary sm:text-2xl",
                                        children: t.subheader
                                    }), (0, a.jsx)("div", {
                                        className: "grab-hero-buttons my-8",
                                        children: (0, a.jsx)(o.Z, {
                                            website: r,
                                            content: t,
                                            conversions: r.conversions,
                                            primaryClassName: "grab-hero-button-primary block w-full rounded-dynamic bg-primary !px-8 py-3 !text-lg font-medium text-primaryContrast shadow hover:bg-primary focus:outline-none focus:ring active:bg-primaryDarker sm:w-auto",
                                            secondaryClassName: "grab-hero-button-secondary block w-full rounded-dynamic bg-white !px-8 py-3 !text-lg font-medium text-primary shadow hover:text-primaryDarker focus:outline-none focus:ring sm:w-auto"
                                        })
                                    }), (0, j.S)(r) && (0, a.jsx)(v, {
                                        website: r,
                                        className: "grab-hero-rating flex items-center gap-2"
                                    })]
                                })
                            })]
                        })
                    },
                    3: function(e) {
                        let {
                            content: t,
                            website: r
                        } = e, s = t.heroMediaType || "bgImage";
                        return (0, a.jsx)("div", {
                            className: "grab-hero-section bg-white",
                            children: (0, a.jsxs)("div", {
                                className: "grab-hero-container relative isolate py-16 pb-0",
                                children: [(0, a.jsx)("div", {
                                    className: "grab-hero-wrapper px-6",
                                    children: (0, a.jsx)("div", {
                                        className: "grab-hero-content mx-auto max-w-7xl xl:px-0",
                                        children: (0, a.jsxs)("div", {
                                            className: "grab-hero-flex-container flex flex-col items-center justify-center gap-4 text-center sm:gap-10 md:flex-row md:justify-between md:text-left lg:gap-44",
                                            children: [(0, a.jsx)("h1", {
                                                className: "grab-hero-title font-pairing-primary text-4xl font-bold tracking-tight text-derivative-900 sm:text-5xl lg:text-6xl",
                                                children: t.header
                                            }), (0, a.jsxs)("div", {
                                                className: "grab-hero-text-container flex flex-col justify-between gap-10 md:max-w-[370px]",
                                                children: [t ? .subheader && (0, a.jsx)("p", {
                                                    className: "grab-hero-subtitle text-derivative-800 font-pairing-secondary text-lg font-medium leading-8 sm:text-xl",
                                                    children: t.subheader
                                                }), (0, a.jsxs)("div", {
                                                    className: "grab-hero-buttons-container flex flex-col gap-5",
                                                    children: [(0, a.jsx)(o.Z, {
                                                        website: r,
                                                        content: t,
                                                        conversions: r.conversions,
                                                        primaryClassName: "grab-hero-button-primary block w-full rounded-dynamic bg-secondary !px-8 py-3 text-sm font-medium text-secondaryContrast shadow hover:bg-secondary focus:outline-none focus:ring active:bg-primaryDarker",
                                                        secondaryClassName: "grab-hero-button-secondary block w-full rounded-dynamic border border-primary !px-8 py-3 text-sm font-medium text-primary shadow hover:text-primaryDarker focus:outline-none focus:ring"
                                                    }), (0, j.S)(r) && (0, a.jsx)(v, {
                                                        website: r,
                                                        className: "grab-hero-rating flex items-center justify-center gap-2 md:justify-start",
                                                        textClassName: "grab-hero-rating-text inline-block font-pairing-secondary text-sm"
                                                    })]
                                                })]
                                            })]
                                        })
                                    })
                                }), "bgImage" === s ? t.bgImage && (0, a.jsx)(a.Fragment, {
                                    children: (0, a.jsxs)("div", {
                                        className: "grab-hero-image-container relative mx-auto mt-12 overflow-hidden px-6 pb-12 sm:mt-24 md:pb-24 lg:px-8",
                                        children: [(0, a.jsx)("div", {
                                            className: "grab-hero-image-wrapper mx-auto h-[300px] max-w-7xl md:h-[600px]",
                                            children: (0, a.jsx)(l.default, {
                                                src: (0, i.xH)(t.bgImage),
                                                alt: "Hero image",
                                                priority: !0,
                                                width: 1216,
                                                height: 721,
                                                sizes: "(max-width: 1024px) 100vw, 50vw",
                                                className: "grab-hero-image h-full w-full rounded-dynamic object-cover shadow-2xl ring-1 ring-derivative-900/10"
                                            })
                                        }), (0, a.jsx)("div", {
                                            className: "grab-hero-image-background absolute left-0 right-0 top-24 -z-10 h-full w-full bg-primary sm:top-36"
                                        })]
                                    })
                                }) : t.videoUrl && (0, a.jsxs)("div", {
                                    className: "grab-hero-image-container relative mx-auto mt-12 overflow-hidden px-6 pb-12 sm:mt-24 md:pb-24 lg:px-8",
                                    children: [(0, a.jsx)("div", {
                                        className: "grab-hero-image-wrapper mx-auto h-[300px] max-w-7xl md:h-[600px]",
                                        children: (0, a.jsx)(n.Z, {
                                            src: t.videoUrl,
                                            className: "grab-hero-image h-full w-full rounded-dynamic object-cover shadow-2xl ring-1 ring-derivative-900/10",
                                            style: {
                                                width: "100%",
                                                height: "100%",
                                                objectFit: "cover"
                                            },
                                            hideVideoControls: t.hideVideoControls
                                        })
                                    }), (0, a.jsx)("div", {
                                        className: "grab-hero-image-background absolute left-0 right-0 top-24 -z-10 h-full w-full bg-primary sm:top-36"
                                    })]
                                })]
                            })
                        })
                    },
                    4: e => {
                        let {
                            content: t,
                            website: r
                        } = e, s = t.heroMediaType || "bgImage";
                        return (0, a.jsxs)("section", {
                            className: "grab-hero-section relative",
                            children: ["bgImage" === s ? (0, a.jsx)(l.default, {
                                src: (0, i.xH)(t.bgImage),
                                fill: !0,
                                sizes: "100vw",
                                alt: `Hero image for ${r.companyName}`,
                                quality: 50,
                                className: "grab-hero-background h-full w-full object-cover",
                                priority: !0
                            }) : (0, a.jsx)(n.Z, {
                                src: t.videoUrl,
                                className: "grab-hero-background h-full w-full object-cover",
                                style: {
                                    position: "absolute",
                                    inset: 0,
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover"
                                },
                                hideVideoControls: t.hideVideoControls
                            }), (0, a.jsx)("div", {
                                className: "grab-hero-overlay-primary absolute inset-0 bg-primary opacity-30"
                            }), (0, a.jsx)("div", {
                                className: "grab-hero-overlay-dark absolute inset-0 bg-derivative-900 opacity-25"
                            }), (0, a.jsx)("div", {
                                className: "grab-hero-content relative mx-auto max-w-7xl justify-center px-4 py-32 sm:px-6 md:py-44 lg:flex lg:items-center xl:px-0",
                                children: (0, a.jsxs)("div", {
                                    className: "grab-hero-text-container flex max-w-5xl flex-col items-center gap-4 text-center",
                                    children: [(0, j.S)(r) && (0, a.jsx)(v, {
                                        website: r,
                                        className: "grab-hero-rating flex items-center gap-2",
                                        textClassName: "grab-hero-rating-text inline-block font-pairing-secondary text-sm text-white"
                                    }), (0, a.jsx)("h1", {
                                        className: "grab-hero-title font-pairing-primary text-4xl font-extrabold text-primaryContrast sm:text-5xl lg:text-7xl",
                                        style: {
                                            textShadow: "0 0 30px rgba(0,0,0,0.8)"
                                        },
                                        children: t.header
                                    }), t ? .subheader && (0, a.jsx)("p", {
                                        className: "grab-hero-subtitle mt-6 max-w-4xl text-center font-pairing-secondary text-primaryContrast sm:text-2xl",
                                        children: t.subheader
                                    }), (0, a.jsx)("div", {
                                        className: "grab-hero-buttons mt-12 flex justify-center text-center",
                                        children: (0, a.jsx)(o.Z, {
                                            website: r,
                                            content: t,
                                            conversions: r.conversions,
                                            primaryClassName: "grab-hero-button-primary block w-full rounded-dynamic bg-white !px-8 py-3 text-sm font-medium text-primary shadow hover:text-primaryDarker focus:outline-none focus:ring sm:w-auto",
                                            secondaryClassName: "grab-hero-button-secondary block w-full border-primary rounded-dynamic bg-primary !px-8 py-3 text-sm font-medium text-primaryContrast shadow focus:outline-none focus:ring active:bg-primary sm:w-auto"
                                        })
                                    })]
                                })
                            })]
                        })
                    },
                    5: e => {
                        let {
                            content: t,
                            website: r
                        } = e, s = t.heroMediaType || "bgImage";
                        return (0, a.jsxs)("section", {
                            className: "grab-hero-section relative xl:min-h-[calc(100vh-80px)]",
                            children: ["bgImage" === s ? (0, a.jsx)(l.default, {
                                src: (0, i.xH)(t.bgImage),
                                fill: !0,
                                sizes: "100vw",
                                alt: "Hero image",
                                priority: !0,
                                className: "grab-hero-background h-full w-full object-cover"
                            }) : (0, a.jsx)(n.Z, {
                                src: t.videoUrl,
                                className: "grab-hero-background h-full w-full object-cover",
                                style: {
                                    position: "absolute",
                                    inset: 0,
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover"
                                },
                                hideVideoControls: t.hideVideoControls
                            }), (0, a.jsx)("div", {
                                className: "grab-hero-overlay absolute inset-0 bg-gradient-to-r from-primary/70 via-primary/50 to-primary/35"
                            }), (0, a.jsx)(h, {
                                className: "grab-hero-shape absolute bottom-0 right-0 h-[65%] md:h-full"
                            }), (0, a.jsx)("div", {
                                className: "grab-hero-content relative mx-auto max-w-7xl items-start px-4 pb-56 pt-16 sm:px-6 md:flex md:py-48 lg:items-center xl:px-0",
                                children: (0, a.jsxs)("div", {
                                    className: "grab-hero-text-container flex max-w-lg flex-col gap-6 text-primaryContrast md:gap-9 lg:max-w-2xl xl:max-w-3xl",
                                    children: [(0, a.jsx)("h1", {
                                        className: "grab-hero-title font-pairing-primary text-4xl font-extrabold sm:text-5xl lg:text-7xl",
                                        children: t.header
                                    }), t ? .subheader && (0, a.jsx)("p", {
                                        className: "grab-hero-subtitle max-w-2xl font-pairing-secondary text-xl tracking-tight sm:text-2xl",
                                        children: t.subheader
                                    }), (0, a.jsx)("div", {
                                        className: "grab-hero-buttons",
                                        children: (0, a.jsx)(o.Z, {
                                            website: r,
                                            content: t,
                                            conversions: r.conversions,
                                            primaryClassName: "grab-hero-button-primary block w-full rounded-dynamic bg-primary !px-8 py-3 !text-sm font-medium text-primaryContrast shadow hover:bg-primary focus:outline-none focus:ring active:bg-primaryDarker sm:w-auto",
                                            secondaryClassName: "grab-hero-button-secondary block w-full rounded-dynamic bg-white !px-8 py-3 !text-sm font-medium text-primary shadow hover:text-primaryDarker focus:outline-none focus:ring sm:w-auto"
                                        })
                                    })]
                                })
                            }), (0, j.S)(r) && (0, a.jsx)(w, {
                                website: r,
                                className: "grab-hero-rating absolute -bottom-12 right-4 z-10 mt-0 flex flex-col gap-1 rounded-dynamic bg-white p-4 text-center shadow-xl md:bottom-auto md:top-1/2 md:-translate-y-1/2"
                            })]
                        })
                    },
                    6: e => {
                        let {
                            content: t,
                            website: r
                        } = e, c = t.heroMediaType || "bgImage";
                        return (0, a.jsx)("div", {
                            className: "grab-hero-section relative overflow-hidden bg-primary py-20 text-primaryContrast md:py-16 lg:py-32 lg:pb-28",
                            children: (0, a.jsx)(s.Z, {
                                className: "grab-hero-container px-0",
                                children: (0, a.jsxs)("div", {
                                    className: (0, i.cn)("grab-hero-content flex flex-col-reverse items-center justify-between gap-8 px-8 md:py-0 lg:flex-row lg:gap-6 lg:pr-24 xl:pl-0", (0, j.S)(r) && "gap-20"),
                                    children: [(0, a.jsx)(p, {
                                        className: "grab-hero-grid absolute left-0 top-0 hidden w-[1000px] text-primary opacity-50 lg:block"
                                    }), (0, a.jsx)(g, {
                                        className: "grab-hero-bg-elements absolute bottom-0 right-0 hidden text-primary opacity-20 md:w-3/5 lg:block"
                                    }), (0, a.jsx)(m, {
                                        className: "grab-hero-bg-elements-mobile absolute right-0 top-0 w-full text-primary opacity-20 sm:w-fit lg:hidden"
                                    }), (0, a.jsxs)("div", {
                                        className: "grab-hero-text-container relative z-10 flex max-w-lg flex-col gap-8",
                                        children: [(0, a.jsx)("h1", {
                                            className: "grab-hero-title font-pairing-primary text-4xl font-bold text-primaryContrast md:text-6xl lg:text-7xl",
                                            children: t.header
                                        }), t ? .subheader && (0, a.jsx)("p", {
                                            className: "grab-hero-subtitle font-pairing-secondary text-xl tracking-tight text-primaryContrast opacity-80 lg:text-2xl",
                                            children: t.subheader
                                        }), (0, a.jsx)("div", {
                                            className: "grab-hero-buttons",
                                            children: (0, a.jsx)(o.Z, {
                                                content: t,
                                                conversions: r.conversions,
                                                website: r
                                            })
                                        })]
                                    }), (0, a.jsxs)("div", {
                                        className: " grab-hero-image-container relative z-10 w-full sm:max-w-[75%] lg:h-[584px] lg:w-[476px]",
                                        children: ["bgImage" === c ? (0, a.jsx)(l.default, {
                                            src: (0, i.xH)(t.bgImage),
                                            alt: "Hero image",
                                            width: 476,
                                            height: 584,
                                            sizes: "(max-width: 1024px) 100vw, 476px",
                                            priority: !0,
                                            className: "grab-hero-image z-10 h-full w-full rounded-dynamic object-cover",
                                            style: {
                                                maxHeight: "584px"
                                            }
                                        }) : (0, a.jsx)(n.Z, {
                                            src: t.videoUrl,
                                            className: "grab-hero-image z-10 h-full w-full rounded-dynamic object-cover",
                                            hideVideoControls: t.hideVideoControls
                                        }), (0, j.S)(r) && (0, a.jsx)(w, {
                                            website: r,
                                            className: "grab-hero-rating absolute bottom-0 left-1/2 flex -translate-x-1/2 translate-y-1/2 flex-col gap-1 rounded-dynamic bg-white p-4 text-center lg:-right-20 lg:bottom-auto lg:left-auto lg:top-28 lg:translate-x-0 lg:translate-y-0"
                                        })]
                                    })]
                                })
                            })
                        })
                    },
                    7: function(e) {
                        let {
                            content: t,
                            website: r
                        } = e, s = t.heroMediaType || "bgImage", c = (0, i.$5)(r), d = r.reviews ? .length;
                        return (0, a.jsx)("div", {
                            className: (0, i.cn)("grab-hero-section bg-white px-6 py-16 xl:px-0", t.isDarkMode && "bg-derivative-900"),
                            children: (0, a.jsx)("div", {
                                className: "mx-auto max-w-7xl",
                                children: (0, a.jsxs)("div", {
                                    className: "grab-hero-container relative isolate grid grid-cols-1 gap-12 lg:grid-cols-2",
                                    children: [(0, a.jsxs)("div", {
                                        className: "relative order-2 lg:order-1",
                                        children: [(0, j.S)(r) && (0, a.jsx)("div", {
                                            className: (0, i.cn)("grab-hero-buttons-container absolute bottom-7 left-7 right-7 z-10 flex h-40 flex-col items-center justify-start rounded-dynamic bg-white/90 p-5 backdrop-blur-sm lg:justify-center lg:p-3 ", t.isDarkMode && "bg-derivative-900/90 text-white"),
                                            children: (0, a.jsxs)("div", {
                                                className: "flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center lg:gap-14",
                                                children: [(0, a.jsxs)("div", {
                                                    className: "flex flex-col gap-2",
                                                    children: [(0, a.jsxs)("a", {
                                                        target: "_blank",
                                                        rel: "noreferrer",
                                                        href: c,
                                                        className: "grab-hero-rating-text inline-block font-pairing-secondary font-semibold leading-[1.2] ",
                                                        children: ["Rated ", r.googRating.toFixed(1)]
                                                    }), (0, a.jsxs)("div", {
                                                        className: "inline-flex gap-1 text-yellow-400",
                                                        children: [(0, a.jsx)(f.Z, {
                                                            className: "h-4 w-4 fill-current"
                                                        }), (0, a.jsx)(f.Z, {
                                                            className: "h-4 w-4 fill-current"
                                                        }), (0, a.jsx)(f.Z, {
                                                            className: "h-4 w-4 fill-current"
                                                        }), (0, a.jsx)(f.Z, {
                                                            className: "h-4 w-4 fill-current"
                                                        }), (0, a.jsx)(f.Z, {
                                                            className: "h-4 w-4 fill-current"
                                                        })]
                                                    })]
                                                }), (0, a.jsxs)("div", {
                                                    className: "flex flex-col gap-1",
                                                    children: [(0, a.jsxs)("p", {
                                                        className: "grab-hero-rating-text inline-block font-pairing-secondary text-2xl font-semibold leading-[1.1]",
                                                        children: [d, "+"]
                                                    }), (0, a.jsxs)("p", {
                                                        className: (0, i.cn)("grab-hero-rating-text inline-block font-pairing-secondary leading-[1.5]", t.isDarkMode && "text-derivative-200"),
                                                        children: ["Rated best by over ", d, " customers"]
                                                    })]
                                                })]
                                            })
                                        }), "bgImage" === s ? t.bgImage && (0, a.jsx)("div", {
                                            className: "grab-hero-image-container relative  overflow-hidden ",
                                            children: (0, a.jsx)("div", {
                                                className: "grab-hero-image-wrapper mx-auto h-full max-w-7xl md:h-[700px]",
                                                children: (0, a.jsx)(l.default, {
                                                    src: (0, i.xH)(t.bgImage),
                                                    alt: "Hero image",
                                                    priority: !0,
                                                    width: 1216,
                                                    height: 721,
                                                    sizes: "(max-width: 1024px) 100vw, 50vw",
                                                    className: "grab-hero-image ring-derivative-900/10 h-full w-full rounded-dynamic object-cover shadow-2xl ring-1"
                                                })
                                            })
                                        }) : t.videoUrl && (0, a.jsx)("div", {
                                            className: "grab-hero-image-container relative  overflow-hidden ",
                                            children: (0, a.jsx)("div", {
                                                className: "grab-hero-image-wrapper mx-auto h-full max-w-7xl  md:h-[700px]",
                                                children: (0, a.jsx)(n.Z, {
                                                    src: t.videoUrl,
                                                    className: "grab-hero-image ring-derivative-900/10 h-full w-full rounded-dynamic object-cover shadow-2xl ring-1",
                                                    style: {
                                                        width: "100%",
                                                        height: "100%",
                                                        objectFit: "cover"
                                                    },
                                                    hideVideoControls: t.hideVideoControls
                                                })
                                            })
                                        })]
                                    }), (0, a.jsxs)("div", {
                                        className: "grab-hero-flex-container order-1 flex h-full w-full flex-col justify-center gap-8 lg:order-2 lg:max-w-xl",
                                        children: [(0, a.jsxs)("div", {
                                            className: "flex flex-col gap-7",
                                            children: [(0, a.jsx)("h1", {
                                                className: (0, i.cn)("grab-hero-title line-height-[1.1] font-pairing-primary text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl", t.isDarkMode && "text-white"),
                                                children: t.header
                                            }), t ? .subheader && (0, a.jsx)("p", {
                                                className: (0, i.cn)("grab-hero-subtitle font-pairing-secondary text-lg leading-[1.5]", t.isDarkMode && "text-derivative-200"),
                                                children: t.subheader
                                            })]
                                        }), (0, a.jsx)(o.Z, {
                                            website: r,
                                            content: t,
                                            conversions: r.conversions,
                                            primaryClassName: "grab-hero-button-primary block rounded-dynamic bg-derivative-500 !px-5 !py-3.5 text-sm !font-semibold text-white shadow focus:outline-none",
                                            secondaryClassName: (0, i.cn)("grab-hero-button-secondary block rounded-dynamic border border-derivative-900 !px-5 !py-3.5 text-sm !font-semibold text-derivative-900 shadow focus:outline-none focus:ring", t.isDarkMode && "text-derivative-900 bg-white")
                                        })]
                                    })]
                                })
                            })
                        })
                    },
                    8: e => {
                        let {
                            content: t,
                            website: r
                        } = e, s = t.heroMediaType || "bgImage", {
                            first: c,
                            second: d
                        } = (0, i.Kn)(t.header || "");
                        return (0, a.jsxs)("section", {
                            className: "grab-hero-section relative min-h-[90vh] overflow-hidden bg-derivative-900",
                            children: ["bgImage" === s ? (0, a.jsx)(l.default, {
                                src: (0, i.xH)(t.bgImage),
                                fill: !0,
                                sizes: "100vw",
                                alt: `Hero image for ${r.companyName}`,
                                quality: 60,
                                className: "grab-hero-background h-full w-full object-cover",
                                priority: !0
                            }) : (0, a.jsx)(n.Z, {
                                src: t.videoUrl,
                                className: "grab-hero-background h-full w-full object-cover",
                                style: {
                                    position: "absolute",
                                    inset: 0,
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover"
                                },
                                hideVideoControls: t.hideVideoControls
                            }), (0, a.jsx)("div", {
                                className: "grab-hero-overlay-dark absolute inset-0 bg-gradient-to-r from-derivative-900 via-derivative-900/85 to-derivative-900/40"
                            }), (0, a.jsx)("div", {
                                className: "grab-hero-overlay-bottom absolute inset-0 bg-gradient-to-t from-derivative-900/80 via-transparent to-derivative-900/30"
                            }), (0, a.jsx)(u, {
                                className: "absolute inset-0 opacity-[0.03]"
                            }), (0, a.jsx)("div", {
                                className: "absolute left-0 right-0 top-0 z-10 h-px bg-white/[0.06]"
                            }), (0, a.jsx)("div", {
                                className: "grab-hero-content relative z-10 mx-auto flex min-h-[90vh] max-w-7xl items-center px-6 py-24 sm:px-8 md:py-32 lg:py-40 xl:px-4",
                                children: (0, a.jsxs)("div", {
                                    className: "grab-hero-text-container flex max-w-2xl flex-col gap-8",
                                    children: [(0, j.S)(r) && (0, a.jsx)(b, {
                                        website: r
                                    }), (0, a.jsxs)("h1", {
                                        className: "grab-hero-title font-pairing-primary text-5xl font-extrabold uppercase leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl xl:text-[80px]",
                                        children: [(0, a.jsxs)("span", {
                                            className: "text-white",
                                            children: [c, " "]
                                        }), d && (0, a.jsx)("span", {
                                            className: "text-primary",
                                            children: d
                                        })]
                                    }), t ? .subheader && (0, a.jsx)("p", {
                                        className: "grab-hero-subtitle max-w-lg font-pairing-secondary text-lg leading-relaxed text-white/70 sm:text-xl",
                                        children: t.subheader
                                    }), (0, a.jsx)("div", {
                                        className: "grab-hero-buttons mt-2 flex items-center gap-4",
                                        children: (0, a.jsx)(o.Z, {
                                            website: r,
                                            content: t,
                                            conversions: r.conversions,
                                            primaryClassName: "grab-hero-button-primary block rounded-dynamic bg-secondary !px-8 !py-3.5 text-sm font-bold uppercase tracking-wide text-secondaryContrast shadow-lg shadow-secondary/25 transition-all hover:shadow-xl hover:shadow-secondary/30 focus:outline-none focus:ring-2 focus:ring-secondary/50",
                                            secondaryClassName: "grab-hero-button-secondary block rounded-dynamic border border-white/30 !px-8 !py-3.5 text-sm font-bold uppercase tracking-wide text-white transition-all hover:border-white/60 hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-white/20"
                                        })
                                    })]
                                })
                            }), (0, a.jsx)("div", {
                                className: "absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-derivative-900 to-transparent"
                            })]
                        })
                    },
                    9: e => {
                        let {
                            content: t,
                            website: r
                        } = e, s = t.heroMediaType || "bgImage", {
                            first: c,
                            second: d
                        } = (0, i.Kn)(t.header || "");
                        return (0, a.jsxs)("section", {
                            className: "grab-hero-section relative min-h-[90vh] overflow-hidden rounded-b-dynamic bg-derivative-900",
                            "aria-label": `Hero for ${r?.companyName??"site"}`,
                            children: ["bgImage" === s ? (0, a.jsx)(l.default, {
                                src: (0, i.xH)(t.bgImage),
                                fill: !0,
                                sizes: "100vw",
                                alt: `Hero image for ${r.companyName}`,
                                quality: 60,
                                className: "grab-hero-background h-full w-full object-cover",
                                priority: !0
                            }) : (0, a.jsx)(n.Z, {
                                src: t.videoUrl,
                                className: "grab-hero-background h-full w-full object-cover",
                                style: {
                                    position: "absolute",
                                    inset: 0,
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover"
                                },
                                hideVideoControls: t.hideVideoControls
                            }), (0, a.jsx)("div", {
                                className: "pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-derivative-900/15 to-derivative-900/55",
                                "aria-hidden": "true"
                            }), (0, a.jsx)("div", {
                                className: "pointer-events-none absolute inset-0 bg-derivative-900/50",
                                "aria-hidden": "true"
                            }), (0, a.jsxs)("div", {
                                className: "relative z-10 mx-auto flex min-h-[90vh] max-w-7xl flex-col justify-end gap-10 px-6 py-16 sm:px-8 md:py-24 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:py-32 xl:px-4",
                                children: [(0, a.jsxs)("div", {
                                    className: "grab-hero-text-container flex max-w-2xl flex-col gap-5",
                                    children: [(0, j.S)(r) && (0, a.jsx)(y, {
                                        website: r
                                    }), (0, a.jsxs)("h1", {
                                        className: "grab-hero-title font-pairing-primary text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl",
                                        children: [(0, a.jsx)("span", {
                                            children: c
                                        }), d && (0, a.jsxs)(a.Fragment, {
                                            children: [" ", (0, a.jsx)("span", {
                                                className: "text-primary",
                                                children: d
                                            })]
                                        })]
                                    }), t ? .subheader && (0, a.jsx)("p", {
                                        className: "grab-hero-subtitle max-w-xl font-pairing-secondary text-base leading-relaxed text-white/90 sm:text-lg lg:text-xl",
                                        children: t.subheader
                                    })]
                                }), (0, a.jsx)("div", {
                                    className: "grab-hero-buttons flex flex-col items-stretch gap-3 lg:items-end",
                                    children: (0, a.jsx)(o.Z, {
                                        website: r,
                                        content: t,
                                        conversions: r.conversions,
                                        primaryClassName: "grab-hero-button-primary inline-flex h-12 w-full items-center justify-center gap-2 rounded-dynamic bg-secondary px-6 text-sm font-semibold tracking-wide text-secondaryContrast shadow-lg shadow-secondary/20 transition-all hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-secondary/50 sm:min-w-[225px]",
                                        secondaryClassName: "grab-hero-button-secondary inline-flex h-12 w-full items-center justify-center gap-2 rounded-dynamic bg-white px-6 text-sm font-semibold tracking-wide text-secondary shadow-lg transition-all hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-white/40 sm:min-w-[225px]"
                                    })
                                })]
                            })]
                        })
                    }
                },
                k = Object.keys(N).length;

            function H(e) {
                let { ...t
                } = e, r = N[t.selectedShuffleSection ? .variant ? ? t ? .content ? .variantNumber ? ? 0];
                return (0, a.jsx)(r, { ...t
                })
            }
            H.variantsCount = k
        },
        5214: function(e, t, r) {
            r.d(t, {
                Z: function() {
                    return d
                }
            });
            var a = r(67842),
                s = r(21990),
                o = r(5453),
                i = r(61538),
                l = r(87199),
                n = r(67578);

            function c(e) {
                let {
                    isPaused: t,
                    isMuted: r,
                    onTogglePause: s,
                    onToggleMute: c
                } = e;
                return (0, a.jsx)("div", {
                    id: "fixed-video-controls",
                    className: "pointer-events-none fixed bottom-24 left-0 right-0 z-30 text-center md:bottom-5",
                    children: (0, a.jsxs)("div", {
                        className: "control-button-container pointer-events-auto inline-flex gap-4 rounded-dynamic bg-derivative-900/60 px-5 py-3 backdrop-blur-sm",
                        children: [(0, a.jsx)("button", {
                            className: "control-button flex h-10 w-10 cursor-pointer items-center justify-center rounded-dynamic border-none bg-transparent text-white transition-all duration-200 ease-in-out hover:bg-white/10",
                            "aria-label": t ? "Play" : "Pause",
                            onClick: s,
                            type: "button",
                            children: t ? (0, a.jsx)(o.Z, {
                                size: 24
                            }) : (0, a.jsx)(i.Z, {
                                size: 24
                            })
                        }), (0, a.jsx)("button", {
                            className: "control-button flex h-10 w-10 cursor-pointer items-center justify-center rounded-dynamic border-none bg-transparent text-white transition-all duration-200 ease-in-out hover:bg-white/10",
                            "aria-label": r ? "Unmute" : "Mute",
                            onClick: c,
                            type: "button",
                            children: r ? (0, a.jsx)(l.Z, {
                                size: 24
                            }) : (0, a.jsx)(n.Z, {
                                size: 24
                            })
                        })]
                    })
                })
            }

            function d(e) {
                let {
                    src: t,
                    className: r,
                    style: o,
                    hideVideoControls: i,
                    defaultControls: l = !1
                } = e, [n, d] = (0, s.useState)(!1), [x, h] = (0, s.useState)(!0), [m, g] = (0, s.useState)(!0), p = (0, s.useRef)(null), f = (0, s.useRef)(null);
                return (0, s.useEffect)(() => {
                    if (p.current) {
                        if (p.current.muted = x, n) p.current.pause();
                        else {
                            let e = p.current.play();
                            void 0 !== e && e.catch(e => {
                                console.error("Error in effect when playing video:", e), d(!0)
                            })
                        }
                    }
                }, [x, n]), (0, s.useEffect)(() => {
                    if (!f.current || i) return;
                    let e = f.current,
                        t = new IntersectionObserver(e => {
                            e.forEach(e => {
                                g(e.isIntersecting)
                            })
                        }, {
                            threshold: .1,
                            rootMargin: "0px 0px -100px 0px"
                        });
                    return t.observe(e), () => {
                        t.unobserve(e)
                    }
                }, [i]), (0, a.jsxs)("div", {
                    ref: f,
                    className: "h-full w-full",
                    children: [(0, a.jsx)("video", {
                        ref: p,
                        src: t,
                        autoPlay: !0,
                        loop: !0,
                        muted: x,
                        playsInline: !0,
                        preload: "auto",
                        controls: l,
                        "aria-label": "Background video content",
                        className: r,
                        style: o,
                        onPause: () => {
                            document ? .hidden || d(!0)
                        },
                        onPlay: () => d(!1),
                        onError: e => console.error("Video error:", e)
                    }), m && !i && !l && (0, a.jsx)(c, {
                        isPaused: n,
                        isMuted: x,
                        onTogglePause: () => {
                            p.current && (p.current.paused ? p.current.play().then(() => {
                                d(!1)
                            }).catch(e => {
                                console.error("Error playing video:", e), d(!0)
                            }) : (p.current.pause(), d(!0)))
                        },
                        onToggleMute: () => {
                            p.current && (p.current.muted = !p.current.muted, h(p.current.muted))
                        }
                    })]
                })
            }
        }
    }
]);