"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [1121, 8514], {
        52116: function(e, r, t) {
            t.d(r, {
                Z: function() {
                    return s
                }
            });
            var a = t(67842),
                o = t(8514);

            function s(e) {
                let {
                    embedCode: r
                } = e;
                return (0, a.jsx)(o.CustomCodeRenderer, {
                    code: r
                })
            }
        },
        8514: function(e, r, t) {
            t.r(r), t.d(r, {
                CustomCodeRenderer: function() {
                    return l
                },
                default: function() {
                    return d
                }
            });
            var a = t(67842),
                o = t(21990),
                s = t(61939);

            function n() {
                return (0, a.jsx)("div", {
                    className: "rounded bg-gray-100 p-4 text-sm text-gray-500",
                    children: (0, a.jsx)("p", {
                        children: "Custom code could not be rendered safely."
                    })
                })
            }
            class i extends o.Component {
                constructor(e) {
                    super(e), this.state = {
                        hasError: !1
                    }
                }
                static getDerivedStateFromError() {
                    return {
                        hasError: !0
                    }
                }
                componentDidCatch(e, r) {
                    console.error("Custom code error:", e, r)
                }
                render() {
                    return this.state.hasError ? this.props.fallback || (0, a.jsx)(n, {}) : this.props.children
                }
            }

            function l(e) {
                let {
                    code: r
                } = e, t = (0, o.useRef)(null);
                return (0, o.useEffect)(() => {
                    if (r && t.current) try {
                        t.current.innerHTML = r;
                        let e = t.current.getElementsByTagName("script");
                        Array.from(e).forEach(e => {
                            let r = document.createElement("script");
                            Array.from(e.attributes).forEach(e => {
                                try {
                                    let t = e.name.trim();
                                    t && r.setAttribute(t, e.value)
                                } catch (e) {
                                    console.error("Error setting script attribute:", e)
                                }
                            }), r.appendChild(document.createTextNode(e.innerHTML)), e.parentNode.replaceChild(r, e)
                        })
                    } catch (e) {
                        console.error("Error rendering custom code:", e), t.current.innerHTML = ""
                    }
                }, [r]), (0, a.jsx)("div", {
                    ref: t,
                    className: "custom-code-container"
                })
            }

            function c(e) {
                let {
                    code: r
                } = e;
                return (0, a.jsx)(i, {
                    fallback: (0, a.jsx)(n, {}),
                    children: (0, a.jsx)(l, {
                        code: r
                    })
                })
            }

            function d(e) {
                let {
                    content: r
                } = e, t = !!(0, s.useSearchParams)().get("editor");
                return r.customCode || t ? (0, a.jsx)(a.Fragment, {
                    children: r.customCode ? (0, a.jsxs)(a.Fragment, {
                        children: [(0, a.jsx)(c, {
                            code: r.customCode
                        }), t && (0, a.jsxs)("div", {
                            className: "bg-black p-10 text-center font-mono text-white",
                            children: [(0, a.jsx)("h3", {
                                className: "mb-2 text-lg font-bold",
                                children: "Custom code section"
                            }), (0, a.jsx)("p", {
                                className: "text-sm",
                                children: 'Click the "Edit" button to make changes.'
                            })]
                        })]
                    }) : (0, a.jsxs)("div", {
                        className: "bg-black p-10 text-center font-mono text-white",
                        children: [(0, a.jsx)("h3", {
                            className: "mb-2 text-lg font-bold",
                            children: "Custom code section"
                        }), (0, a.jsx)("p", {
                            className: "text-sm",
                            children: 'Click the "Edit" button to add custom code.'
                        })]
                    })
                }) : null
            }
        },
        51121: function(e, r, t) {
            t.r(r), t.d(r, {
                default: function() {
                    return w
                }
            });
            var a = t(67842),
                o = t(92344),
                s = t(13535),
                n = t(26538),
                i = t(21990),
                l = t(61939);

            function c(e, r) {
                let [t, a] = (0, i.useState)(!1), o = (0, l.useSearchParams)(), s = "true" === o.get("editor") || !!o.get("preview"), n = !!r ? .conversions ? .find(e => "BOOKING_PAGE" === e.type && !!e.value);
                return (0, i.useEffect)(() => {
                    let r = !!e ? .discountCode || n;
                    if (e ? .autoPopup && !s && r) {
                        let e = setTimeout(() => {
                            a(!0)
                        }, 8e3);
                        return () => clearTimeout(e)
                    }
                }, [e, s, n]), {
                    showOfferModal: t,
                    setShowOfferModal: a,
                    hasThirdPartyForm: n
                }
            }
            var d = t(67819),
                f = t(1030),
                m = t(71693),
                x = t(52116),
                u = t(68687);

            function b(e) {
                let {
                    isOpen: r,
                    onClose: t,
                    offer: o,
                    website: s
                } = e, n = s ? .conversions ? .find(e => "FORM" === e.type), i = s ? .conversions ? .find(e => "BOOKING_PAGE" === e.type && !!e.value), l = i ? .value;
                return r ? (0, a.jsxs)(d.V, {
                    open: r,
                    onClose: t,
                    className: "relative z-50",
                    children: [(0, a.jsx)("div", {
                        className: "grab-offer-modal-overlay fixed inset-0 bg-derivative-700/90",
                        "aria-hidden": "true"
                    }), (0, a.jsxs)("div", {
                        className: "grab-offer-modal-content fixed inset-0 flex w-screen items-center justify-center p-4",
                        children: [(0, a.jsx)("button", {
                            onClick: t,
                            className: "grab-offer-modal-close-btn absolute right-4 top-4 hidden rounded-dynamic sm:block",
                            children: (0, a.jsx)(f.Z, {
                                className: "grab-offer-modal-close-btn-icon h-6 w-6 text-primaryContrast"
                            })
                        }), (0, a.jsxs)(d.V.Panel, {
                            className: "grab-offer-modal-panel relative mx-auto max-h-[90vh] w-full max-w-md overflow-auto rounded-dynamic bg-white px-12 py-8 text-primaryDarker shadow",
                            children: [(0, a.jsx)("button", {
                                onClick: t,
                                "aria-label": "Close offer",
                                className: "grab-offer-modal-close-btn-mobile absolute right-6 top-6 rounded-dynamic sm:right-4 sm:top-4 sm:hidden",
                                children: (0, a.jsx)(f.Z, {
                                    className: "grab-offer-modal-close-btn-mobile-icon h-6 w-6 text-derivative-700"
                                })
                            }), (0, a.jsxs)(d.V.Title, {
                                className: "text-center",
                                children: [(0, a.jsx)("span", {
                                    className: "grab-offer-modal-title-subheader mb-4 block font-pairing-secondary text-sm font-normal uppercase tracking-wide text-primary opacity-80",
                                    children: "Limited time offer"
                                }), (0, a.jsx)("p", {
                                    className: "grab-offer-modal-title-title mb-2 block font-pairing-secondary text-lg font-semibold text-derivative-400",
                                    children: o.title
                                }), (0, a.jsx)("strong", {
                                    className: "grab-offer-modal-title-amount mb-6 block font-pairing-primary text-5xl font-bold",
                                    children: o.amount
                                })]
                            }), l ? (0, a.jsx)(x.Z, {
                                embedCode: l
                            }) : (0, a.jsx)(m.Z, {
                                btnText: "Send my code",
                                additionalData: {
                                    discountCode: o ? .discountCode
                                },
                                fields: n ? .formFields,
                                referrer: u.ReferrerSource.OFFER,
                                website: s,
                                redirectToThankYouPage: n ? .redirectToThankYouPage,
                                onSuccess: () => {
                                    setTimeout(t, 2e3)
                                }
                            })]
                        })]
                    })]
                }) : null
            }

            function g(e) {
                let {
                    offer: r,
                    website: t,
                    isDarkMode: o
                } = e, {
                    showOfferModal: i,
                    setShowOfferModal: l,
                    hasThirdPartyForm: d
                } = c(r, t), f = !!r ? .discountCode || d;
                return (0, a.jsxs)(a.Fragment, {
                    children: [(0, a.jsxs)("li", {
                        className: (0, s.cn)("grab-offer-card group relative mx-auto h-full w-full max-w-[700px] cursor-pointer overflow-hidden rounded-dynamic px-12 py-10 transition-transform hover:scale-[1.02]", o ? "border border-white/[0.08] bg-white/[0.03]" : "bg-gradient-to-br from-primaryLighter to-primaryDarker"),
                        onClick: () => {
                            f && l(!0)
                        },
                        children: [!o && (0, a.jsx)("div", {
                            className: "grab-offer-background -bottom-18 absolute -right-48 h-[450px] w-[450px] rotate-45 rounded-dynamic bg-gradient-to-br from-primaryContrast/10 to-primary transition-transform duration-500 ease-out group-hover:-translate-x-10 group-hover:-translate-y-10"
                        }), (0, a.jsxs)("div", {
                            className: "grab-offer-content relative z-20 flex h-full flex-col justify-between gap-6",
                            children: [(0, a.jsxs)("div", {
                                className: "grab-offer-header flex flex-col-reverse justify-between gap-4 sm:gap-8 lg:mt-1 lg:flex-row lg:gap-16",
                                children: [(0, a.jsx)("strong", {
                                    className: (0, s.cn)("grab-offer-title max-w max-w-80 font-pairing-secondary text-xl font-medium tracking-tight sm:text-3xl", o ? "text-white" : "text-primaryContrast"),
                                    children: r.title
                                }), (0, a.jsx)("p", {
                                    className: (0, s.cn)("grab-offer-amount max-w-[385px] text-start font-pairing-primary text-5xl font-bold tracking-tight lg:block lg:text-right", o ? "text-primary" : "text-primaryContrast"),
                                    children: r.amount
                                })]
                            }), (0, a.jsxs)("div", {
                                className: "grab-offer-footer flex flex-col justify-between gap-4 md:flex-row",
                                children: [(0, a.jsx)("p", {
                                    className: (0, s.cn)("grab-offer-description mt-auto line-clamp-4 max-w-sm font-pairing-secondary tracking-tight sm:text-xl", o ? "text-white/60" : "text-primaryContrast"),
                                    children: r.description
                                }), (0, a.jsx)("span", {
                                    className: "grab-offer-button-wrapper flex items-start sm:items-end",
                                    children: !!r ? .discountCode && (0, a.jsxs)("button", {
                                        className: (0, s.cn)("grab-offer-button group z-10 flex items-center gap-1 font-pairing-secondary text-xl font-semibold", o ? "text-primary" : "text-primaryContrast"),
                                        children: [(0, a.jsx)("span", {
                                            children: "Get Code"
                                        }), (0, a.jsx)(n.Z, {
                                            className: "grab-offer-button-icon h-8 w-8 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                                        })]
                                    })
                                })]
                            })]
                        })]
                    }), (0, a.jsx)(b, {
                        isOpen: i,
                        onClose: () => l(!1),
                        offer: r,
                        website: t
                    })]
                })
            }

            function p(e) {
                let {
                    offer: r,
                    website: t,
                    isDarkMode: o
                } = e, {
                    showOfferModal: n,
                    setShowOfferModal: i,
                    hasThirdPartyForm: l
                } = c(r, t), d = !!r ? .discountCode || l;
                return (0, a.jsxs)(a.Fragment, {
                    children: [(0, a.jsxs)("li", {
                        className: (0, s.cn)("grab-offer-card min-h relative mx-auto flex h-full w-full flex-col justify-between gap-8 rounded-dynamic px-7 py-8 sm:px-14 sm:py-16", o ? "border border-white/[0.08] bg-white/[0.03] text-white" : "bg-white text-derivative-900", d && "group cursor-pointer"),
                        onClick: () => {
                            d && i(!0)
                        },
                        children: [(0, a.jsx)("div", {
                            className: (0, s.cn)("grab-offer-tilt-1 absolute inset-0 z-0 h-full w-full rotate-3 rounded-dynamic transition-transform duration-300 group-hover:rotate-6", o ? "bg-white/[0.04]" : "bg-white/20")
                        }), (0, a.jsx)("div", {
                            className: (0, s.cn)("grab-offer-tilt-2 absolute inset-0 z-0 h-full w-full -rotate-3 rounded-dynamic transition-transform duration-300 group-hover:-rotate-6", o ? "bg-white/[0.04]" : "bg-white/20")
                        }), (0, a.jsxs)("div", {
                            className: "grab-offer-header relative z-20 mb-4 flex flex-wrap justify-between gap-2",
                            children: [(0, a.jsx)("p", {
                                className: "grab-offer-amount font-pairing-primary text-5xl font-bold tracking-tighter",
                                children: r.amount
                            }), (0, a.jsx)("span", {
                                className: "grab-offer-button-wrapper",
                                children: !!r ? .discountCode && (0, a.jsx)("button", {
                                    className: "grab-offer-button rounded-dynamic bg-primary px-4 py-2 font-pairing-secondary text-sm font-semibold uppercase text-primaryContrast transition-all duration-300 group-hover:bg-primaryDarker",
                                    onClick: () => {
                                        i(!0)
                                    },
                                    children: "GET CODE"
                                })
                            })]
                        }), (0, a.jsxs)("div", {
                            className: "grab-offer-content z-10 flex flex-col gap-5",
                            children: [(0, a.jsx)("strong", {
                                className: "grab-offer-title tracking-tigh max-w-[300px] font-pairing-secondary text-xl font-bold",
                                children: r.title
                            }), (0, a.jsx)("p", {
                                className: (0, s.cn)("grab-offer-description mt-auto line-clamp-6 font-pairing-secondary", o ? "text-white/50" : "text-derivative-700"),
                                children: r.description
                            })]
                        })]
                    }), (0, a.jsx)(b, {
                        isOpen: n,
                        onClose: () => i(!1),
                        offer: r,
                        website: t
                    })]
                })
            }

            function h(e) {
                let {
                    offer: r,
                    website: t,
                    isDarkMode: o
                } = e, {
                    showOfferModal: n,
                    setShowOfferModal: i,
                    hasThirdPartyForm: l
                } = c(r, t), d = !!r ? .discountCode || l;
                return (0, a.jsxs)(a.Fragment, {
                    children: [(0, a.jsxs)("li", {
                        className: (0, s.cn)("grab-offer-card relative mx-auto flex h-full min-h-[550px] w-full flex-col justify-between overflow-hidden rounded-dynamic p-8", o ? "border border-white/[0.08] bg-white/[0.03] text-white" : "bg-white text-derivative-900", d && "group cursor-pointer"),
                        onClick: () => {
                            d && i(!0)
                        },
                        children: [!o && (0, a.jsxs)(a.Fragment, {
                            children: [(0, a.jsx)("div", {
                                className: "grab-offer-cutout-top absolute -top-5 left-1/2 z-10 h-10 w-10 -translate-x-1/2 rounded-full border-2 border-dashed border-primary/70 bg-primary"
                            }), (0, a.jsx)("div", {
                                className: "grab-offer-cutout-bottom absolute -bottom-5 left-1/2 z-10 h-10 w-10 -translate-x-1/2 rounded-full border-2 border-dashed border-primary/70 bg-primary"
                            })]
                        }), (0, a.jsxs)("div", {
                            className: (0, s.cn)("grab-offer-content flex h-full flex-col justify-between gap-4 border-2 border-dashed px-4 pb-11 pt-8 md:px-6", o ? "border-white/20" : "border-primary/70"),
                            children: [(0, a.jsxs)("div", {
                                className: "grab-offer-header relative z-20 flex flex-col justify-between gap-14",
                                children: [(0, a.jsx)("p", {
                                    className: "grab-offer-amount font-pairing-primary text-4xl md:text-5xl font-bold",
                                    children: r.amount
                                }), (0, a.jsxs)("div", {
                                    className: "grab-offer-text-container flex flex-col justify-between gap-6",
                                    children: [(0, a.jsx)("strong", {
                                        className: "grab-offer-title font-pairing-secondary text-3xl font-semibold",
                                        children: r.title
                                    }), (0, a.jsx)("p", {
                                        className: "grab-offer-description mt-auto line-clamp-4 font-pairing-secondary text-xl",
                                        children: r.description
                                    })]
                                })]
                            }), (0, a.jsx)("div", {
                                className: "grab-offer-footer relative z-20 flex flex-col justify-between gap-8",
                                children: (0, a.jsx)("span", {
                                    className: "grab-offer-button-wrapper",
                                    children: !!r ? .discountCode && (0, a.jsx)("button", {
                                        className: "grab-offer-button rounded-dynamic bg-primary px-5 py-3 font-pairing-secondary text-sm font-semibold text-primaryContrast transition-all duration-300 hover:bg-primaryDarker",
                                        onClick: () => {
                                            i(!0)
                                        },
                                        children: "Get Code"
                                    })
                                })
                            })]
                        })]
                    }), (0, a.jsx)(b, {
                        isOpen: n,
                        onClose: () => i(!1),
                        offer: r,
                        website: t
                    })]
                })
            }
            var j = t(76725);
            let y = {
                    0: function(e) {
                        let {
                            content: r,
                            website: t
                        } = e, n = r.isDarkMode;
                        return (0, a.jsx)("div", {
                            className: (0, s.cn)("grab-offers-section sm:px-4", n ? "bg-derivative-900" : "bg-white"),
                            children: (0, a.jsxs)(o.Z, {
                                className: "grab-offers-container py-16 md:py-28",
                                children: [(0, a.jsx)("h2", {
                                    className: (0, s.cn)("grab-offers-title mb-12 max-w-3xl text-center font-pairing-primary text-3xl font-bold sm:text-5xl md:mb-20 md:text-start", n ? "text-white" : "text-derivative-900"),
                                    children: r.header
                                }), r ? .offers ? .length > 0 && (0, a.jsx)("ul", {
                                    className: (0, s.cn)("grab-offers-grid grid grid-cols-1 gap-6", 1 === r.offers.length ? "md:grid-cols-1" : "md:grid-cols-2"),
                                    children: r.offers.map((e, r) => (0, a.jsx)(g, {
                                        offer: e,
                                        website: t,
                                        isDarkMode: n
                                    }, r))
                                })]
                            })
                        })
                    },
                    1: function(e) {
                        let {
                            content: r,
                            website: t
                        } = e, n = r.isDarkMode;
                        return (0, a.jsx)("div", {
                            className: (0, s.cn)("grab-offers-section", n ? "bg-derivative-900" : "bg-primary"),
                            children: (0, a.jsxs)(o.Z, {
                                className: "grab-offers-container py-16 md:py-28",
                                children: [(0, a.jsx)("h2", {
                                    className: (0, s.cn)("grab-offers-title mx-auto mb-14 max-w-3xl text-center font-pairing-primary text-3xl font-bold tracking-tighter md:mb-24 md:text-5xl", n ? "text-white" : "text-primaryContrast"),
                                    children: r.header
                                }), r ? .offers ? .length > 0 && (0, a.jsx)("ul", {
                                    className: (0, s.cn)("grab-offers-grid grid gap-14 px-4", 1 === r.offers.length ? "lg:grid-cols-1" : "lg:grid-cols-2"),
                                    children: r.offers.map((e, r) => (0, a.jsx)(p, {
                                        offer: e,
                                        website: t,
                                        isDarkMode: n
                                    }, r))
                                })]
                            })
                        })
                    },
                    2: function(e) {
                        let {
                            content: r,
                            website: t
                        } = e, o = r.isDarkMode;
                        return (0, a.jsxs)("div", {
                            className: (0, s.cn)("grab-offers-section py-16 md:py-28", o ? "bg-derivative-900" : "bg-primary"),
                            children: [(0, a.jsx)("h2", {
                                className: (0, s.cn)("grab-offers-title mx-4 mb-12 ml-4 text-start font-pairing-primary text-3xl font-bold md:mb-16 md:ml-24 md:text-4xl", o ? "text-white" : "text-primaryContrast"),
                                children: r.header
                            }), r ? .offers ? .length > 0 && (0, a.jsx)("div", {
                                className: "grab-offers-carousel-wrapper relative",
                                children: (0, a.jsxs)(j.lr, {
                                    children: [(0, a.jsx)(j.KI, {
                                        className: "grab-offers-carousel mx-4 md:mx-24",
                                        children: r.offers.map((e, r) => (0, a.jsx)(j.d$, {
                                            className: `grab-offers-carousel-item max-w-[450px] select-none ${0==r?"pl-0":"pl-6"}`,
                                            children: (0, a.jsx)(h, {
                                                offer: e,
                                                website: t,
                                                isDarkMode: o
                                            }, r)
                                        }, r))
                                    }), (0, a.jsxs)("div", {
                                        className: "grab-offers-carousel-controls ml-4 mt-8 flex gap-4 md:ml-24",
                                        children: [(0, a.jsx)(j.am, {
                                            className: "grab-offers-carousel-prev static h-12 w-12 translate-y-0"
                                        }), (0, a.jsx)(j.Pz, {
                                            className: "grab-offers-carousel-next static h-12 w-12 translate-y-0"
                                        })]
                                    })]
                                })
                            })]
                        })
                    }
                },
                v = Object.keys(y).length;

            function w(e) {
                let { ...r
                } = e, t = y[r.selectedShuffleSection ? .variant ? ? r ? .content ? .variantNumber ? ? 0];
                return (0, a.jsx)(t, { ...r
                })
            }
            w.variantsCount = v
        }
    }
]);