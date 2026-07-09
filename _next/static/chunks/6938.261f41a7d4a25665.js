"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [6938], {
        96938: function(e, t, a) {
            a.r(t), a.d(t, {
                default: function() {
                    return p
                }
            });
            var l = a(67842),
                r = a(29548),
                s = a(71693),
                i = a(92344),
                n = a(13535),
                c = a(21990),
                o = a(48081),
                x = a(1030),
                d = a(40440);
            let g = Array.from({
                length: 5
            }, (e, t) => t);

            function h(e) {
                let {
                    website: t,
                    className: a
                } = e, s = (0, n.$5)(t);
                return s ? (0, l.jsxs)("div", {
                    className: (0, n.cn)("flex items-center gap-2", a),
                    children: [(0, l.jsx)("div", {
                        className: "flex items-center gap-0.5 text-yellow-400",
                        children: g.map(e => (0, l.jsx)(o.Z, {
                            className: "h-4 w-4 fill-current"
                        }, e))
                    }), (0, l.jsx)(r.default, {
                        src: "/google-g-logo.svg",
                        width: 16,
                        height: 16,
                        alt: "Google logo"
                    }), (0, l.jsxs)("a", {
                        target: "_blank",
                        rel: "noreferrer",
                        href: s,
                        className: "text-sm font-medium text-white",
                        children: [t.googRating, " stars on Google"]
                    })]
                }) : null
            }

            function m(e) {
                let {
                    strokeColor: t = "currentColor"
                } = e;
                return (0, l.jsx)("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    width: "18",
                    height: "18",
                    viewBox: "0 0 18 18",
                    fill: "none",
                    "aria-hidden": "true",
                    children: (0, l.jsx)("path", {
                        d: "M7.58802 6.04815C7.83763 6.04815 8.07702 5.94449 8.25352 5.75996C8.43001 5.57544 8.52917 5.32517 8.52917 5.06421V2.17238C8.48758 1.94955 8.52098 1.71853 8.62371 1.51851C8.72643 1.31848 8.89216 1.16174 9.09279 1.07487C9.29343 0.988005 9.51663 0.976347 9.72454 1.04188C9.93246 1.10741 10.1123 1.24609 10.2336 1.43442L16.6673 8.16069C16.7728 8.27097 16.8564 8.4019 16.9135 8.54599C16.9706 8.69009 17 8.84453 17 9.00049C17 9.15646 16.9706 9.3109 16.9135 9.45499C16.8564 9.59909 16.7728 9.73001 16.6673 9.84029L10.2336 16.5656C10.1123 16.7539 9.93246 16.8926 9.72454 16.9581C9.51663 17.0237 9.29343 17.012 9.09279 16.9251C8.89216 16.8383 8.72643 16.6815 8.62371 16.4815C8.52098 16.2815 8.48758 16.0505 8.52917 15.8276V12.9358C8.52917 12.6748 8.43001 12.4246 8.25352 12.24C8.07702 12.0555 7.83763 11.9518 7.58802 11.9518H1.94115C1.69154 11.9518 1.45215 11.8482 1.27566 11.6637C1.09916 11.4791 1 11.2289 1 10.9679V7.0321C1 6.77114 1.09916 6.52087 1.27566 6.33635C1.45215 6.15182 1.69154 6.04815 1.94115 6.04815H7.58802Z",
                        stroke: t,
                        strokeWidth: "2",
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    })
                })
            }
            let f = {
                    0: function(e) {
                        let {
                            content: t,
                            website: a,
                            conversions: c
                        } = e, o = c ? .find(e => "FORM" === e.type), x = o ? .formFields || [], d = t ? .bgImage;
                        return (0, l.jsxs)("div", {
                            className: "grab-contact-section relative py-24 pl-2 md:px-4",
                            children: [d && (0, l.jsx)(r.default, {
                                className: "grab-contact-bg-image absolute inset-0 h-full w-full object-cover",
                                src: (0, n.xH)(d),
                                width: 1200,
                                height: 800,
                                alt: "Contact form background"
                            }), (0, l.jsx)("div", {
                                className: "grab-contact-bg-overlay absolute inset-0 bg-derivative-900/70"
                            }), (0, l.jsx)(i.Z, {
                                children: (0, l.jsxs)("div", {
                                    className: "grab-contact-content relative flex flex-col items-center gap-10",
                                    children: [(0, l.jsxs)("div", {
                                        className: "grab-contact-header-wrapper mb-12 flex flex-col justify-center text-center text-white",
                                        children: [(0, l.jsx)("h1", {
                                            className: "grab-contact-header mb-4 font-pairing-primary text-4xl font-bold lg:text-6xl",
                                            children: t.header
                                        }), t ? .subheader && (0, l.jsx)("p", {
                                            className: "grab-contact-subheader font-pairing-secondary text-xl md:text-2xl",
                                            children: t.subheader
                                        })]
                                    }), !!x ? .length && (0, l.jsx)("div", {
                                        className: "grab-contact-form-wrapper relative z-[1] w-full sm:w-2/3 md:w-1/2",
                                        children: (0, l.jsxs)("div", {
                                            className: "grab-contact-form-card relative mr-5 rounded-dynamic bg-white p-6",
                                            children: [(0, l.jsx)("h3", {
                                                className: "grab-contact-form-title mb-8 mt-4 font-pairing-primary text-2xl font-semibold",
                                                children: "Get in touch!"
                                            }), (0, l.jsx)(s.Z, {
                                                fields: x,
                                                website: a,
                                                redirectToThankYouPage: o ? .redirectToThankYouPage
                                            })]
                                        })
                                    })]
                                })
                            })]
                        })
                    },
                    1: function(e) {
                        let {
                            content: t,
                            website: a,
                            conversions: i
                        } = e, c = i ? .find(e => "FORM" === e.type), o = c ? .formFields || [], x = t ? .bgImage;
                        return (0, l.jsx)("div", {
                            className: "grab-contact-section-variant1 relative",
                            children: (0, l.jsxs)("div", {
                                className: "grab-contact-variant1-wrapper flex flex-col lg:flex-row lg:items-stretch",
                                children: [x && (0, l.jsx)("div", {
                                    className: "grab-contact-variant1-photo relative h-[240px] max-h-[240px] w-full lg:h-auto lg:max-h-none lg:min-h-full lg:w-[50%] lg:flex-shrink-0 lg:self-stretch",
                                    children: (0, l.jsx)(r.default, {
                                        className: "h-full w-full object-cover",
                                        src: (0, n.xH)(x),
                                        fill: !0,
                                        alt: x ? .alt || "Contact form image",
                                        sizes: "(max-width: 1024px) 100vw, 50vw"
                                    })
                                }), (0, l.jsxs)("div", {
                                    className: "grab-contact-variant1-content flex w-full flex-col justify-center bg-white px-6 py-12 lg:w-[60%] lg:flex-1 lg:px-12 lg:py-16",
                                    children: [(0, l.jsxs)("div", {
                                        className: "flex flex-col lg:hidden",
                                        children: [t ? .overline && (0, l.jsx)("p", {
                                            className: "grab-contact-variant1-overline mb-2 text-sm font-medium uppercase tracking-wide text-gray-600",
                                            children: t.overline
                                        }), t ? .header && (0, l.jsx)("h1", {
                                            className: "grab-contact-variant1-header mb-4 font-pairing-primary text-3xl font-bold text-primaryDarker",
                                            children: t.header
                                        }), t ? .subheader && (0, l.jsx)("p", {
                                            className: "grab-contact-variant1-description mb-8 font-pairing-secondary text-base text-gray-700",
                                            children: t.subheader
                                        })]
                                    }), (0, l.jsxs)("div", {
                                        className: "hidden lg:mb-8 lg:flex lg:items-center lg:gap-8 lg:px-4",
                                        children: [(0, l.jsxs)("div", {
                                            className: "flex flex-col lg:w-1/2",
                                            children: [t ? .overline && (0, l.jsx)("p", {
                                                className: "grab-contact-variant1-overline mb-2 text-sm font-semibold uppercase tracking-wide text-gray-600",
                                                children: t.overline
                                            }), t ? .header && (0, l.jsx)("h1", {
                                                className: "grab-contact-variant1-header font-pairing-primary text-3xl font-bold text-primaryDarker lg:text-4xl",
                                                children: t.header
                                            })]
                                        }), t ? .subheader && (0, l.jsx)("div", {
                                            className: "flex items-center lg:w-1/2",
                                            children: (0, l.jsx)("p", {
                                                className: "grab-contact-variant1-description font-pairing-secondary text-base text-gray-700 lg:text-lg",
                                                children: t.subheader
                                            })
                                        })]
                                    }), !!o ? .length && (0, l.jsx)("div", {
                                        className: "grab-contact-variant1-form lg:px-4",
                                        children: (0, l.jsx)(s.Z, {
                                            fields: o,
                                            website: a,
                                            redirectToThankYouPage: c ? .redirectToThankYouPage
                                        })
                                    })]
                                })]
                            })
                        })
                    },
                    2: function(e) {
                        let {
                            content: t,
                            website: a,
                            conversions: i
                        } = e, [o, g] = (0, c.useState)(!1), f = i ? .find(e => "FORM" === e.type), b = f ? .formFields || [], p = t ? .bgImage;
                        return (0, l.jsx)("section", {
                            className: "grab-contact-section-variant2 relative overflow-hidden",
                            children: (0, l.jsxs)("div", {
                                className: "flex flex-col items-stretch lg:mx-auto lg:flex-row",
                                children: [(0, l.jsxs)("div", {
                                    className: "relative flex min-h-[478px] basis-full flex-col px-4 py-8 lg:min-h-0 lg:basis-3/5 lg:px-0 lg:py-16 lg:pl-8 lg:pr-12 xl:py-20 xl:pl-12 xl:pr-16",
                                    children: [p && (0, l.jsx)(r.default, {
                                        className: "absolute inset-0 h-full w-full object-cover",
                                        src: (0, n.xH)(p),
                                        fill: !0,
                                        alt: p ? .alt || "Contact background",
                                        sizes: "(max-width: 1024px) 100vw, 60vw",
                                        priority: !0
                                    }), (0, l.jsx)("div", {
                                        className: "absolute inset-0 bg-slate-600/70"
                                    }), (0, l.jsxs)("div", {
                                        className: "relative z-10 flex flex-1 flex-col justify-between lg:justify-center",
                                        children: [(0, l.jsxs)("div", {
                                            className: "flex flex-col items-center text-center lg:items-start lg:text-left",
                                            children: [(0, d.S)(a) && (0, l.jsx)(h, {
                                                website: a,
                                                className: "justify-center lg:mb-6 lg:justify-start"
                                            }), (0, l.jsxs)("div", {
                                                className: "flex flex-col items-center gap-6 text-center lg:max-w-4xl lg:items-start lg:gap-4 lg:text-left",
                                                children: [t ? .header && (0, l.jsx)("h1", {
                                                    className: "grab-contact-header pt-8 font-pairing-primary text-4xl font-extrabold leading-tight tracking-tight text-white lg:pt-0 lg:text-6xl lg:leading-tight lg:tracking-tighter",
                                                    children: t.header
                                                }), t ? .subheader && (0, l.jsx)("p", {
                                                    className: "grab-contact-subheader max-w-md font-pairing-secondary text-xl font-normal leading-7 tracking-tight text-white lg:max-w-4xl lg:text-2xl lg:leading-8 lg:tracking-tight",
                                                    children: t.subheader
                                                })]
                                            })]
                                        }), !o && (0, l.jsx)("div", {
                                            className: "flex justify-center lg:hidden",
                                            children: (0, l.jsxs)("button", {
                                                onClick: () => g(!0),
                                                className: "flex w-full items-center justify-center gap-3 rounded-dynamic border-2 border-primary bg-white px-5 py-3 font-pairing-secondary text-base font-semibold text-primary shadow-lg transition-all duration-200 hover:bg-gray-50 hover:shadow-xl sm:w-auto",
                                                "aria-label": "Open contact form",
                                                children: ["Get in touch", (0, l.jsx)("span", {
                                                    className: "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-2xl bg-primary/10 p-2 text-primary",
                                                    children: (0, l.jsx)(m, {
                                                        strokeColor: "currentColor"
                                                    })
                                                })]
                                            })
                                        })]
                                    })]
                                }), (0, l.jsxs)("div", {
                                    className: (0, n.cn)("relative basis-2/5 transition-all duration-300 ease-out lg:max-w-[463px]", o ? "block rounded-t-3xl lg:mt-0 lg:rounded-none" : "hidden lg:block"),
                                    children: [(0, l.jsx)("div", {
                                        className: "absolute inset-0 -right-[100vw] bg-primary"
                                    }), (0, l.jsx)("div", {
                                        className: "relative z-20 -mt-[118px] px-4 py-8 lg:-ml-16 lg:mt-0 lg:px-8 lg:py-12 xl:-ml-28 xl:px-12 xl:py-16",
                                        children: (0, l.jsxs)("div", {
                                            className: (0, n.cn)("relative rounded-dynamic bg-white p-6 shadow-xl xl:p-8"),
                                            children: [o && (0, l.jsx)("button", {
                                                onClick: () => g(!1),
                                                className: "absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 border-primary bg-white text-primary transition-colors hover:bg-gray-50 lg:border-0 lg:bg-gray-100 lg:text-gray-600 lg:hover:bg-gray-200",
                                                "aria-label": "Close form",
                                                children: (0, l.jsx)(x.Z, {
                                                    className: "h-5 w-5 text-current"
                                                })
                                            }), (0, l.jsx)("h3", {
                                                className: "mb-6 font-pairing-primary text-2xl font-bold text-primary lg:text-3xl",
                                                children: "Get a Free Quote!"
                                            }), b ? .length ? (0, l.jsx)(s.Z, {
                                                fields: b,
                                                website: a,
                                                redirectToThankYouPage: f ? .redirectToThankYouPage,
                                                btnText: "Get in touch",
                                                btnIcon: (0, l.jsx)("span", {
                                                    className: "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-2xl bg-primaryContrast/20 p-2",
                                                    children: (0, l.jsx)(m, {
                                                        strokeColor: "white"
                                                    })
                                                })
                                            }) : (0, l.jsx)("p", {
                                                className: "text-sm text-gray-500",
                                                children: "Form unavailable"
                                            })]
                                        })
                                    })]
                                })]
                            })
                        })
                    }
                },
                b = Object.keys(f).length;

            function p(e) {
                let { ...t
                } = e, a = f[t.selectedShuffleSection ? .variant ? ? t ? .content ? .variantNumber ? ? 0];
                return (0, l.jsx)(a, { ...t
                })
            }
            p.variantsCount = b
        }
    }
]);