"use client";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type CType = "pleated" | "sheer" | "double" | "roman" | "roller" | "venetian";

// ── Slides that auto-cycle (edit names / colours freely) ──
const slides: { type: CType; name: string; tag: string; color: string }[] = [
    { type: "pleated", name: "Velvet Drapes", tag: "Luxury · Light-blocking", color: "#7a2434" },
    { type: "double", name: "Day & Night", tag: "Sheer + Drape", color: "#6f8767" },
    { type: "roman", name: "Roman Blind", tag: "Tailored · Modern", color: "#223350" },
    { type: "sheer", name: "Sheer Linen", tag: "Soft · Airy", color: "#c2aa80" },
    { type: "venetian", name: "Venetian Blind", tag: "Adjustable light", color: "#3a3a3f" },
    { type: "roller", name: "Roller Blind", tag: "Clean · Minimal", color: "#b9874f" },
];

const DURATION = 5000; // ms each slide stays
const spring = { type: "spring", stiffness: 90, damping: 18 } as const;

function Panel({ side, scale, color, opacity = 1 }: {
    side: "left" | "right"; scale: number; color: string; opacity?: number;
}) {
    return (
        <motion.div
            className={`studio-panel ${side} fabric`}
            style={{ backgroundColor: color, transformOrigin: `${side} center`, opacity }}
            animate={{ scaleX: scale }}
            transition={spring}
        />
    );
}

export default function HeroShowcase() {
    const [idx, setIdx] = useState(0);
    const [open, setOpen] = useState(0.05);   // 0 = closed, 1 = open
    const [hover, setHover] = useState(false);
    const [touched, setTouched] = useState(false);
    const first = useRef(true);
    const winRef = useRef<HTMLDivElement>(null);
    const s = slides[idx];

    // 3D tilt following the mouse
    const mx = useMotionValue(0.5);
    const my = useMotionValue(0.5);
    const rotateY = useSpring(useTransform(mx, [0, 1], [-9, 9]), { stiffness: 150, damping: 18 });
    const rotateX = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 150, damping: 18 });

    // Auto-advance (paused while hovering)
    useEffect(() => {
        if (hover) return;
        const t = setTimeout(() => setIdx((i) => (i + 1) % slides.length), DURATION);
        return () => clearTimeout(t);
    }, [idx, hover]);

    // Every slide: curtain closes, then opens (first one waits for the intro curtain)
    useEffect(() => {
        setOpen(0.05);
        const t = setTimeout(() => setOpen(0.55), first.current ? 3700 : 750);
        first.current = false;
        return () => clearTimeout(t);
    }, [idx]);

    const onMove = (e: React.MouseEvent) => {
        const r = winRef.current!.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        mx.set(x); my.set(y);
        setOpen(Math.min(1, Math.max(0, x)) * 0.95 + 0.03); // mouse X controls openness
        setTouched(true);
    };
    const onLeave = () => { mx.set(0.5); my.set(0.5); setHover(false); setOpen(0.55); };

    // ── Draw the selected curtain type ──
    const sideScale = 1 - open * 0.82;
    const blindH = 100 - open * 80;
    const isBlind = ["roman", "roller", "venetian"].includes(s.type);

    const render = () => {
        switch (s.type) {
            case "pleated":
                return (<><Panel side="left" scale={sideScale} color={s.color} /><Panel side="right" scale={sideScale} color={s.color} /></>);
            case "sheer":
                return (<><Panel side="left" scale={sideScale} color={s.color} opacity={0.55} /><Panel side="right" scale={sideScale} color={s.color} opacity={0.55} /></>);
            case "double":
                return (<>
                    <Panel side="left" scale={1 - open * 0.2} color="#f4efe6" opacity={0.5} />
                    <Panel side="right" scale={1 - open * 0.2} color="#f4efe6" opacity={0.5} />
                    <Panel side="left" scale={sideScale} color={s.color} />
                    <Panel side="right" scale={sideScale} color={s.color} />
                </>);
            case "roman":
                return (
                    <motion.div className="blind roman" style={{ backgroundColor: s.color }} animate={{ height: `${blindH}%` }} transition={spring}>
                        <div className="roman-folds" /><div className="blind-bar" />
                    </motion.div>
                );
            case "roller":
                return (
                    <motion.div className="blind roller" style={{ backgroundColor: s.color }} animate={{ height: `${blindH}%` }} transition={spring}>
                        <div className="blind-bar" />
                    </motion.div>
                );
            case "venetian":
                return (
                    <div className="slats">
                        {Array.from({ length: 14 }).map((_, i) => (
                            <motion.div key={i} className="slat" style={{ backgroundColor: s.color }}
                                animate={{ scaleY: 1 - open * 0.88 }} transition={{ ...spring, delay: i * 0.015 }} />
                        ))}
                    </div>
                );
        }
    };

    return (
        <motion.div
            className="hs"
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, delay: 3, ease: [0.22, 1, 0.36, 1] }}
        >
            {/* Window */}
            <motion.div
                ref={winRef}
                className="hs-window"
                style={{ rotateX, rotateY, transformPerspective: 1000 }}
                onMouseEnter={() => setHover(true)}
                onMouseMove={onMove}
                onMouseLeave={onLeave}
            >
                <div className="sky">
                    <motion.div className="sun" animate={{ opacity: 0.35 + open * 0.65, scale: 0.9 + open * 0.3 }} />
                    <div className="hill h1" />
                    <div className="hill h2" />
                </div>
                <div className="mullion v" />
                <div className="mullion h" />

                {/* Fades while the slide changes */}
                <AnimatePresence mode="wait">
                    <motion.div key={idx} className="stage"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                        {render()}
                    </motion.div>
                </AnimatePresence>

                {isBlind ? <div className="headrail" /> : (<><div className="studio-rod" /><div className="rings small" /></>)}

                <AnimatePresence>
                    {!touched && (
                        <motion.div className="hs-hint" exit={{ opacity: 0 }} animate={{ x: [-8, 8, -8] }}
                            transition={{ x: { repeat: Infinity, duration: 2.4 } }}>
                            ← move to open →
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>

            {/* Floating chip: current style name */}
            <div className="hs-chip name">
                <AnimatePresence mode="wait">
                    <motion.div key={idx} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}>
                        <span className="hs-dot" style={{ background: s.color }} />
                        <strong>{s.name}</strong>
                        <small>{s.tag}</small>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Floating chip: rating */}
            <motion.div className="hs-chip rate" animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}>
                <span className="stars">★★★★★</span>
                <strong>4.9</strong>
                <small>800+ happy homes</small>
            </motion.div>

            {/* Story-style progress bars (click to jump) */}
            <div className="hs-bars">
                {slides.map((sl, i) => (
                    <button key={sl.name} className="hs-bar" aria-label={sl.name} onClick={() => setIdx(i)}>
                        <span className="hs-track">
                            {i < idx ? (
                                <span className="hs-fill" style={{ width: "100%" }} />
                            ) : i === idx ? (
                                <motion.span
                                    key={`${idx}-${hover}`}
                                    className="hs-fill"
                                    initial={{ width: hover ? "100%" : "0%" }}
                                    animate={{ width: "100%" }}
                                    style={{ opacity: hover ? 0.5 : 1 }}
                                    transition={{ duration: hover ? 0 : DURATION / 1000, ease: "linear" }}
                                />
                            ) : null}
                        </span>
                    </button>
                ))}
            </div>
        </motion.div>
    );
}