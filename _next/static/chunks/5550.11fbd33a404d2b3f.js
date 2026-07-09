"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [5550], {
        65550: function(e, t, i) {
            var a = i(67842),
                l = i(29192),
                s = i(13535),
                n = i(89722),
                r = i(14665),
                c = i(18805),
                d = i(9764),
                o = i(54670),
                u = i(1030),
                x = i(15762),
                f = i(16775),
                m = i(29548),
                v = i(21990),
                h = i(35315);
            t.Z = e => {
                let {
                    className: t,
                    geotaggedProjects: i,
                    activeProject: g,
                    handleSelectProject: p,
                    mapRef: j,
                    listContainerRef: b,
                    projectRefs: y
                } = e, [N, w] = (0, v.useState)(0), [k, C] = (0, v.useState)("list"), P = (0, v.useCallback)(() => {
                    if (!i ? .length) return;
                    let e = 0 === N ? i.length - 1 : N - 1;
                    w(e), p(i[e])
                }, [i, N, p]), z = (0, v.useCallback)(() => {
                    if (!i ? .length) return;
                    let e = N === i.length - 1 ? 0 : N + 1;
                    w(e), p(i[e])
                }, [i, N, p]);
                return (0, a.jsxs)("div", {
                    className: (0, s.cn)("flex w-full flex-col gap-10", t),
                    children: [(0, a.jsxs)("div", {
                        className: "flex flex-col gap-5 md:hidden",
                        children: [(0, a.jsx)(r.mQ, {
                            value: k,
                            onValueChange: e => C(e),
                            className: "w-full",
                            children: (0, a.jsx)("div", {
                                className: "flex items-center justify-center gap-4",
                                children: (0, a.jsx)(r.dr, {
                                    className: "gap-1 rounded-dynamic bg-derivative-50 p-px",
                                    children: [{
                                        value: "list",
                                        label: "List view"
                                    }, {
                                        value: "map",
                                        label: "Map view"
                                    }].map(e => (0, a.jsx)(r.SP, {
                                        value: e.value,
                                        className: "data-[state=inactive]:outline-clay-300 data-[state=active]:outline-derivative-300 rounded-dynamic border-none px-5 py-2 text-sm data-[state=active]:bg-white data-[state=active]:font-semibold data-[state=active]:text-derivative-500 data-[state=active]:shadow-none data-[state=inactive]:shadow-none data-[state=active]:outline",
                                        children: e.label
                                    }, e.value))
                                })
                            })
                        }), "list" === k ? (0, a.jsx)("div", {
                            className: "flex flex-col gap-4 rounded-dynamic border border-gray-200 p-5 ",
                            children: i ? .length > 0 && N < i.length && (0, a.jsxs)(a.Fragment, {
                                children: [(0, a.jsx)(l.t, {
                                    project: i[N],
                                    onSelect: () => p(i[N])
                                }), (0, a.jsxs)("div", {
                                    className: "flex items-center justify-between pt-3",
                                    children: [(0, a.jsx)(c.z, {
                                        onClick: P,
                                        variant: "outline",
                                        size: "icon",
                                        className: "h-5 w-5 rounded-full bg-gray-400 p-0 text-white transition-colors duration-200 ease-in-out hover:bg-gray-500 hover:text-white",
                                        children: (0, a.jsx)(d.Z, {
                                            className: "h-4 w-4"
                                        })
                                    }), (0, a.jsxs)("span", {
                                        className: "text-sm text-gray-500",
                                        children: [N + 1, " / ", i.length]
                                    }), (0, a.jsx)(c.z, {
                                        onClick: z,
                                        variant: "outline",
                                        size: "icon",
                                        className: "h-5 w-5 rounded-full bg-gray-400 p-0 text-white transition-colors duration-200 ease-in-out hover:bg-gray-500 hover:text-white",
                                        children: (0, a.jsx)(o.Z, {
                                            className: "h-4 w-4"
                                        })
                                    })]
                                })]
                            })
                        }) : "map" === k && (0, a.jsxs)("div", {
                            className: "flex h-[70dvh] flex-col gap-5",
                            children: [(0, a.jsx)(f.Q, {
                                ref: j,
                                projects: i,
                                activeProject: g,
                                onSelectProject: p,
                                isLoading: !1,
                                hidePopup: !0
                            }), g && (0, a.jsxs)("div", {
                                id: `project-${g?.id}`,
                                className: (0, s.cn)("relative flex w-full select-none rounded-dynamic border border-gray-200"),
                                children: [(0, a.jsx)(c.z, {
                                    variant: "outline",
                                    size: "icon",
                                    onClick: () => p(null),
                                    className: "absolute left-2 top-2 z-10 rounded-full border-0 bg-black/60 p-1 text-white outline-none hover:bg-black/70 hover:text-white",
                                    children: (0, a.jsx)(u.Z, {
                                        className: "h-6 w-6"
                                    })
                                }), (0, a.jsx)("div", {
                                    className: "relative min-h-40 w-1/3 shrink-0",
                                    children: g.image ? (0, a.jsx)(m.default, {
                                        src: g.image,
                                        alt: g.title ? ? "Project Image",
                                        fill: !0,
                                        className: "rounded-l-dynamic object-cover"
                                    }) : (0, a.jsx)("div", {
                                        className: "rounded-l-dynamic bg-derivative-50"
                                    })
                                }), (0, a.jsx)("div", {
                                    className: "flex w-2/3 flex-col justify-between gap-4 px-5 py-4",
                                    children: (0, a.jsx)("div", {
                                        className: "flex items-start justify-between gap-5",
                                        children: (0, a.jsxs)("div", {
                                            className: "flex flex-col gap-2",
                                            children: [(0, a.jsx)(x.default, {
                                                href: `/projects/${g.slug}`,
                                                target: "_blank",
                                                onClick: e => e.stopPropagation(),
                                                children: (0, a.jsx)("h3", {
                                                    className: "line-clamp-2 font-pairing-primary text-lg font-semibold text-derivative-900 hover:underline",
                                                    children: g.title
                                                })
                                            }), (0, a.jsx)("p", {
                                                className: "line-clamp-2 font-pairing-secondary text-sm text-gray-500",
                                                children: (0, n.Vt)(g.description ? ? "").result
                                            })]
                                        })
                                    })
                                })]
                            }, g ? .id)]
                        })]
                    }), (0, a.jsx)(h.l, {
                        geotaggedProjects: i,
                        activeProject: g,
                        handleSelectProject: p,
                        listContainerRef: b,
                        projectRefs: y,
                        className: "hidden h-full md:flex"
                    })]
                })
            }
        },
        29192: function(e, t, i) {
            i.d(t, {
                t: function() {
                    return d
                }
            });
            var a = i(67842),
                l = i(29548),
                s = i(14650),
                n = i(13535),
                r = i(89722),
                c = i(15762);

            function d(e) {
                let {
                    project: t,
                    isActive: i,
                    onSelect: d
                } = e;
                return (0, a.jsxs)("div", {
                    id: `project-${t.id}`,
                    className: (0, n.cn)("flex min-h-48 w-full cursor-pointer select-none flex-col rounded-dynamic transition-colors duration-200 hover:bg-derivative-50 hover:outline hover:outline-1 hover:outline-derivative-100 md:flex-row", i && "bg-derivative-50 outline outline-1 outline-derivative-100"),
                    onClick: d,
                    children: [(0, a.jsx)("div", {
                        className: "relative min-h-72 w-full md:min-h-44 md:w-40 xl:shrink-0",
                        children: t ? .image ? (0, a.jsx)(l.default, {
                            src: t ? .image,
                            alt: t.title,
                            fill: !0,
                            className: "rounded-dynamic object-cover"
                        }) : (0, a.jsx)("div", {
                            className: "rounded-dynamic bg-derivative-50"
                        })
                    }), (0, a.jsxs)("div", {
                        className: "flex w-full flex-col justify-between gap-4 px-5 py-4 ",
                        children: [(0, a.jsx)("div", {
                            className: "flex items-start justify-between gap-5",
                            children: (0, a.jsxs)("div", {
                                className: "flex flex-col gap-2",
                                children: [(0, a.jsx)(c.default, {
                                    href: `/projects/${t.slug}`,
                                    target: "_blank",
                                    onClick: e => e.stopPropagation(),
                                    children: (0, a.jsx)("h3", {
                                        className: "line-clamp-2 font-pairing-primary text-lg font-semibold text-derivative-900 hover:underline",
                                        children: t.title
                                    })
                                }), (0, a.jsx)("p", {
                                    className: "line-clamp-2 font-pairing-secondary text-sm text-gray-500",
                                    children: (0, r.Vt)(t.description ? ? "").result
                                })]
                            })
                        }), (0, a.jsxs)("div", {
                            className: "flex flex-wrap items-center gap-1",
                            children: [t.services.filter((e, t) => t < 2).map(e => (0, a.jsx)(c.default, {
                                href: `/services/${e.slug}`,
                                target: "_blank",
                                onClick: e => e.stopPropagation(),
                                className: "rounded-full border border-derivative-200 bg-derivative-50 px-2 py-0.5 text-xs font-medium text-derivative-700 transition-colors hover:bg-derivative-100",
                                children: e.name
                            }, e.id)), t.services.length > 2 && (0, a.jsx)(s.pn, {
                                delayDuration: 400,
                                children: (0, a.jsxs)(s.u, {
                                    children: [(0, a.jsx)(s.aJ, {
                                        asChild: !0,
                                        children: (0, a.jsxs)("p", {
                                            className: "px-2 text-sm font-bold text-gray-500",
                                            children: ["+", t.services.length - 2, " more"]
                                        })
                                    }), (0, a.jsx)(s._v, {
                                        className: "flex flex-col gap-1 rounded-dynamic bg-white px-4 py-2 outline outline-1 outline-gray-300",
                                        children: t.services.slice(2).map(e => (0, a.jsx)(c.default, {
                                            href: `/services/${e.slug}`,
                                            target: "_blank",
                                            onClick: e => e.stopPropagation(),
                                            className: "text-xs font-medium text-gray-900 transition-colors hover:underline",
                                            children: e.name
                                        }))
                                    })]
                                })
                            })]
                        })]
                    })]
                }, t.id)
            }
        },
        35315: function(e, t, i) {
            i.d(t, {
                l: function() {
                    return n
                }
            });
            var a = i(67842),
                l = i(29192),
                s = i(13535);

            function n(e) {
                let {
                    className: t,
                    geotaggedProjects: i,
                    activeProject: n,
                    handleSelectProject: r,
                    listContainerRef: c,
                    projectRefs: d
                } = e;
                return (0, a.jsx)("div", {
                    ref: c,
                    className: (0, s.cn)("flex flex-col gap-4 overflow-y-auto rounded-dynamic border border-gray-200 bg-white p-5", t),
                    children: i ? .length > 0 && i.map(e => (0, a.jsx)("div", {
                        ref: t => {
                            t && d.current && d.current.set(e.id, t)
                        },
                        className: "border-b border-gray-200 pb-4",
                        children: (0, a.jsx)(l.t, {
                            project: e,
                            isActive: n ? .id === e.id,
                            onSelect: () => r(e)
                        }, e.id)
                    }, e.id))
                })
            }
        },
        14665: function(e, t, i) {
            i.d(t, {
                SP: function() {
                    return d
                },
                dr: function() {
                    return c
                },
                mQ: function() {
                    return r
                }
            });
            var a = i(67842),
                l = i(21990),
                s = i(52031),
                n = i(13535);
            let r = s.fC,
                c = l.forwardRef((e, t) => {
                    let {
                        className: i,
                        ...l
                    } = e;
                    return (0, a.jsx)(s.aV, {
                        ref: t,
                        className: (0, n.cn)("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground", i),
                        ...l
                    })
                });
            c.displayName = s.aV.displayName;
            let d = l.forwardRef((e, t) => {
                let {
                    className: i,
                    ...l
                } = e;
                return (0, a.jsx)(s.xz, {
                    ref: t,
                    className: (0, n.cn)("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow", i),
                    ...l
                })
            });
            d.displayName = s.xz.displayName, l.forwardRef((e, t) => {
                let {
                    className: i,
                    ...l
                } = e;
                return (0, a.jsx)(s.VY, {
                    ref: t,
                    className: (0, n.cn)("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", i),
                    ...l
                })
            }).displayName = s.VY.displayName
        }
    }
]);