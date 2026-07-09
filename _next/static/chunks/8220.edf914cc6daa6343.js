"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [8220], {
        38220: function(e, t, s) {
            s.r(t), s.d(t, {
                default: function() {
                    return x
                }
            });
            var l = s(67842),
                a = s(92344),
                c = s(13535),
                r = s(16775),
                i = s(65550),
                n = s(39478),
                o = e => {
                    let {
                        content: t,
                        website: s
                    } = e, {
                        activeProject: o,
                        geotaggedProjectsWithRandomizedPins: d,
                        handleSelectProject: x,
                        mapRef: h,
                        listContainerRef: f,
                        projectRefs: p
                    } = (0, n.E)(s.projects);
                    return (0, l.jsx)("div", {
                        className: "grab-projects bg-white ",
                        children: (0, l.jsx)(a.Z, {
                            className: "grab-projects-container mx-auto flex max-w-7xl flex-col items-center justify-center gap-10 px-2 py-5 sm:px-2 md:py-10 xl:px-0",
                            children: (0, l.jsxs)("div", {
                                className: (0, c.cn)("flex w-full gap-8 md:h-[700px]", t ? .alignment === "left" ? "flex-row" : "flex-row-reverse"),
                                children: [(0, l.jsxs)("div", {
                                    className: "mx-auto flex h-full w-full flex-col gap-10 overflow-hidden md:w-1/2",
                                    children: [(0, l.jsxs)("div", {
                                        className: "flex flex-col gap-4",
                                        children: [(0, l.jsx)("h2", {
                                            className: (0, c.cn)("grab-projects-header font-pairing-primary text-2xl font-semibold leading-9 text-black md:text-4xl"),
                                            children: t.header
                                        }), t ? .subheader && (0, l.jsx)("p", {
                                            className: "grab-projects-subheader font-pairing-secondary text-lg text-black md:text-xl",
                                            children: t.subheader
                                        })]
                                    }), (0, l.jsx)(i.Z, {
                                        className: "min-h-0 flex-1",
                                        geotaggedProjects: d,
                                        activeProject: o,
                                        handleSelectProject: x,
                                        mapRef: h,
                                        listContainerRef: f,
                                        projectRefs: p
                                    })]
                                }), (0, l.jsx)("div", {
                                    className: "hidden h-[700px] w-1/2 md:block",
                                    children: (0, l.jsx)(r.Q, {
                                        ref: h,
                                        projects: d,
                                        activeProject: o,
                                        onSelectProject: x,
                                        isLoading: !1
                                    })
                                })]
                            })
                        })
                    })
                },
                d = s(68687),
                x = e => {
                    let {
                        content: t,
                        website: s,
                        inEditorMode: a = !1,
                        serviceAreas: r,
                        page: i
                    } = e, {
                        projects: n
                    } = s, x = n ? .filter(e => e.latitude && e.longitude && !e.hiddenAt).map(e => ({ ...e,
                        services: e.services ? ? []
                    })), h = r ? .find(e => e.slug === i ? .slug), f = [];
                    switch (i ? .type) {
                        case d.PageType.SERVICE:
                            f = x ? .filter(e => e.services.some(e => e.slug === i ? .slug));
                            break;
                        case d.PageType.SERVICE_AREA:
                            f = x ? .filter(e => c.v6(e, h));
                            break;
                        default:
                            f = x
                    }
                    return (s = { ...s,
                        projects: f
                    }, f ? .length !== 0 || a) ? f ? .length === 0 && a ? (0, l.jsxs)("div", {
                        className: "bg-black p-10 text-center font-mono text-white",
                        children: [(0, l.jsx)("h3", {
                            className: "mb-2 text-lg font-bold",
                            children: "Geotagged projects section"
                        }), (0, l.jsx)("p", {
                            className: "text-sm",
                            children: "Create a project with a location to see it here."
                        })]
                    }) : (0, l.jsx)(o, {
                        content: t,
                        website: s
                    }) : null
                }
        }
    }
]);