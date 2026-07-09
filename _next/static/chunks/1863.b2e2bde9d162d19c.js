"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [1863], {
        71923: function(e, a, t) {
            var r = t(67842);
            t(21990);
            var l = t(59686),
                s = t.n(l);
            a.Z = e => {
                let {
                    content: a,
                    ...t
                } = e;
                return (0, r.jsx)("div", { ...t,
                    dangerouslySetInnerHTML: {
                        __html: s()(a)
                    }
                })
            }
        },
        31863: function(e, a, t) {
            t.r(a), t.d(a, {
                default: function() {
                    return g
                }
            });
            var r = t(67842),
                l = t(92344),
                s = t(29548),
                i = t(71923),
                n = t(13535),
                o = t(15762),
                d = t(26538),
                c = t(48081);
            let m = {
                    0: function(e) {
                        let {
                            content: a
                        } = e, t = "left" === a.alignText;
                        return (0, r.jsx)("div", {
                            className: "grab-about-section bg-white",
                            children: (0, r.jsx)(l.Z, {
                                className: "grab-about-container py-12 md:px-3 md:py-20 xl:px-0",
                                children: (0, r.jsxs)("div", {
                                    className: "grab-about-wrapper mx-auto flex max-w-7xl flex-col text-primaryContrast md:flex-row",
                                    children: [(0, r.jsxs)("div", {
                                        className: (0, n.cn)("grab-about-content bg-primary py-12 md:w-3/5 md:rounded-dynamic md:py-20", t ? "order-1 px-8 md:pl-12 md:pr-20" : "order-2 -ml-4 px-8 md:pl-20 md:pr-12"),
                                        children: [(0, r.jsx)("h2", {
                                            className: "grab-about-header mb-6 font-pairing-primary text-3xl font-medium md:text-4xl",
                                            children: a.header
                                        }), (0, r.jsx)(i.Z, {
                                            content: a.history,
                                            className: "grab-about-text prose font-pairing-secondary text-primaryContrast"
                                        })]
                                    }), (0, r.jsxs)("div", {
                                        className: (0, n.cn)("grab-about-image-wrapper relative h-auto grow md:w-2/5 md:basis-0", t ? "order-2" : "z-10 order-1"),
                                        children: [(0, r.jsx)("div", {
                                            className: (0, n.cn)("grab-about-image-background absolute inset-0 rounded-dynamic", t ? "md:rounded-r-dynamic" : "md:rounded-l-dynamic")
                                        }), a.image && (0, r.jsx)(s.default, {
                                            src: a.image,
                                            alt: a.header,
                                            width: 500,
                                            height: 500,
                                            className: (0, n.cn)("grab-about-image top-0 z-10 h-full w-full object-cover shadow-xl md:absolute md:top-4 md:h-[calc(100%_-_32px)] md:rounded-dynamic", t ? "md:-left-6" : "md:-right-6")
                                        })]
                                    })]
                                })
                            })
                        })
                    },
                    1: function(e) {
                        let {
                            content: a
                        } = e, t = "left" === a.alignText;
                        return (0, r.jsx)("div", {
                            className: "grab-about-section bg-white",
                            children: (0, r.jsx)(l.Z, {
                                className: "grab-about-container py-12 lg:px-3 lg:py-20 xl:px-0",
                                children: (0, r.jsxs)("div", {
                                    className: "grab-about-wrapper mx-auto flex max-w-7xl flex-col text-derivative-900 lg:flex-row",
                                    children: [(0, r.jsxs)("div", {
                                        className: (0, n.cn)("grab-about-content py-12 lg:w-3/5 lg:py-20", t ? "order-1 lg:pr-20" : "order-2 lg:pl-20"),
                                        children: [(0, r.jsx)("h2", {
                                            className: "grab-about-header mb-6 font-pairing-primary text-3xl font-bold",
                                            children: a.header
                                        }), (0, r.jsx)(i.Z, {
                                            content: a.history,
                                            className: "grab-about-text prose font-pairing-secondary leading-[1.8] text-derivative-700"
                                        })]
                                    }), (0, r.jsx)("div", {
                                        className: (0, n.cn)("grab-about-image-wrapper grow sm:h-72 lg:h-auto lg:w-2/5 lg:basis-0", t ? "order-2" : "z-10 order-1"),
                                        children: (0, r.jsx)(s.default, {
                                            src: a.image,
                                            alt: a.header,
                                            width: 500,
                                            height: 500,
                                            className: (0, n.cn)("grab-about-image h-full w-full rounded-dynamic border-8 border-derivative-100 object-cover shadow-2xl")
                                        })
                                    })]
                                })
                            })
                        })
                    },
                    2: function(e) {
                        let {
                            content: a,
                            website: t
                        } = e, d = "left" === a.alignText, c = t.pages.some(e => "about-us" === e.slug);
                        return (0, r.jsx)("div", {
                            className: "grab-about-section bg-white",
                            children: (0, r.jsx)(l.Z, {
                                className: "pb-12 pl-0 pr-0 md:px-3 md:py-20 xl:px-0",
                                children: (0, r.jsx)("div", {
                                    className: "grab-about-container mx-auto flex max-w-7xl text-primaryContrast",
                                    children: (0, r.jsxs)("div", {
                                        className: "grab-about-content-wrapper relative flex w-full justify-center overflow-hidden md:rounded-dynamic md:px-7 md:py-8 ",
                                        children: [a.image && (0, r.jsx)(s.default, {
                                            src: a.image,
                                            alt: "Background",
                                            layout: "fill",
                                            objectFit: "cover",
                                            className: "grab-about-background-image absolute inset-0 z-0 hidden md:block"
                                        }), (0, r.jsxs)("div", {
                                            className: (0, n.cn)("grab-about-flex-container flex w-full flex-col items-center gap-12", d ? "md:items-start" : "md:items-end"),
                                            children: [a.image && (0, r.jsx)("div", {
                                                className: "grab-about-mobile-image relative aspect-video w-full md:hidden",
                                                children: (0, r.jsx)(s.default, {
                                                    src: a.image,
                                                    alt: "Background",
                                                    layout: "fill",
                                                    objectFit: "cover",
                                                    className: "z-0"
                                                })
                                            }), (0, r.jsxs)("div", {
                                                className: "grab-about-text-content relative z-10 flex w-fit flex-col items-center justify-center gap-14 bg-white pl-8 pr-8 text-derivative-900 md:items-start md:gap-28 md:rounded-dynamic md:pb-14 md:pt-14 lg:pl-14 lg:pr-24 lg:pt-12",
                                                children: [(0, r.jsxs)("div", {
                                                    className: "grab-about-text-wrapper flex max-w-prose flex-col gap-7 break-words text-center md:text-left",
                                                    children: [(0, r.jsx)("h2", {
                                                        className: "grab-about-header font-pairing-primary text-3xl font-semibold md:text-6xl md:font-normal",
                                                        children: a.header
                                                    }), (0, r.jsx)(i.Z, {
                                                        content: a.history,
                                                        className: "grab-about-description prose font-pairing-secondary md:text-[#5F5D5B]"
                                                    })]
                                                }), c && (0, r.jsx)(o.default, {
                                                    href: "/about-us",
                                                    className: "grab-about-cta w-fit rounded-dynamic bg-primary px-8 py-4 text-primaryContrast",
                                                    children: "Learn More"
                                                })]
                                            })]
                                        })]
                                    })
                                })
                            })
                        })
                    },
                    3: function(e) {
                        let {
                            content: a
                        } = e;
                        return (0, r.jsxs)("div", {
                            className: "grab-about-section relative bg-primary",
                            children: [(0, r.jsx)("img", {
                                src: "/About4Accent.svg",
                                alt: "about background",
                                className: "grab-about-accent-one absolute right-0 top-0 z-0 hidden opacity-30 lg:block"
                            }), (0, r.jsx)("img", {
                                src: "/About4AccentTwo.svg",
                                alt: "about background",
                                className: "grab-about-accent-two absolute bottom-0 left-0 z-0 hidden opacity-80 lg:block"
                            }), (0, r.jsx)(l.Z, {
                                className: "grab-about-container px-0 py-12 lg:py-20 xl:px-0",
                                children: (0, r.jsxs)("div", {
                                    className: "grab-about-wrapper mx-auto flex max-w-7xl flex-col items-center gap-16 px-6 text-center text-primaryContrast md:items-start lg:px-8 lg:text-left",
                                    children: [(0, r.jsxs)("div", {
                                        className: "z-10 flex w-full flex-col items-center justify-between gap-8 md:gap-12 lg:flex-row",
                                        children: [(0, r.jsx)("h2", {
                                            className: "grab-about-header w-full font-pairing-primary text-3xl font-black md:text-[84px] md:leading-none md:tracking-tighter lg:max-w-[470px]",
                                            children: a.header
                                        }), (0, r.jsx)(i.Z, {
                                            content: a.history,
                                            className: "grab-about-description prose font-pairing-secondary text-primaryContrast"
                                        })]
                                    }), (0, r.jsx)("div", {
                                        className: "grab-about-image-wrapper z-10 h-[300px] w-full md:h-[550px]",
                                        children: (0, r.jsx)(s.default, {
                                            src: a.image,
                                            alt: a.header,
                                            width: 500,
                                            height: 500,
                                            className: "grab-about-image h-full w-full rounded-dynamic object-cover shadow-2xl"
                                        })
                                    })]
                                })
                            })]
                        })
                    },
                    4: function(e) {
                        let {
                            content: a,
                            website: t
                        } = e, n = t.pages.some(e => "about-us" === e.slug);
                        return (0, r.jsx)("div", {
                            className: "grab-about-section bg-white",
                            children: (0, r.jsx)(l.Z, {
                                className: "grab-about-container w-full max-w-none pl-0 pr-0 pt-12 lg:py-20 xl:px-0",
                                children: (0, r.jsxs)("div", {
                                    className: "grab-about-wrapper md:gap-15 mx-auto flex flex-col items-center gap-10 text-primaryContrast lg:gap-20",
                                    children: [(0, r.jsx)("div", {
                                        className: "grab-about-header-wrapper z-10 flex w-full max-w-7xl flex-col items-center text-center md:items-start  md:text-start 2xl:pl-0",
                                        children: (0, r.jsx)("h2", {
                                            className: "grab-about-header max-w-[60%] break-words font-pairing-primary text-3xl font-bold leading-none tracking-tighter text-derivative-900 md:text-6xl xl:text-7xl",
                                            children: a.header
                                        })
                                    }), (0, r.jsxs)("div", {
                                        className: "grab-about-image-wrapper relative flex w-full flex-col md:h-[724px] md:flex-row",
                                        children: [(0, r.jsx)("div", {
                                            className: "grab-about-image z-10 h-[300px] md:h-full md:flex-grow",
                                            children: (0, r.jsx)(s.default, {
                                                src: a.image,
                                                alt: a.header,
                                                width: 500,
                                                height: 500,
                                                className: "grab-about-image h-full w-full object-cover"
                                            })
                                        }), (0, r.jsx)("div", {
                                            className: "grab-about-overlay absolute mx-auto h-full w-full max-w-7xl bg-red-500 lg:left-0 lg:right-0",
                                            children: (0, r.jsxs)("div", {
                                                className: "absolute right-4 top-1/2 z-10 hidden min-h-[410px] min-w-[410px] -translate-y-1/2 transform flex-col justify-between gap-3 rounded-dynamic bg-white px-11 py-10 shadow-md md:flex",
                                                children: [(0, r.jsx)(i.Z, {
                                                    content: a.history,
                                                    className: "grab-about-description prose font-pairing-secondary text-lg leading-normal text-derivative-900"
                                                }), n && (0, r.jsxs)(o.default, {
                                                    href: "/about-us",
                                                    className: "flex w-fit items-center gap-1 font-bold text-derivative-900",
                                                    children: ["Learn More", (0, r.jsx)(d.Z, {
                                                        size: 40
                                                    })]
                                                })]
                                            })
                                        }), (0, r.jsxs)("div", {
                                            className: "grab-about-accent-wrapper relative bg-primary md:h-full md:w-72",
                                            children: [(0, r.jsx)("img", {
                                                src: "/About5Accent.svg",
                                                alt: "about background",
                                                className: "grab-about-accent absolute right-0 top-0 z-0 hidden h-full w-full object-cover opacity-20 md:block"
                                            }), (0, r.jsxs)("div", {
                                                className: "grab-about-accent-text flex flex-col items-center justify-center gap-3 p-6 text-center text-primaryContrast md:hidden",
                                                children: [(0, r.jsx)(i.Z, {
                                                    content: a.history,
                                                    className: "grab-about-accent-description prose font-pairing-secondary text-lg leading-normal text-primaryContrast"
                                                }), n && (0, r.jsxs)(o.default, {
                                                    href: "/about-us",
                                                    className: "grab-about-accent-cta flex w-fit items-center gap-1 font-bold",
                                                    children: ["Learn More", (0, r.jsx)(d.Z, {
                                                        size: 40
                                                    })]
                                                })]
                                            })]
                                        })]
                                    })]
                                })
                            })
                        })
                    },
                    5: function(e) {
                        let {
                            content: a,
                            website: t
                        } = e, n = t.pages.some(e => "about-us" === e.slug), c = "left" === a.alignText;
                        return (0, r.jsxs)("div", {
                            className: "grab-about-section relative overflow-hidden bg-white",
                            children: [(0, r.jsx)("div", {
                                className: "absolute right-0 top-0 h-96 w-96 -translate-y-48 translate-x-48 rounded-dynamic bg-primary/5"
                            }), (0, r.jsx)("div", {
                                className: "absolute bottom-0 left-0 h-64 w-64 -translate-x-32 translate-y-32 rounded-dynamic bg-primary/10"
                            }), (0, r.jsx)(l.Z, {
                                className: "grab-about-container relative z-10 w-full max-w-none pl-0 pr-0 pt-12 lg:py-20 xl:px-0",
                                children: (0, r.jsxs)("div", {
                                    className: "grab-about-wrapper mx-auto flex flex-col items-center gap-16 text-primaryContrast lg:gap-24",
                                    children: [(0, r.jsxs)("div", {
                                        className: "grab-about-header-wrapper z-10 flex w-full max-w-7xl flex-col items-center px-4 text-center",
                                        children: [(0, r.jsx)("h2", {
                                            className: "grab-about-header mb-6 max-w-4xl break-words font-pairing-primary text-4xl font-bold leading-tight tracking-tight text-derivative-900 md:text-6xl xl:text-7xl",
                                            children: a.header
                                        }), (0, r.jsx)("div", {
                                            className: "h-1 w-20 rounded-dynamic bg-primary"
                                        })]
                                    }), (0, r.jsx)("div", {
                                        className: "grab-about-image-wrapper mx-auto w-full max-w-7xl px-4",
                                        children: (0, r.jsxs)("div", {
                                            className: "grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12",
                                            children: [(0, r.jsx)("div", {
                                                className: `order-1 lg:col-span-1 ${c?"lg:order-2":"lg:order-1"}`,
                                                children: (0, r.jsxs)("div", {
                                                    className: "grab-about-image group relative",
                                                    children: [(0, r.jsx)("div", {
                                                        className: "absolute inset-0 rotate-3 transform rounded-dynamic bg-primary/20 transition-transform duration-500 group-hover:rotate-6"
                                                    }), (0, r.jsx)("div", {
                                                        className: "relative rounded-dynamic bg-white p-3 shadow-xl",
                                                        children: (0, r.jsx)(s.default, {
                                                            src: a.image,
                                                            alt: a.header,
                                                            width: 500,
                                                            height: 500,
                                                            className: "grab-about-image h-80 w-full rounded-dynamic object-cover md:h-96"
                                                        })
                                                    })]
                                                })
                                            }), (0, r.jsx)("div", {
                                                className: `order-2 lg:col-span-1 ${c?"lg:order-1":"lg:order-2"} flex flex-col justify-center`,
                                                children: (0, r.jsxs)("div", {
                                                    className: `relative rounded-dynamic bg-derivative-50 p-8 text-center ${c?"lg:text-left":"lg:text-right"}`,
                                                    children: [(0, r.jsx)("div", {
                                                        className: "absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-dynamic bg-primary/10",
                                                        children: (0, r.jsx)("div", {
                                                            className: "h-6 w-6 rounded-dynamic bg-primary/20"
                                                        })
                                                    }), (0, r.jsx)(i.Z, {
                                                        content: a.history,
                                                        className: "grab-about-description prose mb-6 font-pairing-secondary text-base leading-relaxed text-derivative-700"
                                                    }), n && (0, r.jsx)("div", {
                                                        className: `flex justify-center ${c?"lg:justify-start":"lg:justify-end"}`,
                                                        children: (0, r.jsxs)(o.default, {
                                                            href: "/about-us",
                                                            className: "group inline-flex items-center gap-2 rounded-dynamic bg-primary px-6 py-3 font-medium text-white shadow-lg transition-all duration-200 hover:bg-primary/90 hover:shadow-xl",
                                                            children: ["Learn More", (0, r.jsx)(d.Z, {
                                                                size: 18,
                                                                className: "transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1"
                                                            })]
                                                        })
                                                    })]
                                                })
                                            })]
                                        })
                                    })]
                                })
                            })]
                        })
                    },
                    6: function(e) {
                        let {
                            content: a,
                            website: t
                        } = e, o = "left" === a.alignText, {
                            first: d,
                            second: m
                        } = (0, n.Kn)(a.header || ""), x = function(e) {
                            let a = [];
                            if (e.googRating && Number(e.googRating) >= 4 && a.push({
                                    label: `${e.googRating} Stars on Google`,
                                    icon: "star"
                                }), e.reviews ? .length > 0 && a.push({
                                    label: `${e.reviews.length}+ 5-Star Reviews`,
                                    icon: "dot"
                                }), e.industry && a.push({
                                    label: `${e.industry} Experts`,
                                    icon: "dot"
                                }), e.serviceAreas ? .length > 0) {
                                let t = e.serviceAreas.length;
                                a.push({
                                    label: `Serving ${t}+ Areas`,
                                    icon: "dot"
                                })
                            }
                            return a
                        }(t);
                        return (0, r.jsx)("section", {
                            className: "grab-about-section bg-derivative-900 py-20 sm:py-28",
                            children: (0, r.jsx)(l.Z, {
                                className: "grab-about-container sm:px-4 xl:px-0",
                                children: (0, r.jsxs)("div", {
                                    className: (0, n.cn)("grab-about-wrapper mx-auto flex max-w-7xl flex-col items-center gap-12 lg:gap-20", o ? "lg:flex-row" : "lg:flex-row-reverse"),
                                    children: [(0, r.jsx)("div", {
                                        className: (0, n.cn)("grab-about-image-column relative flex w-full shrink-0 items-center justify-center lg:w-[45%]"),
                                        children: a.image && (0, r.jsxs)("div", {
                                            className: "relative",
                                            children: [(0, r.jsx)("div", {
                                                className: "absolute -inset-3 rounded-full border-2 border-primary/40"
                                            }), (0, r.jsx)("div", {
                                                className: "absolute -inset-1.5 rounded-full border border-primary/20"
                                            }), (0, r.jsx)("div", {
                                                className: "grab-about-image-wrapper relative h-72 w-72 overflow-hidden rounded-full shadow-2xl shadow-primary/10 sm:h-96 sm:w-96",
                                                children: (0, r.jsx)(s.default, {
                                                    src: a.image,
                                                    alt: a.header,
                                                    fill: !0,
                                                    sizes: "(max-width: 640px) 288px, 384px",
                                                    className: "grab-about-image h-full w-full object-cover"
                                                })
                                            }), t.companySlogan && (0, r.jsx)("div", {
                                                className: "absolute -bottom-2 -left-4 z-10 max-w-[200px] rounded-dynamic bg-primary px-4 py-2.5 shadow-lg sm:-bottom-1 sm:-left-6",
                                                children: (0, r.jsx)("p", {
                                                    className: "font-pairing-secondary text-xs font-bold uppercase tracking-wider text-primaryContrast",
                                                    children: t.companySlogan
                                                })
                                            })]
                                        })
                                    }), (0, r.jsxs)("div", {
                                        className: "grab-about-content flex w-full flex-col gap-6 lg:w-[55%]",
                                        children: [t.companyName && (0, r.jsxs)("p", {
                                            className: "grab-about-overline flex items-center gap-3 font-pairing-secondary text-xs font-bold uppercase tracking-[0.2em] text-primary",
                                            children: [(0, r.jsx)("span", {
                                                className: "inline-block h-px w-6 bg-primary"
                                            }), "About ", t.companyName]
                                        }), (0, r.jsxs)("h2", {
                                            className: "grab-about-header font-pairing-primary text-3xl font-extrabold uppercase leading-tight tracking-tight md:text-4xl lg:text-5xl",
                                            children: [(0, r.jsxs)("span", {
                                                className: "text-white",
                                                children: [d, " "]
                                            }), m && (0, r.jsx)("span", {
                                                className: "text-primary",
                                                children: m
                                            })]
                                        }), (0, r.jsx)(i.Z, {
                                            content: a.history,
                                            className: "grab-about-text prose prose-invert max-w-none font-pairing-secondary text-white/60 prose-p:leading-relaxed prose-p:text-white/60 prose-strong:text-white/80 prose-a:text-primary"
                                        }), x.length > 0 && (0, r.jsx)("div", {
                                            className: "grab-about-badges mt-2 grid grid-cols-2 gap-x-8 gap-y-3",
                                            children: x.map(e => (0, r.jsxs)("div", {
                                                className: "flex items-center gap-2.5",
                                                children: ["star" === e.icon ? (0, r.jsx)(c.Z, {
                                                    className: "h-3.5 w-3.5 shrink-0 fill-primary text-primary"
                                                }) : (0, r.jsx)("div", {
                                                    className: "h-2 w-2 shrink-0 rounded-full bg-primary"
                                                }), (0, r.jsx)("span", {
                                                    className: "font-pairing-secondary text-sm font-semibold text-white/80",
                                                    children: e.label
                                                })]
                                            }, e.label))
                                        })]
                                    })]
                                })
                            })
                        })
                    }
                },
                x = Object.keys(m).length;

            function g(e) {
                let { ...a
                } = e, t = m[a.selectedShuffleSection ? .variant ? ? a ? .content ? .variantNumber ? ? 0];
                return (0, r.jsx)(t, { ...a
                })
            }
            g.variantsCount = x
        }
    }
]);