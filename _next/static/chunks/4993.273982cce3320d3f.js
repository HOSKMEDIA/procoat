"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [4993], {
        14993: function(e, t, r) {
            r.r(t), r.d(t, {
                default: function() {
                    return f
                }
            });
            var a = r(67842),
                s = r(536),
                n = r(68687),
                i = r(23342);

            function l(e) {
                let {
                    className: t = ""
                } = e;
                return (0, a.jsx)("svg", {
                    width: "100%",
                    height: "149",
                    viewBox: "0 0 1440 149",
                    preserveAspectRatio: "none",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    className: t,
                    children: (0, a.jsx)("path", {
                        d: "M720 3.5C1365.55 4.55 1583.27 119.3 1584.65 149V-1H-144.65V147.5C-144.65 119.9 74.4528 2.3 720 3.5Z",
                        fill: "white"
                    })
                })
            }

            function o(e) {
                let {
                    className: t = ""
                } = e;
                return (0, a.jsxs)("svg", {
                    width: "870",
                    height: "610",
                    viewBox: "0 0 870 610",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    className: t,
                    children: [(0, a.jsx)("g", {
                        filter: "url(#filter0_f_548_849)",
                        children: (0, a.jsx)("g", {
                            opacity: "0.2",
                            children: (0, a.jsx)("path", {
                                d: "M0 459.21C397.645 459.21 720 312.359 720 131.21C720 -49.9394 397.645 -196.79 0 -196.79C-397.645 -196.79 -720 -49.9394 -720 131.21C-720 312.359 -397.645 459.21 0 459.21Z",
                                fill: "url(#paint0_linear_548_849)"
                            })
                        })
                    }), (0, a.jsxs)("defs", {
                        children: [(0, a.jsxs)("filter", {
                            id: "filter0_f_548_849",
                            x: "-870",
                            y: "-346.79",
                            width: "1740",
                            height: "956",
                            filterUnits: "userSpaceOnUse",
                            colorInterpolationFilters: "sRGB",
                            children: [(0, a.jsx)("feFlood", {
                                floodOpacity: "0",
                                result: "BackgroundImageFix"
                            }), (0, a.jsx)("feBlend", {
                                mode: "normal",
                                in: "SourceGraphic",
                                in2: "BackgroundImageFix",
                                result: "shape"
                            }), (0, a.jsx)("feGaussianBlur", {
                                stdDeviation: "75",
                                result: "effect1_foregroundBlur_548_849"
                            })]
                        }), (0, a.jsxs)("linearGradient", {
                            id: "paint0_linear_548_849",
                            x1: "-720",
                            y1: "-196.79",
                            x2: "-225.032",
                            y2: "889.725",
                            gradientUnits: "userSpaceOnUse",
                            children: [(0, a.jsx)("stop", {
                                stopColor: "rgb(var(--secondary-color))"
                            }), (0, a.jsx)("stop", {
                                offset: "1",
                                stopColor: "rgb(var(--primary-contrast))"
                            })]
                        })]
                    })]
                })
            }

            function c(e) {
                let {
                    className: t = ""
                } = e;
                return (0, a.jsx)("svg", {
                    className: t,
                    width: "429",
                    height: "429",
                    viewBox: "0 0 429 429",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: (0, a.jsx)("circle", {
                        cx: "214.5",
                        cy: "214.5",
                        r: "214.5",
                        fill: "rgb(var(--primary-contrast))",
                        opacity: .1
                    })
                })
            }

            function x(e) {
                let {
                    className: t = ""
                } = e;
                return (0, a.jsx)("svg", {
                    className: t,
                    width: "336",
                    height: "371",
                    viewBox: "0 0 336 371",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: (0, a.jsx)("rect", {
                        x: "48.0703",
                        y: "-12",
                        width: "305.405",
                        height: "348.407",
                        rx: "82.4267",
                        transform: "rotate(9.9282 48.0703 -12)",
                        fill: "rgb(var(--primary-contrast))",
                        opacity: .1
                    })
                })
            }
            var d = r(11196),
                m = r(35655),
                p = r(13535);

            function g(e) {
                let {
                    className: t = ""
                } = e;
                return (0, a.jsxs)("svg", {
                    width: "100%",
                    height: "100%",
                    xmlns: "http://www.w3.org/2000/svg",
                    className: t,
                    children: [(0, a.jsxs)("filter", {
                        id: "ctaNoiseFilter",
                        children: [(0, a.jsx)("feTurbulence", {
                            type: "fractalNoise",
                            baseFrequency: "0.65",
                            numOctaves: "3",
                            stitchTiles: "stitch"
                        }), (0, a.jsx)("feColorMatrix", {
                            type: "saturate",
                            values: "0"
                        })]
                    }), (0, a.jsx)("rect", {
                        width: "100%",
                        height: "100%",
                        filter: "url(#ctaNoiseFilter)"
                    })]
                })
            }
            let h = {
                    0: e => {
                        let {
                            content: t,
                            website: r,
                            page: i
                        } = e, l = t ? .bgColor || "bg-white/80", o = r.companyName[0], c = i.type === n.PageType.PPC ? n.ReferrerSource.AD : n.ReferrerSource.GENERAL;
                        return (0, a.jsxs)("div", {
                            className: `grab-cta-section relative overflow-hidden border-y ${l}`,
                            children: [(0, a.jsx)("span", {
                                className: "grab-cta-letter absolute left-1/2 top-2 z-0 -translate-x-1/2 text-[630px] font-black uppercase leading-[380px] text-primary opacity-[4%]",
                                children: o
                            }), (0, a.jsx)("div", {
                                className: "grab-cta-wrapper relative px-6 py-20 sm:px-6 sm:py-24 lg:px-8",
                                children: (0, a.jsxs)("div", {
                                    className: "mx-auto max-w-2xl text-center",
                                    children: [(0, a.jsx)("h2", {
                                        className: "grab-cta-header font-pairing-primary text-3xl font-bold tracking-tight text-primaryDarker sm:text-5xl lg:text-6xl",
                                        children: t.header
                                    }), (0, a.jsx)("p", {
                                        className: "grab-cta-subheader mx-auto mt-6 max-w-xl font-pairing-secondary text-lg leading-8 text-primary",
                                        children: t.subheader || t.description
                                    }), (0, a.jsx)("div", {
                                        className: "grab-cta-buttons mt-10 flex items-center justify-center gap-x-6",
                                        children: (0, a.jsx)(s.Z, {
                                            referrer: c,
                                            website: r,
                                            content: t,
                                            conversions: r.conversions,
                                            primaryClassName: "bg-primary text-primaryContrast",
                                            secondaryClassName: "hidden md:inline-block text-primary border-primary"
                                        })
                                    })]
                                })
                            })]
                        })
                    },
                    1: e => {
                        let {
                            content: t,
                            website: r,
                            page: l
                        } = e, o = t ? .bgColor || r ? .primaryColor, c = t ? .image ? .url || t ? .image || r ? .images ? .[0] || r ? .googPhotos ? .[0], x = l.type === n.PageType.PPC ? n.ReferrerSource.AD : n.ReferrerSource.GENERAL, [d, m] = (0, i.Z)({
                            threshold: .1
                        });
                        return (0, a.jsxs)("div", {
                            ref: d,
                            className: "grab-cta-section relative flex min-h-[80vh] flex-col justify-center bg-cover bg-fixed bg-center px-4 py-12 sm:px-0 sm:py-0",
                            style: {
                                backgroundImage: m ? `url(${c})` : "none"
                            },
                            children: [(0, a.jsx)("div", {
                                className: "grab-cta-gradient absolute left-0 top-0 h-full w-full bg-transparent",
                                style: {
                                    backgroundImage: `linear-gradient(180deg, ${o}B3 0%, ${o} 100%)`
                                }
                            }), (0, a.jsxs)("div", {
                                className: "grab-cta-wrapper relative mx-auto flex h-full max-w-4xl flex-col justify-center text-center",
                                children: [(0, a.jsx)("strong", {
                                    className: "grab-cta-header mb-2 font-pairing-primary text-4xl font-black text-primaryContrast sm:text-5xl md:text-6xl lg:text-7xl",
                                    style: {
                                        textShadow: "0 0 30px rgba(0,0,0,0.4)"
                                    },
                                    children: t.header
                                }), (0, a.jsx)("p", {
                                    className: "grab-cta-subheader my-6 font-pairing-secondary text-xl leading-relaxed text-primaryContrast sm:text-2xl",
                                    children: t.subheader || t.description
                                }), (0, a.jsx)("div", {
                                    className: "grab-cta-buttons mt-10 flex items-center justify-center gap-x-6",
                                    children: (0, a.jsx)(s.Z, {
                                        referrer: x,
                                        website: r,
                                        content: t,
                                        conversions: r.conversions,
                                        primaryClassName: "bg-secondary text-secondaryContrast !text-xl font-bold !px-12 !py-4",
                                        secondaryClassName: "bg-transparent text-primaryContrast border border-primaryContrast !text-xl font-bold !px-8 !py-4"
                                    })
                                })]
                            })]
                        })
                    },
                    2: e => {
                        let {
                            content: t,
                            website: r,
                            page: i
                        } = e, l = t ? .bgColor || "bg-white/80", o = t ? .image ? .url || t ? .image || r ? .images ? .[0] || r ? .googPhotos ? .[0], c = i.type === n.PageType.PPC ? n.ReferrerSource.AD : n.ReferrerSource.GENERAL;
                        return (0, a.jsxs)("div", {
                            className: `grab-cta-section relative overflow-hidden ${l} px-4 pb-36 pt-24 sm:px-6`,
                            children: [(0, a.jsx)("div", {
                                className: "absolute bottom-0 left-0 right-0 min-h-[400px] rounded-t-dynamic bg-primary md:min-h-[662px]"
                            }), (0, a.jsxs)("div", {
                                className: "grab-cta-wrapper relative mx-auto flex min-h-[440px] max-w-7xl items-center justify-center rounded-dynamic px-6 py-20 sm:px-6 sm:py-24 md:min-h-[600px] md:justify-start lg:pl-36",
                                style: {
                                    backgroundImage: `url(${o})`,
                                    backgroundSize: "cover",
                                    backgroundPosition: "center"
                                },
                                children: [(0, a.jsx)("div", {
                                    className: "absolute inset-0 rounded-dynamic bg-derivative-900/70"
                                }), (0, a.jsxs)("div", {
                                    className: "relative z-10 flex max-w-lg flex-col text-center text-white md:text-left",
                                    children: [(0, a.jsx)("h2", {
                                        className: "grab-cta-header font-pairing-primary text-3xl font-bold tracking-tight sm:text-5xl lg:text-7xl",
                                        children: t.header
                                    }), (0, a.jsx)("p", {
                                        className: "grab-cta-subheader mt-7 max-w-xl font-pairing-secondary text-lg text-derivative-200",
                                        children: t.subheader || t.description
                                    }), (0, a.jsx)("div", {
                                        className: "grab-cta-buttons mt-7 gap-x-6",
                                        children: (0, a.jsx)(s.Z, {
                                            referrer: c,
                                            website: r,
                                            content: t,
                                            conversions: r.conversions,
                                            primaryClassName: "bg-primary text-primaryContrast rounded-tl-dynamic",
                                            secondaryClassName: "bg-secondary text-secondaryContrast rounded-br-dynamic border-0 font-normal"
                                        })
                                    })]
                                })]
                            })]
                        })
                    },
                    3: e => {
                        let {
                            content: t,
                            website: r,
                            page: i
                        } = e, c = t ? .bgColor || "bg-primary", x = i.type === n.PageType.PPC ? n.ReferrerSource.AD : n.ReferrerSource.GENERAL;
                        return (0, a.jsxs)("div", {
                            className: `grab-cta-section relative mt-32 overflow-hidden ${c}`,
                            children: [(0, a.jsx)(l, {
                                className: "absolute left-0 right-0 top-0 z-10"
                            }), (0, a.jsx)(o, {
                                className: "absolute left-0 right-0 top-0"
                            }), (0, a.jsx)("div", {
                                className: "grab-cta-wrapper relative px-6 py-20 sm:px-6 md:py-32 lg:px-8",
                                children: (0, a.jsxs)("div", {
                                    className: "mx-auto max-w-2xl text-center",
                                    children: [(0, a.jsx)("h2", {
                                        className: "grab-cta-header font-pairing-primary text-3xl font-bold tracking-tight text-primaryContrast sm:text-5xl lg:text-7xl",
                                        children: t.header
                                    }), (0, a.jsx)("p", {
                                        className: "grab-cta-subheader mx-auto mt-8 max-w-md font-pairing-secondary text-base leading-8 text-primaryContrast/80 md:text-lg",
                                        children: t.subheader || t.description
                                    }), (0, a.jsx)("div", {
                                        className: "grab-cta-buttons mt-8 flex items-center justify-center gap-x-6",
                                        children: (0, a.jsx)(s.Z, {
                                            referrer: x,
                                            website: r,
                                            content: t,
                                            conversions: r.conversions,
                                            primaryClassName: "bg-secondary text-secondaryContrast !inline-flex items-center justify-center gap-2",
                                            secondaryClassName: "bg-derivative-200/20 text-derivative-200 py-2 px-4 md:px-8 md:py-4 text-lg font-medium border-0 text-md"
                                        })
                                    })]
                                })
                            })]
                        })
                    },
                    4: e => {
                        let {
                            content: t,
                            website: r,
                            page: i
                        } = e, l = t ? .bgColor || "bg-primary", o = i.type === n.PageType.PPC ? n.ReferrerSource.AD : n.ReferrerSource.GENERAL;
                        return (0, a.jsxs)("div", {
                            className: `grab-cta-section relative overflow-hidden ${l}`,
                            children: [(0, a.jsx)(c, {
                                className: "absolute -right-52 bottom-28 z-[1px] h-[429px] w-[429px] sm:-bottom-12 sm:-right-48"
                            }), (0, a.jsx)(c, {
                                className: "absolute -left-14 top-36 z-[2px] h-[429px] w-[429px] sm:-left-48 sm:-top-12"
                            }), (0, a.jsx)(x, {
                                className: "absolute -top-10 left-6 z-[3px] h-[200px] w-[200px] sm:-top-36 sm:left-32 sm:h-[400px] sm:w-[400px]"
                            }), (0, a.jsx)("div", {
                                className: "grab-cta-wrapper relative mx-auto flex w-full max-w-7xl px-6 py-14",
                                children: (0, a.jsxs)("div", {
                                    className: "flex w-full flex-col items-center justify-center gap-6",
                                    children: [(0, a.jsxs)("div", {
                                        className: "flex w-full max-w-4xl flex-col items-center justify-center gap-5 text-center",
                                        children: [(0, a.jsx)("h2", {
                                            className: "grab-cta-header text-center font-pairing-primary text-2xl font-extrabold tracking-tight text-primaryContrast md:text-4xl",
                                            children: t.header
                                        }), (0, a.jsx)("p", {
                                            className: " grab-cta-subheader font-pairing-secondary leading-8 text-primaryContrast md:text-lg",
                                            children: t.subheader || t.description
                                        })]
                                    }), (0, a.jsx)("div", {
                                        className: "grab-cta-buttons flex items-center justify-center gap-x-6",
                                        children: (0, a.jsx)(s.Z, {
                                            referrer: o,
                                            website: r,
                                            content: t,
                                            conversions: r.conversions,
                                            primaryClassName: "bg-secondary text-secondaryContrast !inline-flex items-center justify-center gap-2 rounded-dynamic",
                                            secondaryClassName: "bg-primaryContrast text-primary py-2 px-4 md:px-8 md:py-4 font-medium border-0  rounded-dynamic"
                                        })
                                    })]
                                })
                            })]
                        })
                    },
                    5: e => {
                        let {
                            content: t,
                            website: r,
                            page: i
                        } = e, {
                            first: l,
                            second: o
                        } = (0, p.Kn)(t.header || ""), c = i.type === n.PageType.PPC ? n.ReferrerSource.AD : n.ReferrerSource.GENERAL, x = (0, m.zx)(r ? .conversions, r ? .locations ? .[0] ? .phoneNumber);
                        return (0, a.jsxs)("section", {
                            className: "grab-cta-section relative overflow-hidden bg-derivative-900 py-20 sm:py-28",
                            children: [(0, a.jsx)("div", {
                                className: "pointer-events-none absolute inset-0 bg-[radial-gradient(600px_400px_at_50%_40%,_var(--tw-gradient-stops))] from-primary/[0.08] via-primary/[0.03] to-transparent"
                            }), (0, a.jsx)("div", {
                                className: "pointer-events-none absolute inset-0 bg-[radial-gradient(500px_300px_at_50%_70%,_var(--tw-gradient-stops))] from-secondary/[0.04] via-transparent to-transparent"
                            }), (0, a.jsx)(g, {
                                className: "pointer-events-none absolute inset-0 opacity-[0.35]"
                            }), (0, a.jsxs)("div", {
                                className: "grab-cta-wrapper relative z-10 mx-auto max-w-3xl px-6 text-center",
                                children: [(0, a.jsx)("p", {
                                    className: "grab-cta-label mb-4 font-pairing-secondary text-xs font-bold uppercase tracking-[0.2em] text-primary",
                                    children: r.companyName
                                }), (0, a.jsxs)("h2", {
                                    className: "grab-cta-header font-pairing-primary text-3xl font-extrabold uppercase leading-tight tracking-tight md:text-5xl lg:text-6xl",
                                    children: [(0, a.jsxs)("span", {
                                        className: "text-white",
                                        children: [l, " "]
                                    }), o && (0, a.jsx)("span", {
                                        className: "text-primary",
                                        children: o
                                    })]
                                }), (t ? .subheader || t ? .description) && (0, a.jsx)("p", {
                                    className: "grab-cta-subheader mx-auto mt-5 max-w-xl font-pairing-secondary text-base leading-relaxed text-white/50 md:text-lg",
                                    children: t.subheader || t.description
                                }), x && (0, a.jsx)("div", {
                                    className: "grab-cta-phone mt-10 flex flex-wrap items-center justify-center gap-6",
                                    children: (0, a.jsxs)("a", {
                                        href: `tel:${(0,p.tH)(x)}`,
                                        className: "group flex items-center gap-3 transition-colors",
                                        children: [(0, a.jsx)("span", {
                                            className: "flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors group-hover:bg-primary/20",
                                            children: (0, a.jsx)(d.Z, {
                                                className: "h-4 w-4 text-white"
                                            })
                                        }), (0, a.jsx)("span", {
                                            className: "font-pairing-primary text-xl font-bold tracking-tight text-white transition-colors group-hover:text-primary sm:text-2xl",
                                            children: x
                                        })]
                                    })
                                }), (0, a.jsx)("div", {
                                    className: "grab-cta-buttons mt-10 flex items-center justify-center gap-x-6",
                                    children: (0, a.jsx)(s.Z, {
                                        referrer: c,
                                        website: r,
                                        content: t,
                                        conversions: r.conversions,
                                        primaryClassName: "grab-cta-button-primary block rounded-dynamic bg-secondary !px-8 !py-3.5 text-sm font-bold uppercase tracking-wide text-secondaryContrast shadow-lg shadow-secondary/25 transition-all hover:shadow-xl hover:shadow-secondary/30 focus:outline-none focus:ring-2 focus:ring-secondary/50",
                                        secondaryClassName: "grab-cta-button-secondary block rounded-dynamic border border-white/30 !px-8 !py-3.5 text-sm font-bold uppercase tracking-wide text-white transition-all hover:border-white/60 hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-white/20"
                                    })
                                })]
                            }), (0, a.jsx)("div", {
                                className: "absolute bottom-0 left-0 right-0 z-10 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
                            }), (0, a.jsx)("div", {
                                className: "absolute bottom-0 left-0 right-0 z-10 h-[3px] bg-gradient-to-r from-transparent via-primary/20 to-transparent blur-sm"
                            })]
                        })
                    }
                },
                u = Object.keys(h).length;

            function f(e) {
                let { ...t
                } = e, r = h[t.selectedShuffleSection ? .variant ? ? t ? .content ? .variantNumber ? ? 0];
                return (0, a.jsx)(r, { ...t
                })
            }
            f.variantsCount = u
        },
        23342: function(e, t, r) {
            r.d(t, {
                Z: function() {
                    return s
                }
            });
            var a = r(21990);

            function s(e) {
                let [t, r] = (0, a.useState)(!1), s = (0, a.useRef)(null);
                return (0, a.useEffect)(() => {
                    let t = new IntersectionObserver(e => {
                            let [t] = e;
                            r(t.isIntersecting)
                        }, e),
                        a = s.current;
                    return a && t.observe(a), () => {
                        a && t.unobserve(a)
                    }
                }, [s, e]), [s, t]
            }
        }
    }
]);