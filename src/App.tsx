import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight, Baby, BookOpen, Book, CheckCircle2, CornerDownRight, Heart, Leaf, Mail, Menu, Palette, PenTool, Quote, Share2, ShoppingBag, Sparkles, Star, User, X
} from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import {
  IMG_Uq, IMG_M1, IMG_D1, IMG_E1, IMG_w1,
  IMG_z1, IMG_Y1, IMG_Z1, IMG_h1, IMG_f1,
  IMG_X1, IMG_L1, IMG_v1, IMG__1, IMG_$1,
  IMG_Ag, IMG_tg, IMG_ag, IMG_pg, IMG_cg,
  IMG_Sg, IMG_Ug, IMG_Kg, IMG_lg, IMG_ng,
  IMG_og, IMG_qg, IMG_kg, IMG_eg, IMG_ig,
  IMG_jg
} from "./images";

// Graphics assets mapped to local variable names used in compiled JS:
const Uq = IMG_Uq; const M1 = IMG_M1; const D1 = IMG_D1; const E1 = IMG_E1; const w1 = IMG_w1;
const z1 = IMG_z1; const Y1 = IMG_Y1; const Z1 = IMG_Z1; const h1 = IMG_h1; const f1 = IMG_f1;
const X1 = IMG_X1; const L1 = IMG_L1; const v1 = IMG_v1; const _1 = IMG__1; const $1 = IMG_$1;
const Ag = IMG_Ag; const tg = IMG_tg; const ag = IMG_ag; const pg = IMG_pg; const cg = IMG_cg;
const Sg = IMG_Sg; const Ug = IMG_Ug; const Kg = IMG_Kg; const lg = IMG_lg; const ng = IMG_ng;
const og = IMG_og; const qg = IMG_qg; const kg = IMG_kg; const eg = IMG_eg; const ig = IMG_ig;
const jg = IMG_jg;

// React JSX context mappings
const i = { jsx, jsxs, Fragment };
const w = { useState };


// Motion animation variables
const TA = motion;
const _n = AnimatePresence;

// Lucide icon mappings
const e1 = ArrowRight;
const GV = Baby;
const du = BookOpen;
const Sq = Book;
const u1 = CheckCircle2;
const O1 = CornerDownRight;
const sV = Heart;
const T1 = Leaf;
const mV = Mail;
const B1 = Menu;
const F1 = Palette;
const P1 = PenTool;
const oK = Quote;
const y1 = Share2;
const WV = ShoppingBag;
const CV = Sparkles;
const m1 = Star;
const MV = User;
const DV = X;

function Vg() {
    const [p, S] = w.useState("Story"), [l, K] = w.useState(!1), [o, e] = w.useState(0), [k, j] = w.useState(!1), u = () => {
        e(R => R + 1), j(!0), setTimeout(() => j(!1), 3e3)
    }, V = [{
        name: "Story",
        icon: Sq
    }, {
        name: "Writer",
        icon: P1
    }, {
        name: "Illustrator",
        icon: F1
    }, {
        name: "Shop",
        icon: WV
    }];
    return i.jsxs("div", {
        className: "min-h-screen flex flex-col bg-background selection:bg-surface-variant selection:text-primary",
        children: [i.jsx("nav", {
            className: "fixed top-0 w-full z-[100] bg-background/80 backdrop-blur-md border-b border-outline-variant/10",
            children: i.jsxs("div", {
                className: "flex justify-between items-center px-4 md:px-8 py-4 max-w-7xl mx-auto",
                children: [i.jsxs(TA.div, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    className: "text-xl md:text-2xl font-headline italic text-on-background tracking-tight cursor-pointer",
                    onClick: () => S("Story"),
                    children: ["Sophie's Big Day ", i.jsx("span", {
                        className: "text-sm font-body not-italic text-on-surface-variant/60",
                        children: "(Almost)"
                    })]
                }), i.jsxs("div", {
                    className: "hidden md:flex flex-1 justify-center items-center gap-10",
                    children: [V.map(R => i.jsxs("button", {
                        onClick: () => S(R.name),
                        className: `relative text-sm font-headline italic tracking-tight transition-all duration-300 hover:text-fox-orange ${p===R.name?"text-fox-orange":"text-on-background/70"}`,
                        children: [R.name, p === R.name && i.jsx(TA.div, {
                            layoutId: "underline",
                            className: "absolute -bottom-1 left-0 w-full h-0.5 bg-fox-orange rounded-full"
                        })]
                    }, R.name)), i.jsx("a", {
                        href: "https://docs.google.com/forms/d/e/1FAIpQLSdReOfsOXt_ybxQxaHUmmtzsVG7gRH0uwkG31gIRBzDKQp5Hw/viewform",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "text-on-background/70 hover:text-fox-orange transition-all duration-300 font-headline italic tracking-tight",
                        children: "Contact"
                    })]
                }), i.jsx("div", {
                    className: "flex items-center gap-4",
                    children: i.jsx("button", {
                        className: "md:hidden text-primary p-2",
                        onClick: () => K(!l),
                        children: l ? i.jsx(DV, {
                            size: 28
                        }) : i.jsx(B1, {
                            size: 28
                        })
                    })
                })]
            })
        }), i.jsx(_n, {
            children: l && i.jsxs(i.Fragment, {
                children: [i.jsx(TA.div, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    exit: {
                        opacity: 0
                    },
                    onClick: () => K(!1),
                    className: "fixed inset-0 bg-black/50 z-[110]"
                }), i.jsx(TA.div, {
                    initial: {
                        x: "100%"
                    },
                    animate: {
                        x: 0
                    },
                    exit: {
                        x: "100%"
                    },
                    transition: {
                        type: "spring",
                        damping: 25,
                        stiffness: 200
                    },
                    className: "fixed top-0 right-0 h-full w-72 bg-background z-[120] p-8 shadow-2xl",
                    children: i.jsxs("div", {
                        className: "flex flex-col h-full",
                        children: [i.jsxs("div", {
                            className: "flex justify-between items-center mb-12",
                            children: [i.jsx("span", {
                                className: "font-headline italic text-xl text-primary",
                                children: "Explore"
                            }), i.jsx("button", {
                                className: "text-on-background p-2",
                                onClick: () => K(!1),
                                children: i.jsx(DV, {
                                    size: 24
                                })
                            })]
                        }), i.jsxs("nav", {
                            className: "flex flex-col gap-8",
                            children: [V.map(R => i.jsx("button", {
                                onClick: () => {
                                    S(R.name), K(!1)
                                },
                                className: `text-3xl font-headline italic text-left transition-colors ${p===R.name?"text-fox-orange underline":"text-on-background hover:text-fox-orange"}`,
                                children: R.name
                            }, R.name)), i.jsx("a", {
                                href: "https://docs.google.com/forms/d/e/1FAIpQLSdReOfsOXt_ybxQxaHUmmtzsVG7gRH0uwkG31gIRBzDKQp5Hw/viewform",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "text-3xl font-headline italic text-on-background hover:text-fox-orange",
                                children: "Contact"
                            }), i.jsx("div", {
                                className: "h-px bg-outline-variant/30 my-4"
                            }), i.jsxs("button", {
                                onClick: () => {
                                    S("Shop"), K(!1)
                                },
                                className: "bg-primary text-on-primary px-6 py-4 rounded-md font-label text-center uppercase tracking-widest shadow-md flex items-center justify-center gap-2",
                                children: [i.jsx(WV, {
                                    size: 20
                                }), " Shop Now"]
                            })]
                        })]
                    })
                })]
            })
        }), i.jsxs("main", {
            className: "flex-grow pt-16",
            children: [i.jsx(_n, {
                mode: "wait",
                children: i.jsxs(TA.div, {
                    initial: {
                        opacity: 0,
                        y: 10
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    exit: {
                        opacity: 0,
                        y: -10
                    },
                    transition: {
                        duration: .4
                    },
                    children: [p === "Story" && i.jsx(ug, {
                        onAddToCart: u
                    }), p === "Writer" && i.jsx(Rg, {
                        onAddToCart: u
                    }), p === "Illustrator" && i.jsx(Og, {}), p === "Shop" && i.jsx(Hg, {
                        onAddToCart: u
                    }), p === "Privacy" && i.jsx(Jg, {})]
                }, p)
            }), i.jsx(_n, {
                children: k && i.jsxs(TA.div, {
                    initial: {
                        opacity: 0,
                        y: 50,
                        x: "-50%"
                    },
                    animate: {
                        opacity: 1,
                        y: 0,
                        x: "-50%"
                    },
                    exit: {
                        opacity: 0,
                        y: 20,
                        x: "-50%"
                    },
                    className: "fixed bottom-24 left-1/2 z-[200] bg-primary text-on-primary px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 font-label text-sm font-bold uppercase tracking-widest",
                    children: [i.jsx(u1, {
                        size: 18
                    }), " Added to your collection"]
                })
            })]
        }), i.jsxs("nav", {
            className: "md:hidden fixed bottom-0 w-full flex justify-around items-center px-4 pb-6 pt-3 bg-background/90 backdrop-blur-xl z-[100] rounded-t-3xl shadow-[0_-8px_32px_rgba(39,24,15,0.08)] border-t border-outline-variant/10",
            children: [V.map(R => i.jsxs("button", {
                onClick: () => S(R.name),
                className: `flex flex-col items-center justify-center px-4 py-2 transition-all duration-300 rounded-2xl ${p===R.name?"text-primary bg-primary/10":"text-on-surface-variant/40"}`,
                children: [i.jsx(R.icon, {
                    size: 20,
                    fill: p === R.name ? "currentColor" : "none"
                }), i.jsx("span", {
                    className: "font-label text-[10px] font-bold uppercase tracking-wider mt-1",
                    children: R.name
                })]
            }, R.name)), i.jsxs("a", {
                href: "https://docs.google.com/forms/d/e/1FAIpQLSdReOfsOXt_ybxQxaHUmmtzsVG7gRH0uwkG31gIRBzDKQp5Hw/viewform",
                target: "_blank",
                rel: "noopener noreferrer",
                className: "flex flex-col items-center justify-center text-on-surface-variant/40 px-4 py-2",
                children: [i.jsx(mV, {
                    size: 20
                }), i.jsx("span", {
                    className: "font-label text-[10px] uppercase tracking-wider mt-1",
                    children: "Contact"
                })]
            })]
        }), i.jsxs("footer", {
            className: "w-full py-24 px-8 flex flex-col items-center bg-surface-container-low mt-20",
            children: [i.jsxs("div", {
                className: "max-w-4xl w-full grid md:grid-cols-2 gap-16 mb-16",
                children: [i.jsxs("div", {
                    className: "space-y-6",
                    children: [i.jsx("div", {
                        className: "font-accent text-4xl text-primary",
                        children: "Sophie's Big Day (Almost)"
                    }), i.jsx("p", {
                        className: "font-body text-on-surface-variant text-lg leading-relaxed",
                        children: "A story about the magic in the waiting, the courage in the almost, and the love that grows in between."
                    }), i.jsx(rg, {})]
                }), i.jsxs("div", {
                    className: "space-y-6",
                    children: [i.jsx("h4", {
                        className: "font-headline italic text-2xl text-on-background",
                        children: "Stay in the Loop"
                    }), i.jsx("p", {
                        className: "font-body text-on-surface-variant",
                        children: "Have a question or want to hear about new releases and signed copies? Get in touch directly."
                    }), i.jsxs("a", {
                        href: "https://docs.google.com/forms/d/e/1FAIpQLSdReOfsOXt_ybxQxaHUmmtzsVG7gRH0uwkG31gIRBzDKQp5Hw/viewform",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "inline-flex items-center gap-2 bg-primary hover:bg-fox-orange text-on-primary px-8 py-3 rounded-md font-label text-sm uppercase tracking-widest transition-colors shadow-sm",
                        children: [i.jsx(mV, {
                            size: 16
                        }), "Contact Riva"]
                    })]
                })]
            }), i.jsxs("div", {
                className: "flex flex-wrap justify-center gap-12 py-8 border-t border-outline-variant/10 w-full max-w-4xl",
                children: [i.jsx("button", {
                    onClick: () => S("Privacy"),
                    className: "font-headline text-lg italic text-on-background/70 hover:text-primary transition-colors",
                    children: "Privacy Policy"
                }), i.jsx("a", {
                    href: "https://docs.google.com/forms/d/e/1FAIpQLSdReOfsOXt_ybxQxaHUmmtzsVG7gRH0uwkG31gIRBzDKQp5Hw/viewform",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "font-headline text-lg italic text-on-background/70 hover:text-primary transition-colors",
                    children: "Contact Author"
                })]
            }), i.jsx("div", {
                className: "pt-4 text-center",
                children: i.jsx("p", {
                    className: "font-label text-xs tracking-[0.2em] uppercase text-on-background/50",
                    children: "© 2026 Riva Kajangu. All rights reserved."
                })
            })]
        })]
    })
}

function rg() {
    const p = async () => {
        try {
            navigator.share ? await navigator.share({
                title: "Sophie's Big Day (Almost)",
                text: "Check out this beautiful children's book by Riva Kajangu!",
                url: window.location.href
            }) : (await navigator.clipboard.writeText(window.location.href), alert("Link copied!"))
        } catch (S) {
            console.error(S)
        }
    };
    return i.jsxs("button", {
        onClick: p,
        className: "flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-label text-xs uppercase tracking-widest font-bold",
        children: [i.jsx(y1, {
            size: 16
        }), " Share the Magic"]
    })
}

function ug({
    onAddToCart: p
}) {
    return i.jsxs("div", {
        className: "overflow-x-hidden",
        children: [i.jsx("div", {
            className: "overflow-hidden bg-surface-container-low border-b border-outline-variant/5",
            style: {
                height: "48px"
            },
            children: i.jsx(TA.div, {
                animate: {
                    x: ["0%", "-50%"]
                },
                transition: {
                    duration: 30,
                    repeat: 1 / 0,
                    ease: "linear"
                },
                style: {
                    display: "flex",
                    whiteSpace: "nowrap",
                    height: "100%",
                    alignItems: "center"
                },
                children: [...Array(2)].map((S, l) => i.jsx("span", {
                    style: {
                        display: "flex",
                        alignItems: "center"
                    },
                    children: ["A story for every little sibling", "Hand-crafted with care", "Inspired by real morning routines", "For the ones left behind", "Hand-painted illustrations"].map((K, o) => i.jsxs("span", {
                        className: "text-primary font-accent text-xl opacity-60 flex items-center",
                        style: {
                            marginRight: "64px"
                        },
                        children: [K, " ", i.jsx(m1, {
                            size: 14,
                            className: "text-primary/40 ml-4"
                        })]
                    }, o))
                }, l))
            })
        }), i.jsxs("header", {
            className: "relative min-h-[90vh] flex items-center justify-center px-6 py-20 overflow-hidden",
            children: [i.jsxs("div", {
                className: "max-w-7xl w-full grid md:grid-cols-2 gap-16 items-center relative z-10",
                children: [i.jsx(TA.div, {
                    initial: {
                        opacity: 0,
                        x: -50
                    },
                    animate: {
                        opacity: 1,
                        x: 0
                    },
                    className: "relative",
                    children: i.jsxs("div", {
                        className: "bg-white p-6 pb-12 shadow-2xl border border-outline-variant/10 -rotate-2 transform transition-transform hover:rotate-0 duration-500",
                        children: [i.jsx("img", {
                            alt: "The morning it all began",
                            className: "w-full h-auto mb-6 shadow-inner",
                            src: h1
                        }), i.jsx("p", {
                            className: "font-accent text-2xl text-primary text-center italic",
                            children: "The morning it all began..."
                        })]
                    })
                }), i.jsxs(TA.div, {
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    className: "flex flex-col gap-8",
                    children: [i.jsxs("h1", {
                        className: "font-headline text-6xl md:text-8xl text-on-background leading-tight",
                        children: ["Every big journey", i.jsx("br", {}), i.jsx("span", {
                            className: "italic text-primary",
                            children: "starts small."
                        })]
                    }), i.jsx("p", {
                        className: "text-2xl text-on-surface-variant max-w-lg leading-relaxed font-body",
                        children: "Because every child has a bus they're not quite big enough to board. Yet."
                    }), i.jsxs("div", {
                        className: "flex flex-wrap items-center gap-8 mt-4",
                        children: [i.jsxs("a", {
                            href: "https://buy.stripe.com/00w4gAfecbNm6M48FU7kc00",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "bg-[#9E4A0E] text-white px-10 py-5 rounded-md font-label font-bold flex items-center gap-3 shadow-lg hover:bg-[#8A3F0C] group",
                            children: ["Order Signed Copy ", i.jsx(e1, {
                                className: "group-hover:translate-x-1 transition-transform"
                            })]
                        }), i.jsxs("div", {
                            className: "flex flex-col",
                            children: [i.jsx("span", {
                                className: "font-label text-xs uppercase tracking-widest text-on-surface-variant/50",
                                children: "Amazon"
                            }), i.jsx("span", {
                                className: "font-label text-xs uppercase tracking-widest text-on-surface-variant/60",
                                children: "Available Now"
                            })]
                        }), i.jsxs("div", {
                            className: "flex flex-col",
                            children: [i.jsx("span", {
                                className: "font-headline italic text-xl leading-tight",
                                children: "Limited Signed"
                            }), i.jsx("span", {
                                className: "font-headline italic text-xl leading-tight",
                                children: "First Edition"
                            }), i.jsx("span", {
                                className: "text-xs font-label uppercase tracking-widest opacity-60 mt-1",
                                children: "HARDCOVER"
                            })]
                        })]
                    }), i.jsxs(TA.div, {
                        initial: {
                            opacity: 0,
                            y: 20
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        transition: {
                            delay: .5
                        },
                        className: "flex items-center gap-6 mt-8",
                        children: [i.jsx("div", {
                            className: "w-32 bg-white p-2 pb-4 shadow-xl border border-outline-variant/10 rotate-3",
                            children: i.jsx("img", {
                                alt: "Sophie's Big Day book cover",
                                className: "w-full h-auto shadow-inner",
                                src: Uq
                            })
                        }), i.jsx("p", {
                            className: "font-accent text-xl text-on-surface-variant max-w-[150px] leading-tight",
                            children: '"The actual book is even prettier!"'
                        })]
                    })]
                })]
            }), i.jsx("div", {
                className: "absolute top-20 right-[-10%] w-[40%] h-[40%] bg-surface-container-high rounded-full blur-[100px] opacity-30 -z-10"
            }), i.jsx("div", {
                className: "absolute bottom-10 left-[-5%] w-[30%] h-[30%] bg-secondary-container rounded-full blur-[80px] opacity-20 -z-10"
            })]
        }), i.jsx("section", {
            className: "py-32 bg-surface-container-low/50 relative",
            id: "story",
            children: i.jsxs("div", {
                className: "max-w-6xl mx-auto px-6",
                children: [i.jsxs("div", {
                    className: "text-center mb-24",
                    children: [i.jsx("h2", {
                        className: "font-headline text-5xl md:text-6xl mb-6",
                        children: "The Heart Behind the Pages"
                    }), i.jsx("div", {
                        className: "w-24 h-1 bg-primary/20 mx-auto"
                    })]
                }), i.jsxs("div", {
                    className: "grid md:grid-cols-2 gap-20 items-start",
                    children: [i.jsx("div", {
                        className: "relative mb-24 md:mb-0",
                        children: i.jsxs("div", {
                            className: "polaroid-frame relative z-10",
                            children: [i.jsx("img", {
                                alt: "The Morning Ritual",
                                className: "w-full h-auto rounded-sm mb-6 shadow-inner",
                                src: f1
                            }), i.jsx("h3", {
                                className: "font-headline text-3xl mb-3 italic text-[#1A0F08]",
                                children: "The Morning Ritual"
                            }), i.jsx("p", {
                                className: "text-[#1A0F08] text-lg leading-relaxed font-body",
                                children: "Every morning was the same. The brushing of teeth, the packing of bags. Lila watched her brother get ready for a world she wasn't quite part of yet."
                            }), i.jsx("div", {
                                className: "absolute -right-8 rotate-[8deg] bg-[#FDF9F2] p-6 shadow-xl border border-outline-variant/30 max-w-[220px] z-20 -bottom-16",
                                children: i.jsx("p", {
                                    className: "font-accent text-2xl text-primary leading-tight",
                                    children: `"Wait for me!" she'd always say.`
                                })
                            })]
                        })
                    }), i.jsxs("div", {
                        className: "md:mt-40 relative",
                        children: [i.jsxs("div", {
                            className: "polaroid-frame relative z-10 rotate-[2deg]",
                            children: [i.jsx("img", {
                                alt: "The (Almost) Big Day",
                                className: "w-full h-auto rounded-sm mb-6 shadow-inner",
                                src: X1
                            }), i.jsx("h3", {
                                className: "font-headline text-3xl mb-3 italic text-[#1A0F08]",
                                children: "The (Almost) Big Day"
                            }), i.jsx("p", {
                                className: "text-[#1A0F08] text-lg leading-relaxed font-body",
                                children: "This is the real photo. The real morning. Lila followed Emery all the way to the stop, backpack on, ready for everything, and watched the doors close without her. That's where Sophie's story begins."
                            })]
                        }), i.jsxs("div", {
                            className: "mt-12 flex items-start gap-4 ml-6",
                            children: [i.jsx(O1, {
                                className: "text-primary scale-150"
                            }), i.jsx("p", {
                                className: "font-accent text-3xl text-on-surface-variant/80 rotate-[-2deg]",
                                children: "This is where the story truly breathes. The feeling of being 'almost' ready."
                            })]
                        })]
                    })]
                })]
            })
        }), i.jsx("section", {
            className: "py-32 bg-background relative overflow-hidden",
            children: i.jsx("div", {
                className: "max-w-7xl mx-auto px-6",
                children: i.jsxs("div", {
                    className: "grid md:grid-cols-3 gap-12",
                    children: [i.jsxs("div", {
                        className: "md:col-span-1 flex flex-col justify-center",
                        children: [i.jsxs("h2", {
                            className: "font-headline text-5xl mb-8",
                            children: ["Growing Up ", i.jsx("br", {}), i.jsx("span", {
                                className: "italic text-fox-orange",
                                children: "Almost"
                            })]
                        }), i.jsx("p", {
                            className: "text-xl text-on-surface-variant mb-10 leading-relaxed font-body",
                            children: `The book isn't just a story; it's a mirror to the tiny milestones we often overlook while waiting for the "Big Ones."`
                        }), i.jsxs("div", {
                            className: "polaroid-frame rotate-[-3deg] border border-outline-variant/10 self-start max-w-sm",
                            children: [i.jsx("img", {
                                alt: "Riva and children",
                                className: "w-full aspect-[4/5] object-cover rounded-sm",
                                src: L1
                            }), i.jsx("p", {
                                className: "font-accent text-2xl mt-6 text-center text-primary/80",
                                children: "The best job any human can have"
                            })]
                        })]
                    }), i.jsxs("div", {
                        className: "md:col-span-2 grid grid-cols-2 gap-6 h-[600px]",
                        children: [i.jsxs("div", {
                            className: "bg-surface-container-high rounded-xl overflow-hidden relative group",
                            children: [i.jsx("img", {
                                alt: "Lila eating",
                                className: "w-full h-full object-cover transition-all duration-700 block grayscale group-hover:grayscale-0",
                                src: v1
                            }), i.jsxs("div", {
                                className: "absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8",
                                children: [i.jsx("p", {
                                    className: "text-on-primary font-accent text-3xl mb-2",
                                    children: "My Little One"
                                }), i.jsx("p", {
                                    className: "text-on-primary/90 font-body text-lg italic",
                                    children: "Big eater Lila, every messy bite is a milestone."
                                })]
                            })]
                        }), i.jsxs("div", {
                            className: "grid grid-rows-2 gap-6",
                            children: [i.jsx("div", {
                                className: "bg-secondary-container rounded-xl flex items-center justify-center p-10 text-center shadow-inner",
                                children: i.jsx("p", {
                                    className: "font-headline italic text-3xl text-on-background leading-snug",
                                    children: `"A gentle reminder that childhood isn't a race."`
                                })
                            }), i.jsxs("div", {
                                className: "bg-primary/5 rounded-xl border-2 border-dashed border-primary/20 flex flex-col items-center justify-center p-8 text-center",
                                children: [i.jsx(Sq, {
                                    className: "text-primary mb-4",
                                    size: 48
                                }), i.jsx("p", {
                                    className: "font-label text-sm uppercase tracking-[0.2em] font-extrabold text-primary",
                                    children: "34 Pages of Heart"
                                })]
                            })]
                        })]
                    })]
                })
            })
        }), i.jsxs("section", {
            className: "py-32 bg-surface-container-low overflow-hidden",
            id: "illustrations",
            children: [i.jsxs("div", {
                className: "max-w-7xl mx-auto px-6 text-center mb-20",
                children: [i.jsx("h2", {
                    className: "font-headline text-5xl mb-4",
                    children: "Inside the Pages"
                }), i.jsx("p", {
                    className: "font-accent text-3xl text-primary",
                    children: "Every page drawn to feel like a memory"
                })]
            }), i.jsx("div", {
                className: "grid grid-cols-1 md:grid-cols-3 gap-12 px-6 max-w-7xl mx-auto justify-items-center pb-12",
                children: [{
                    src: M1,
                    caption: "Neo and Sophie getting ready."
                }, {
                    src: w1,
                    caption: "Will Sophie Fox get to ride the bus?"
                }, {
                    src: Z1,
                    caption: "The warmest hug of all."
                }].map((S, l) => i.jsxs(TA.div, {
                    whileHover: {
                        scale: 1.05
                    },
                    className: `w-full max-w-[400px] polaroid-frame ${l%2===0?"rotate-[-1deg]":"rotate-[2deg]"}`,
                    children: [i.jsx("img", {
                        alt: S.caption,
                        className: "w-full h-[320px] object-cover mb-4 rounded-sm",
                        src: S.src
                    }), i.jsx("p", {
                        className: "font-body text-base italic text-center text-on-surface-variant",
                        children: S.caption
                    })]
                }, l))
            })]
        }), i.jsx("section", {
            className: "py-32 bg-white relative",
            id: "reviews",
            children: i.jsxs("div", {
                className: "max-w-5xl mx-auto px-6",
                children: [i.jsx("h2", {
                    className: "font-headline text-center text-5xl mb-20",
                    children: "Words from the Library"
                }), i.jsxs("div", {
                    className: "grid md:grid-cols-2 gap-16",
                    children: [i.jsxs("div", {
                        className: "bg-surface-container-low p-10 rounded-2xl shadow-sm relative border border-outline-variant/10",
                        children: [i.jsx(oK, {
                            className: "text-primary absolute -top-5 -left-3 bg-white rounded-full p-2",
                            size: 48
                        }), i.jsx("p", {
                            className: "font-body text-xl mb-8 leading-relaxed italic",
                            children: `"I loved the book!! So sweet!! I love the pictures, too!! It's an adorable book!"`
                        }), i.jsxs("div", {
                            className: "flex items-center gap-4",
                            children: [i.jsx("div", {
                                className: "w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-primary",
                                children: i.jsx(MV, {
                                    size: 24
                                })
                            }), i.jsxs("div", {
                                children: [i.jsx("p", {
                                    className: "font-label font-bold text-base",
                                    children: "CARY G."
                                }), i.jsx("p", {
                                    className: "font-label text-sm opacity-60",
                                    children: "High School English Teacher"
                                })]
                            })]
                        })]
                    }), i.jsxs("div", {
                        className: "bg-surface-container-low p-10 rounded-2xl shadow-sm relative border border-outline-variant/10 md:mt-16",
                        children: [i.jsx(oK, {
                            className: "text-primary absolute -top-5 -left-3 bg-white rounded-full p-2",
                            size: 48
                        }), i.jsx("p", {
                            className: "font-body text-xl mb-8 leading-relaxed italic",
                            children: '"Riva, you continue to amaze me!!!"'
                        }), i.jsxs("div", {
                            className: "flex items-center gap-4",
                            children: [i.jsx("div", {
                                className: "w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-primary",
                                children: i.jsx(MV, {
                                    size: 24
                                })
                            }), i.jsxs("div", {
                                children: [i.jsx("p", {
                                    className: "font-label font-bold text-base",
                                    children: "Beth B."
                                }), i.jsx("p", {
                                    className: "font-label text-sm opacity-60",
                                    children: "The coolest aunt"
                                })]
                            })]
                        })]
                    })]
                })]
            })
        }), i.jsxs("section", {
            className: "py-32 bg-primary relative overflow-hidden",
            children: [i.jsx("div", {
                className: "absolute inset-0 opacity-10 paper-texture"
            }), i.jsxs("div", {
                className: "max-w-4xl mx-auto px-6 text-center relative z-10 text-on-primary",
                children: [i.jsx("h2", {
                    className: "font-headline text-5xl md:text-7xl mb-8 leading-tight",
                    children: "Bring Sophie's Story Home."
                }), i.jsx("p", {
                    className: "font-body text-2xl mb-12 opacity-90 max-w-2xl mx-auto",
                    children: "A perfect gift for birthdays, back-to-school season, or just because."
                }), i.jsx("a", {
                    href: "https://buy.stripe.com/00w4gAfecbNm6M48FU7kc00",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "bg-white text-primary px-12 py-6 rounded-md font-label font-extrabold text-xl shadow-2xl hover:bg-surface-container-low transition-all inline-block",
                    children: "Order Signed Copy →"
                }), i.jsxs("p", {
                    className: "text-on-primary/60 font-label text-sm uppercase tracking-widest mt-4",
                    children: ["Standard Edition · ", i.jsx("a", {
                        href: "https://www.amazon.com/dp/B0GWRTNDN6",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "underline hover:text-on-primary transition-colors",
                        children: "Available on Amazon"
                    })]
                })]
            })]
        })]
    })
}


function Rg({
    onAddToCart: p
}) {
    return i.jsxs("div", {
        className: "scrapbook-bg min-h-screen",
        children: [i.jsxs("section", {
            className: "max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center",
            children: [i.jsxs(TA.div, {
                initial: {
                    opacity: 0,
                    x: -30
                },
                animate: {
                    opacity: 1,
                    x: 0
                },
                className: "order-2 md:order-1",
                children: [i.jsx("span", {
                    className: "font-accent text-2xl text-primary block mb-4",
                    children: "Behind the pages..."
                }), i.jsx("h1", {
                    className: "font-headline text-5xl md:text-7xl font-bold leading-tight mb-6",
                    children: "The Storyteller Behind the Story"
                }), i.jsx("p", {
                    className: "text-xl text-on-surface-variant leading-relaxed max-w-xl font-body",
                    children: "I write for the quiet moments that shape us. As a parent, builder, and believer in what children can become, I am drawn to the small, almost invisible experiences that leave the deepest marks. This story is a reflection of that belief."
                })]
            }), i.jsxs(TA.div, {
                initial: {
                    opacity: 0,
                    x: 30
                },
                animate: {
                    opacity: 1,
                    x: 0
                },
                className: "order-1 md:order-2 relative",
                children: [i.jsxs("div", {
                    className: "polaroid-frame rotate-3 relative",
                    children: [i.jsx("img", {
                        alt: "Riva Kajangu",
                        className: "rounded-sm w-full",
                        src: _1
                    }), i.jsx("p", {
                        className: "font-accent text-center mt-4 text-xl text-on-surface-variant/70",
                        children: "Riva K. - author"
                    }), i.jsx("div", {
                        className: "absolute -bottom-10 -right-10 w-24 md:w-32 bg-white p-2 shadow-xl rotate-[-5deg] border border-outline-variant/20 z-20",
                        children: i.jsx("img", {
                            alt: "Book cover",
                            className: "w-full h-auto",
                            src: Uq
                        })
                    })]
                }), i.jsx(TA.div, {
                    initial: {
                        opacity: 0,
                        scale: .8
                    },
                    animate: {
                        opacity: 1,
                        scale: 1
                    },
                    transition: {
                        delay: .5
                    },
                    className: "absolute -bottom-10 -left-6 hidden lg:block rotate-[-5deg]",
                    children: i.jsxs("div", {
                        className: "polaroid-frame w-48 p-2 pb-8",
                        children: [i.jsx("img", {
                            alt: "Lila and Emery - Inspiration",
                            className: "w-full",
                            src: $1
                        }), i.jsx("p", {
                            className: "font-accent text-center mt-2 text-sm text-on-surface-variant/70",
                            children: "Lila & Emery - Inspiration"
                        })]
                    })
                })]
            })]
        }), i.jsx("section", {
            className: "py-24 relative overflow-hidden",
            children: i.jsxs("div", {
                className: "max-w-6xl mx-auto px-6 grid md:grid-cols-12 gap-12 items-center",
                children: [i.jsx("div", {
                    className: "md:col-span-5 relative",
                    children: i.jsxs(TA.div, {
                        whileHover: {
                            rotate: 0
                        },
                        className: "polaroid-frame -rotate-3 relative",
                        children: [i.jsx("img", {
                            alt: "Lila's acceptance of patience",
                            className: "aspect-square object-cover w-full",
                            src: Ag
                        }), i.jsx("p", {
                            className: "font-accent text-center mt-4 text-xl text-on-surface-variant/80",
                            children: "Lila's acceptance of patience"
                        })]
                    })
                }), i.jsxs("div", {
                    className: "md:col-span-7",
                    children: [i.jsx("h2", {
                        className: "font-headline text-4xl font-bold mb-8 italic",
                        children: "The Spark of Truth"
                    }), i.jsxs("div", {
                        className: "space-y-6 text-lg leading-relaxed text-on-surface-variant font-body",
                        children: [i.jsx("p", {
                            children: "She stands a little taller now. What once felt like being left behind has turned into understanding, patience, and quiet confidence. Her moment didn't pass her by, it was simply on its way."
                        }), i.jsx("p", {
                            children: "And in the waiting, she found something even more important, the strength to believe that her turn would come."
                        }), i.jsx("p", {
                            className: "font-accent text-2xl text-primary pt-4 italic",
                            children: `"I'll get on the bus when I'm a big kid." —Lila K.`
                        })]
                    })]
                })]
            })
        }), i.jsxs("section", {
            className: "max-w-3xl mx-auto px-6 py-16",
            children: [i.jsxs("div", {
                className: "text-center mb-10",
                children: [i.jsx("span", {
                    className: "font-label text-xs uppercase tracking-[0.2em] text-on-surface-variant/60",
                    children: "An Editorial Reflection"
                }), i.jsx("h2", {
                    className: "font-headline text-4xl italic mt-2",
                    children: "A Letter to Fellow Parents"
                })]
            }), i.jsxs("div", {
                className: "font-body text-xl leading-relaxed text-on-background mb-8",
                children: ["This book was born from love. Love for storytelling, love for the little moments that shape us, and most of all, love for my children. Bringing Sophie's world to life has been one of the greatest joys of my creative journey. To my kids, you are my everyday inspiration, my greatest motivation, and the reason I still believe in magic. I love you more than words or pictures could ever say.", i.jsx("p", {
                    className: "font-semibold mt-4",
                    children: "— Riva K."
                })]
            }), i.jsxs("div", {
                className: "my-10 bg-surface-container-low p-10 rounded-xl relative border border-outline-variant/10 shadow-sm",
                children: [i.jsx(oK, {
                    className: "absolute -top-4 -left-4 text-primary/20",
                    size: 48
                }), i.jsx("p", {
                    className: "font-headline italic text-2xl text-primary text-center leading-relaxed",
                    children: '"The world belongs to those who wait with a backpack ready."'
                })]
            })]
        }), i.jsx("section", {
            className: "py-16 overflow-hidden",
            children: i.jsxs("div", {
                className: "max-w-7xl mx-auto px-6",
                children: [i.jsxs("div", {
                    className: "text-center mb-12",
                    children: [i.jsx("h2", {
                        className: "font-headline text-4xl font-bold italic",
                        children: "The Journey to the Page"
                    }), i.jsx("p", {
                        className: "font-accent text-2xl text-primary mt-2",
                        children: "A visual timeline of words and wonder"
                    })]
                }), i.jsxs("div", {
                    className: "grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12",
                    children: [i.jsxs("div", {
                        className: "space-y-12",
                        children: [i.jsxs("div", {
                            className: "polaroid-frame rotate-[-4deg]",
                            children: [i.jsx("img", {
                                alt: "Baby author 1990",
                                src: pg,
                                className: "w-full"
                            }), i.jsx("p", {
                                className: "font-accent text-center mt-3 text-lg",
                                children: "Baby author 1990"
                            })]
                        }), i.jsxs("div", {
                            className: "polaroid-frame rotate-[3deg]",
                            children: [i.jsx("img", {
                                alt: "The brothers 1993",
                                src: cg,
                                className: "w-full"
                            }), i.jsx("p", {
                                className: "font-accent text-center mt-3 text-lg",
                                children: "The brothers 1993"
                            })]
                        }), i.jsxs("div", {
                            className: "polaroid-frame rotate-[-2deg]",
                            children: [i.jsx("img", {
                                alt: "Upside down adventures",
                                src: Sg,
                                className: "w-full"
                            }), i.jsx("p", {
                                className: "font-accent text-center mt-3 text-lg",
                                children: "Upside down adventures"
                            })]
                        })]
                    }), i.jsxs("div", {
                        className: "space-y-12 pt-16",
                        children: [i.jsxs("div", {
                            className: "polaroid-frame rotate-[2deg]",
                            children: [i.jsx("img", {
                                alt: "Sunday reflections",
                                src: Ug,
                                className: "w-full"
                            }), i.jsx("p", {
                                className: "font-accent text-center mt-3 text-lg",
                                children: "Sunday reflections"
                            })]
                        }), i.jsxs("div", {
                            className: "polaroid-frame rotate-[-2deg]",
                            children: [i.jsx("img", {
                                alt: "Emery 2019",
                                src: Kg,
                                className: "w-full"
                            }), i.jsx("p", {
                                className: "font-accent text-center mt-3 text-lg",
                                children: "Emery 2019"
                            })]
                        })]
                    }), i.jsxs("div", {
                        className: "space-y-20",
                        children: [i.jsxs("div", {
                            className: "polaroid-frame rotate-[-3deg]",
                            children: [i.jsx("img", {
                                alt: "Deep work",
                                src: lg,
                                className: "w-full"
                            }), i.jsx("p", {
                                className: "font-accent text-center mt-3 text-lg",
                                children: "Deep work"
                            })]
                        }), i.jsxs("div", {
                            className: "polaroid-frame rotate-[2deg]",
                            children: [i.jsx("img", {
                                alt: "Lila 2023",
                                src: ng,
                                className: "w-full"
                            }), i.jsx("p", {
                                className: "font-accent text-center mt-3 text-lg",
                                children: "Lila 2023"
                            })]
                        })]
                    }), i.jsxs("div", {
                        className: "space-y-12 pt-20",
                        children: [i.jsxs("div", {
                            className: "polaroid-frame rotate-[4deg]",
                            children: [i.jsx("img", {
                                alt: "A book in hand",
                                src: og,
                                className: "w-full"
                            }), i.jsx("p", {
                                className: "font-accent text-center mt-3 text-lg",
                                children: "A book in hand"
                            })]
                        }), i.jsxs("div", {
                            className: "polaroid-frame rotate-[-6deg]",
                            children: [i.jsx("img", {
                                alt: "Future author",
                                src: qg,
                                className: "w-full"
                            }), i.jsx("p", {
                                className: "font-accent text-center mt-3 text-lg",
                                children: "Future author"
                            })]
                        })]
                    })]
                })]
            })
        }), i.jsx("section", {
            className: "py-20",
            children: i.jsxs("div", {
                className: "max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16",
                children: [i.jsx("div", {
                    className: "w-full md:w-1/2",
                    children: i.jsxs("div", {
                        className: "grid grid-cols-2 gap-4",
                        children: [i.jsxs("div", {
                            className: "space-y-4",
                            children: [i.jsx("div", {
                                className: "polaroid-frame rotate-[-2deg]",
                                children: i.jsx("img", {
                                    alt: "Desk detail",
                                    className: "w-full",
                                    src: kg
                                })
                            }), i.jsx("div", {
                                className: "polaroid-frame rotate-[3deg]",
                                children: i.jsx("img", {
                                    alt: "Writing hand 2020",
                                    className: "w-full",
                                    src: eg
                                })
                            })]
                        }), i.jsxs("div", {
                            className: "space-y-4 pt-8",
                            children: [i.jsx("div", {
                                className: "polaroid-frame rotate-[2deg]",
                                children: i.jsx("img", {
                                    alt: "Write on",
                                    className: "w-full",
                                    src: ig
                                })
                            }), i.jsx("div", {
                                className: "polaroid-frame rotate-[-4deg]",
                                children: i.jsx("img", {
                                    alt: "Working on the book",
                                    className: "w-full",
                                    src: jg
                                })
                            })]
                        })]
                    })
                }), i.jsxs("div", {
                    className: "w-full md:w-1/2",
                    children: [i.jsx("h3", {
                        className: "font-headline text-4xl font-bold mb-6 italic",
                        children: "Where the Words Bloom"
                    }), i.jsx("p", {
                        className: "text-lg text-on-surface-variant leading-relaxed mb-8 font-body",
                        children: "Sophie's story was written everywhere and anywhere over eight months. At the desk, on a notepad, in the notes app at 2am, on the back of whatever paper was closest. No moment was too small and no surface was off limits. When the words came, they came."
                    })]
                })]
            })
        }), i.jsx("section", {
            className: "max-w-4xl mx-auto px-6 py-24 text-center",
            children: i.jsxs("div", {
                className: "bg-surface-container-high/40 p-16 rounded-[2rem] border border-outline-variant/30 relative backdrop-blur-sm shadow-inner",
                children: [i.jsx("div", {
                    className: "absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-background px-6 py-2 border border-outline-variant/20 rounded-full",
                    children: i.jsx(du, {
                        className: "text-primary",
                        size: 32
                    })
                }), i.jsx("h2", {
                    className: "font-headline italic text-5xl text-on-background mb-4",
                    children: "Bring the story home"
                }), i.jsx("p", {
                    className: "text-xl text-on-surface-variant mb-10 max-w-lg mx-auto font-body",
                    children: 'Share the magic of "(Almost)" moments with your little ones tonight.'
                }), i.jsx("a", {
                    href: "https://buy.stripe.com/00w4gAfecbNm6M48FU7kc00",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "bg-primary hover:bg-fox-orange text-white px-10 py-4 rounded-xl font-label font-bold text-lg shadow-lg transition-all inline-block",
                    children: "Order Signed Copy →"
                }), i.jsxs("p", {
                    className: "text-on-surface-variant/60 font-label text-xs uppercase tracking-widest mt-2",
                    children: ["Standard Edition · ", i.jsx("a", {
                        href: "https://www.amazon.com/dp/B0GWRTNDN6",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "underline hover:text-on-surface-variant transition-colors",
                        children: "Available on Amazon"
                    })]
                })]
            })
        })]
    })
}


function Og() {
    return i.jsxs("div", {
        className: "scrapbook-bg min-h-screen",
        children: [i.jsxs("section", {
            className: "relative min-h-[60vh] flex items-center justify-center px-6 overflow-hidden",
            children: [i.jsx("div", {
                className: "absolute -top-24 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-[100px]"
            }), i.jsx("div", {
                className: "absolute -bottom-24 -right-24 w-96 h-96 bg-secondary-container/20 rounded-full blur-[100px]"
            }), i.jsxs(TA.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                className: "relative z-10 max-w-4xl text-center bg-white/10 backdrop-blur-sm p-8 rounded-xl",
                children: [i.jsx("h1", {
                    className: "font-headline italic text-5xl md:text-7xl text-primary leading-tight mb-8",
                    children: "Art that breathes life into childhood memories."
                }), i.jsxs("div", {
                    className: "flex justify-center items-center gap-4",
                    children: [i.jsx("span", {
                        className: "h-px w-12 bg-outline-variant"
                    }), i.jsx("p", {
                        className: "font-accent text-3xl text-on-surface-variant",
                        children: "A visual journey through Sophie's world"
                    }), i.jsx("span", {
                        className: "h-px w-12 bg-outline-variant"
                    })]
                })]
            })]
        }), i.jsx("section", {
            className: "max-w-7xl mx-auto px-6 py-24",
            children: i.jsxs("div", {
                className: "grid md:grid-cols-2 gap-16 items-center",
                children: [i.jsx(TA.div, {
                    initial: {
                        opacity: 0,
                        x: -30
                    },
                    whileInView: {
                        opacity: 1,
                        x: 0
                    },
                    viewport: {
                        once: !0
                    },
                    className: "relative",
                    children: i.jsxs("div", {
                        className: "polaroid-frame rotate-[-1deg] p-2 shadow-xl",
                        children: [i.jsx("img", {
                            alt: "Portrait of Marta Dorado",
                            className: "w-full aspect-square object-cover border-4 border-white",
                            src: tg
                        }), i.jsx("p", {
                            className: "font-accent text-xl mt-4 text-center text-on-surface-variant",
                            children: "Marta Dorado"
                        })]
                    })
                }), i.jsxs(TA.div, {
                    initial: {
                        opacity: 0,
                        x: 30
                    },
                    whileInView: {
                        opacity: 1,
                        x: 0
                    },
                    viewport: {
                        once: !0
                    },
                    className: "space-y-6 bg-surface-bright/90 p-8 rounded-xl shadow-sm",
                    children: [i.jsx("span", {
                        className: "font-label uppercase tracking-widest text-fox-orange text-sm font-semibold",
                        children: "The Artist"
                    }), i.jsx("h2", {
                        className: "font-headline text-4xl text-on-background",
                        children: "A Brush with Gentle Magic"
                    }), i.jsxs("div", {
                        className: "text-lg leading-relaxed text-on-surface-variant font-body",
                        children: [i.jsx("p", {
                            className: "mb-4 italic",
                            children: "Marta Dorado is an illustrator based in Asturias, Spain. With a background in graphic design, she now works full-time on her true passion: illustrating books. She is a lover of art, nature, and her family."
                        }), i.jsx("p", {
                            className: "italic",
                            children: "Her childhood, surrounded by nature and close to the sea, strongly influences Marta's work. She's also inspired by music (classic and folk), beauty, and magic."
                        })]
                    })]
                })]
            })
        }), i.jsx("section", {
            className: "bg-surface-container-low/50 py-32 px-6",
            children: i.jsxs("div", {
                className: "max-w-7xl mx-auto",
                children: [i.jsxs("div", {
                    className: "text-center mb-20 space-y-4",
                    children: [i.jsx("h2", {
                        className: "font-headline text-5xl text-on-background",
                        children: "The Illustrations"
                    }), i.jsx("p", {
                        className: "font-body text-on-surface-variant",
                        children: "Interior spreads and character moments"
                    })]
                }), i.jsxs("div", {
                    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16",
                    children: [i.jsxs(TA.div, {
                        initial: {
                            opacity: 0,
                            y: 20
                        },
                        whileInView: {
                            opacity: 1,
                            y: 0
                        },
                        viewport: {
                            once: !0
                        },
                        className: "flex flex-col items-center group",
                        children: [i.jsx("div", {
                            className: "relative bg-surface-bright shadow-lg polaroid-frame transition-all duration-500 hover:-translate-y-4 hover:rotate-2 p-2",
                            children: i.jsx("img", {
                                alt: "Sophie and Neo heading to school",
                                className: "w-full aspect-[4/5] object-cover border-4 border-white",
                                src: E1
                            })
                        }), i.jsx("p", {
                            className: "font-accent text-2xl mt-6 text-primary group-hover:scale-110 transition-transform",
                            children: "The emotion captured well."
                        })]
                    }), i.jsxs(TA.div, {
                        initial: {
                            opacity: 0,
                            y: 20
                        },
                        whileInView: {
                            opacity: 1,
                            y: 0
                        },
                        viewport: {
                            once: !0
                        },
                        className: "flex flex-col items-center group md:mt-24",
                        children: [i.jsx("div", {
                            className: "relative bg-surface-bright shadow-lg polaroid-frame transition-all duration-500 hover:-translate-y-4 hover:-rotate-1 p-2",
                            children: i.jsx("img", {
                                alt: "Sophie drawing happily",
                                className: "w-full aspect-[4/5] object-cover border-4 border-white",
                                src: Y1
                            })
                        }), i.jsx("p", {
                            className: "font-accent text-2xl mt-6 text-primary group-hover:scale-110 transition-transform",
                            children: "Just like my baby"
                        })]
                    }), i.jsxs(TA.div, {
                        initial: {
                            opacity: 0,
                            y: 20
                        },
                        whileInView: {
                            opacity: 1,
                            y: 0
                        },
                        viewport: {
                            once: !0
                        },
                        className: "flex flex-col items-center group",
                        children: [i.jsx("div", {
                            className: "relative bg-surface-bright shadow-lg polaroid-frame transition-all duration-500 hover:-translate-y-4 hover:rotate-1 p-2",
                            children: i.jsx("img", {
                                alt: "Sophie character poses",
                                className: "w-full aspect-[4/5] object-cover border-4 border-white",
                                src: D1
                            })
                        }), i.jsx("p", {
                            className: "font-accent text-2xl mt-6 text-primary group-hover:scale-110 transition-transform",
                            children: "Early character sketches"
                        })]
                    }), i.jsxs(TA.div, {
                        initial: {
                            opacity: 0,
                            y: 20
                        },
                        whileInView: {
                            opacity: 1,
                            y: 0
                        },
                        viewport: {
                            once: !0
                        },
                        className: "lg:col-span-2 flex flex-col items-center group",
                        children: [i.jsx("div", {
                            className: "relative bg-surface-bright shadow-lg polaroid-frame transition-all duration-500 hover:-translate-y-4 p-2",
                            children: i.jsx("img", {
                                alt: "Interior spread",
                                className: "w-full aspect-[21/9] object-cover border-4 border-white",
                                src: z1
                            })
                        }), i.jsx("p", {
                            className: "font-accent text-2xl mt-6 text-primary group-hover:scale-110 transition-transform",
                            children: "The interplay of words and art"
                        })]
                    })]
                })]
            })
        }), i.jsx("section", {
            className: "max-w-4xl mx-auto px-6 py-32 text-center",
            children: i.jsxs(TA.div, {
                initial: {
                    opacity: 0,
                    scale: .95
                },
                whileInView: {
                    opacity: 1,
                    scale: 1
                },
                viewport: {
                    once: !0
                },
                className: "bg-surface-bright p-12 rotate-[0.5deg] shadow-2xl border border-outline-variant/10 relative",
                children: [i.jsx(oK, {
                    className: "text-secondary absolute top-6 left-6 opacity-20",
                    size: 48
                }), i.jsx("h3", {
                    className: "font-accent text-4xl text-primary mb-6",
                    children: "A Note from Sophie"
                }), i.jsx("p", {
                    className: "font-body text-xl text-on-surface italic leading-relaxed",
                    children: `"Marta says she uses 'fox-fire' orange for my hair and 'morning-mist' white for Neo's paws. I think she just uses a lot of magic and a little bit of sunshine from the window."`
                })]
            })
        }), i.jsxs("section", {
            className: "py-24 bg-primary relative overflow-hidden",
            children: [i.jsx("div", {
                className: "absolute inset-0 opacity-10 paper-texture"
            }), i.jsxs("div", {
                className: "max-w-4xl mx-auto px-6 text-center relative z-10 text-on-primary",
                children: [i.jsx(Sq, {
                    className: "mx-auto mb-8 opacity-50",
                    size: 64
                }), i.jsx("h2", {
                    className: "font-headline text-5xl md:text-7xl mb-8 italic",
                    children: "Own Every Page."
                }), i.jsx("p", {
                    className: "font-body text-2xl mb-12 opacity-90 max-w-2xl mx-auto",
                    children: "Marta's illustrations come to life in the signed hardcover, shipped directly from Riva. Also available in paperback on Amazon."
                }), i.jsx("a", {
                    href: "https://buy.stripe.com/00w4gAfecbNm6M48FU7kc00",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "bg-white text-primary px-12 py-6 rounded-md font-label font-extrabold text-xl shadow-2xl hover:bg-surface-container-low transition-all inline-block",
                    children: "Order Signed Copy →"
                }), i.jsxs("p", {
                    className: "text-on-primary/60 font-label text-sm uppercase tracking-widest mt-4",
                    children: ["Standard Edition · ", i.jsx("a", {
                        href: "https://www.amazon.com/dp/B0GWRTNDN6",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "underline hover:text-on-primary transition-colors",
                        children: "Available on Amazon"
                    })]
                })]
            })]
        })]
    })
}


function Hg({
    onAddToCart: p
}) {
    const [S, l] = w.useState("standard"), o = {
        standard: {
            name: "Standard Paperback",
            price: "$19.99",
            cta: "Available on Amazon",
            url: "https://www.amazon.com/dp/B0GWRTNDN6"
        },
        signed: {
            name: "Signed First Edition",
            price: "$27.99",
            cta: "Order Signed Copy",
            url: "https://buy.stripe.com/00w4gAfecbNm6M48FU7kc00"
        }
    };
    return i.jsx("div", {
        className: "min-h-screen bg-background",
        children: i.jsxs("main", {
            className: "pt-24 pb-32",
            children: [i.jsxs("section", {
                className: "max-w-7xl mx-auto px-6 py-12 md:py-20 grid md:grid-cols-2 gap-16 items-center",
                children: [i.jsxs(TA.div, {
                    initial: {
                        opacity: 0,
                        x: -20
                    },
                    whileInView: {
                        opacity: 1,
                        x: 0
                    },
                    viewport: {
                        once: !0
                    },
                    className: "relative group",
                    children: [i.jsx("div", {
                        className: "absolute -inset-4 bg-surface-container-low rounded-xl -rotate-2 transition-transform group-hover:rotate-0 duration-500"
                    }), i.jsx("div", {
                        className: "relative overflow-hidden rounded-lg shadow-2xl ring-1 ring-black/5",
                        children: i.jsx("img", {
                            alt: "Sophie's Big Day Book Cover",
                            className: "w-full h-auto transform transition-transform duration-700 group-hover:scale-105",
                            src: Uq
                        })
                    }), i.jsx(TA.div, {
                        initial: {
                            opacity: 0,
                            rotate: 10,
                            y: 20
                        },
                        whileInView: {
                            opacity: 1,
                            rotate: 3,
                            y: 0
                        },
                        viewport: {
                            once: !0
                        },
                        transition: {
                            delay: .4
                        },
                        className: "absolute -bottom-6 -right-2 md:-right-8 bg-[#FDF9F2] p-5 rounded-lg shadow-xl max-w-[220px] border border-outline-variant/30 z-10",
                        children: i.jsx("p", {
                            className: "font-accent text-xl text-primary leading-tight",
                            children: `"A keepsake for every little dreamer's shelf."`
                        })
                    })]
                }), i.jsxs(TA.div, {
                    initial: {
                        opacity: 0,
                        x: 20
                    },
                    whileInView: {
                        opacity: 1,
                        x: 0
                    },
                    viewport: {
                        once: !0
                    },
                    className: "space-y-8",
                    children: [i.jsxs("div", {
                        className: "space-y-4",
                        children: [i.jsx("span", {
                            className: "font-label text-sm tracking-[0.2em] uppercase text-primary font-bold",
                            children: "New Release"
                        }), i.jsx("h1", {
                            className: "font-headline text-5xl md:text-6xl text-on-background leading-tight",
                            children: "Sophie's Big Day (Almost)"
                        }), i.jsx("p", {
                            className: "text-xl italic text-on-surface-variant font-headline",
                            children: "A story of sibling bonds, growing up just a little too fast, and the magic of 'almost' moments."
                        }), i.jsx("p", {
                            className: "font-label text-xs text-on-surface-variant/60 uppercase tracking-widest",
                            children: "Written by Riva Kajangu · Illustrated by Marta Dorado"
                        })]
                    }), i.jsx("div", {
                        className: "flex items-baseline space-x-4",
                        children: i.jsx("span", {
                            className: "text-4xl font-headline text-primary",
                            children: o[S].price
                        })
                    }), i.jsxs("div", {
                        className: "flex flex-wrap gap-3 pt-2",
                        children: [i.jsxs("div", {
                            className: "flex items-center gap-2 bg-secondary-container/30 px-4 py-1.5 rounded-full",
                            children: [i.jsx(CV, {
                                size: 14
                            }), i.jsx("span", {
                                className: "font-label text-xs font-semibold",
                                children: "Hardcover & Paperback"
                            })]
                        }), i.jsxs("div", {
                            className: "flex items-center gap-2 bg-secondary-container/30 px-4 py-1.5 rounded-full",
                            children: [i.jsx(T1, {
                                size: 14
                            }), i.jsx("span", {
                                className: "font-label text-xs font-semibold",
                                children: "Premium Paper"
                            })]
                        }), i.jsxs("div", {
                            className: "flex items-center gap-2 bg-secondary-container/30 px-4 py-1.5 rounded-full",
                            children: [i.jsx(GV, {
                                size: 14
                            }), i.jsx("span", {
                                className: "font-label text-xs font-semibold",
                                children: "Ages 3-7"
                            })]
                        })]
                    }), i.jsxs("div", {
                        className: "space-y-4 pt-6",
                        children: [i.jsx("h3", {
                            className: "font-label text-xs tracking-[0.1em] uppercase text-on-surface-variant font-bold",
                            children: "Choose Your Edition"
                        }), i.jsx("div", {
                            className: "space-y-3",
                            children: ["standard", "signed"].map(e => i.jsxs("label", {
                                onClick: () => l(e),
                                className: `flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer transition-all ${S===e?"border-primary bg-primary/5":"border-outline-variant/30 hover:border-primary/50"}`,
                                children: [i.jsxs("div", {
                                    className: "flex items-center space-x-3",
                                    children: [i.jsx("div", {
                                        className: `w-5 h-5 rounded-full border-2 flex items-center justify-center bg-white ${S===e?"border-primary":"border-outline-variant"}`,
                                        children: S === e && i.jsx("div", {
                                            className: "w-2.5 h-2.5 rounded-full bg-primary"
                                        })
                                    }), i.jsxs("div", {
                                        children: [i.jsx("span", {
                                            className: `font-headline text-lg ${S===e?"text-primary":"text-on-background"}`,
                                            children: o[e].name
                                        }), i.jsx("p", {
                                            className: "text-xs text-on-surface-variant/60 font-label mt-0.5",
                                            children: e === "standard" ? "Via Amazon" : "Direct from Riva · Limited"
                                        })]
                                    })]
                                }), i.jsx("span", {
                                    className: `font-label font-bold text-sm ${S===e?"text-primary":"text-on-surface-variant"}`,
                                    children: o[e].price
                                })]
                            }, e))
                        })]
                    }), i.jsx("div", {
                        className: "flex flex-col sm:flex-row gap-4 pt-6",
                        children: o[S].url ? i.jsxs("a", {
                            href: o[S].url,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "bg-primary hover:bg-fox-orange text-on-primary px-10 py-4 rounded-xl font-label font-bold text-lg shadow-lg transition-all active:scale-95 flex-1 sm:flex-none text-center",
                            children: [o[S].cta, " →"]
                        }) : i.jsx("div", {
                            className: "bg-on-surface-variant/20 text-on-surface-variant/50 px-10 py-4 rounded-xl font-label font-bold text-lg flex-1 sm:flex-none text-center cursor-not-allowed",
                            children: o[S].cta
                        })
                    }), i.jsx("p", {
                        className: "text-sm font-body text-on-surface-variant/70 pt-2",
                        children: S === "signed" ? "You will be charged now. Riva will sign and ship your copy within a few days." : "The paperback edition ships from Amazon. Prefer a signed hardcover? Order one directly from Riva."
                    })]
                })]
            }), i.jsx("section", {
                className: "py-24 max-w-5xl mx-auto px-6",
                children: i.jsxs("div", {
                    className: "grid md:grid-cols-2 gap-16 items-center",
                    children: [i.jsxs(TA.div, {
                        initial: {
                            opacity: 0,
                            scale: .9
                        },
                        whileInView: {
                            opacity: 1,
                            scale: 1
                        },
                        viewport: {
                            once: !0
                        },
                        className: "order-2 md:order-1 relative",
                        children: [i.jsx("div", {
                            className: "relative aspect-square rounded-2xl overflow-hidden border-[12px] border-surface-container-high shadow-2xl",
                            children: i.jsx("img", {
                                alt: "Lila and Emery 2025",
                                className: "w-full h-full object-cover",
                                src: ag
                            })
                        }), i.jsx(TA.div, {
                            initial: {
                                opacity: 0,
                                rotate: 5,
                                x: -20
                            },
                            whileInView: {
                                opacity: 1,
                                rotate: -4,
                                x: 0
                            },
                            viewport: {
                                once: !0
                            },
                            transition: {
                                delay: .3
                            },
                            className: "absolute -bottom-8 -left-6 bg-[#FDF9F2] p-5 shadow-2xl border border-outline-variant/10",
                            children: i.jsx("p", {
                                className: "font-accent text-xl leading-snug",
                                children: '"Emery & Lila 2025"'
                            })
                        })]
                    }), i.jsxs(TA.div, {
                        initial: {
                            opacity: 0,
                            y: 20
                        },
                        whileInView: {
                            opacity: 1,
                            y: 0
                        },
                        viewport: {
                            once: !0
                        },
                        className: "order-1 md:order-2 space-y-6",
                        children: [i.jsx("h2", {
                            className: "font-headline text-4xl text-on-background leading-tight",
                            children: "A Story Born from Love"
                        }), i.jsx("p", {
                            className: "font-body text-lg text-on-surface-variant leading-relaxed",
                            children: `I wrote this book for the ones who are almost ready, always ready, and everything in between. For my children, whose curiosity I intend to follow, protect, and celebrate for the rest of my life. Every "almost" you have, I'll be right there.`
                        }), i.jsxs("div", {
                            className: "pt-4 flex items-center space-x-3",
                            children: [i.jsx(sV, {
                                className: "text-primary fill-primary",
                                size: 24
                            }), i.jsx("p", {
                                className: "font-accent text-2xl text-primary",
                                children: "Made with heart & soul"
                            })]
                        })]
                    })]
                })
            }), i.jsx("section", {
                className: "max-w-7xl mx-auto px-6 py-16 border-t border-outline-variant/20",
                children: i.jsx("div", {
                    className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 md:gap-8",
                    children: [{
                        icon: du,
                        title: "Full Color Illustrations",
                        subtitle: "300 DPI Professional Print"
                    }, {
                        icon: GV,
                        title: "Ages 3 to 7",
                        subtitle: "Perfect for Early Readers"
                    }, {
                        icon: sV,
                        title: "Independently Published",
                        subtitle: "Written & Created with Love",
                        fill: !0
                    }, {
                        icon: CV,
                        title: "Two Editions",
                        subtitle: "Signed Hardcover or Paperback"
                    }].map((e, k) => i.jsxs(TA.div, {
                        initial: {
                            opacity: 0,
                            y: 20
                        },
                        whileInView: {
                            opacity: 1,
                            y: 0
                        },
                        viewport: {
                            once: !0
                        },
                        transition: {
                            delay: k * .1
                        },
                        className: "flex flex-col items-center text-center space-y-4 group",
                        children: [i.jsx("div", {
                            className: "w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center transition-transform group-hover:scale-110 duration-300",
                            children: i.jsx(e.icon, {
                                className: `text-primary ${e.fill?"fill-primary":""}`,
                                size: 32
                            })
                        }), i.jsxs("div", {
                            className: "space-y-1",
                            children: [i.jsx("h4", {
                                className: "font-headline font-bold text-sm uppercase tracking-widest text-on-background",
                                children: e.title
                            }), i.jsx("p", {
                                className: "text-xs italic text-on-surface-variant font-body",
                                children: e.subtitle
                            })]
                        })]
                    }, k))
                })
            })]
        })
    })
}


function Jg() {
    return i.jsx("div", {
        className: "min-h-screen bg-background",
        children: i.jsxs("div", {
            className: "max-w-3xl mx-auto px-6 py-24",
            children: [i.jsxs("div", {
                className: "mb-12",
                children: [i.jsx("span", {
                    className: "font-label text-xs uppercase tracking-[0.2em] text-primary",
                    children: "Legal"
                }), i.jsx("h1", {
                    className: "font-headline text-5xl mt-2 mb-4",
                    children: "Privacy Policy"
                }), i.jsx("p", {
                    className: "font-body text-on-surface-variant",
                    children: "Last updated: April 2026"
                })]
            }), i.jsxs("div", {
                className: "space-y-10 font-body text-lg text-on-background leading-relaxed",
                children: [i.jsxs("section", {
                    children: [i.jsx("h2", {
                        className: "font-headline text-2xl mb-3",
                        children: "Who We Are"
                    }), i.jsxs("p", {
                        children: ["This website is operated by Riva Kajangu, the author and self-publisher of ", i.jsx("em", {
                            children: "Sophie's Big Day (Almost)"
                        }), ". We are based in Lawrenceville, Georgia, USA. If you have any questions about this policy, you can reach us through our ", i.jsx("a", {
                            href: "https://docs.google.com/forms/d/e/1FAIpQLSdReOfsOXt_ybxQxaHUmmtzsVG7gRH0uwkG31gIRBzDKQp5Hw/viewform",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "text-primary underline",
                            children: "contact form"
                        }), "."]
                    })]
                }), i.jsxs("section", {
                    children: [i.jsx("h2", {
                        className: "font-headline text-2xl mb-3",
                        children: "What Information We Collect"
                    }), i.jsx("p", {
                        className: "mb-3",
                        children: "We collect information in two ways:"
                    }), i.jsxs("p", {
                        children: [i.jsx("strong", {
                            children: "Contact form responses."
                        }), " When you submit a message through our contact form (powered by Google Forms), your name, email address, and message are collected and stored in Google's systems. Please review ", i.jsx("a", {
                            href: "https://policies.google.com/privacy",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "text-primary underline",
                            children: "Google's Privacy Policy"
                        }), " for details on how they handle that data."]
                    })]
                }), i.jsxs("section", {
                    children: [i.jsx("h2", {
                        className: "font-headline text-2xl mb-3",
                        children: "Analytics"
                    }), i.jsxs("p", {
                        children: ["This site uses Google Analytics to understand how visitors interact with our pages. Google Analytics collects anonymous data such as pages visited, time spent on the site, and general geographic location. It does not collect personally identifiable information. You can opt out of Google Analytics tracking by using the ", i.jsx("a", {
                            href: "https://tools.google.com/dlpage/gaoptout",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "text-primary underline",
                            children: "Google Analytics opt-out browser add-on"
                        }), "."]
                    })]
                }), i.jsxs("section", {
                    children: [i.jsx("h2", {
                        className: "font-headline text-2xl mb-3",
                        children: "Cookies"
                    }), i.jsx("p", {
                        children: "Google Analytics uses cookies to distinguish users and sessions. These are small files stored on your device. By continuing to use this site, you consent to the use of these cookies. You can clear or block cookies through your browser settings at any time."
                    })]
                }), i.jsxs("section", {
                    children: [i.jsx("h2", {
                        className: "font-headline text-2xl mb-3",
                        children: "How We Use Your Information"
                    }), i.jsx("p", {
                        children: "We use the information we collect to respond to messages you send us through our contact form, and to improve the site experience based on anonymous analytics data. We do not use your information for advertising, we do not sell your data, and we do not share it with anyone outside of the services described above."
                    })]
                }), i.jsxs("section", {
                    children: [i.jsx("h2", {
                        className: "font-headline text-2xl mb-3",
                        children: "Third-Party Services"
                    }), i.jsx("p", {
                        children: "This site uses the following third-party services, each with their own privacy policies: Google Analytics (site analytics), Google Forms (contact form). We encourage you to review their policies independently."
                    })]
                }), i.jsxs("section", {
                    children: [i.jsx("h2", {
                        className: "font-headline text-2xl mb-3",
                        children: "Your Rights"
                    }), i.jsxs("p", {
                        children: ["If you are based in California or the European Union, you may have additional rights regarding your personal data, including the right to access, correct, or delete information we hold about you. To make any such request, please contact us through our ", i.jsx("a", {
                            href: "https://docs.google.com/forms/d/e/1FAIpQLSdReOfsOXt_ybxQxaHUmmtzsVG7gRH0uwkG31gIRBzDKQp5Hw/viewform",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "text-primary underline",
                            children: "contact form"
                        }), " and we will respond within 30 days."]
                    })]
                }), i.jsxs("section", {
                    children: [i.jsx("h2", {
                        className: "font-headline text-2xl mb-3",
                        children: "Children's Privacy"
                    }), i.jsx("p", {
                        children: "Although this book is written for children, this website is not directed at children under the age of 13. We do not knowingly collect personal information from children. If you believe a child has submitted personal information to us, please contact us and we will delete it promptly."
                    })]
                }), i.jsxs("section", {
                    children: [i.jsx("h2", {
                        className: "font-headline text-2xl mb-3",
                        children: "Changes to This Policy"
                    }), i.jsx("p", {
                        children: "We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated date at the top. Continued use of the site after changes are posted constitutes your acceptance of the revised policy."
                    })]
                }), i.jsxs("section", {
                    children: [i.jsx("h2", {
                        className: "font-headline text-2xl mb-3",
                        children: "Contact"
                    }), i.jsxs("p", {
                        children: ["For any privacy-related questions or requests, please reach us through our ", i.jsx("a", {
                            href: "https://docs.google.com/forms/d/e/1FAIpQLSdReOfsOXt_ybxQxaHUmmtzsVG7gRH0uwkG31gIRBzDKQp5Hw/viewform",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "text-primary underline",
                            children: "contact form"
                        }), "."]
                    })]
                })]
            }), i.jsx("div", {
                className: "mt-16 pt-8 border-t border-outline-variant/20",
                children: i.jsx("p", {
                    className: "font-label text-xs tracking-[0.2em] uppercase text-on-background/50 text-center",
                    children: "© 2026 Riva Kajangu. All rights reserved."
                })
            })]
        })
    })
}

export default Vg;
