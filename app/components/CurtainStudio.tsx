"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

type CType = "pleated" | "sheer" | "double" | "roman" | "roller" | "venetian";

// ── Curtain types shown as tabs ──────────────────────────────
const types: { id: CType; name: string; desc: string; lo: string; hi: string }[] = [
    { id: "pleated", name: "Pleated Drapes", desc: "Classic two-panel drapes that gather at the sides.", lo: "Closed", hi: "Open" },
    { id: "sheer", name: "Sheer", desc: "Light, airy fabric that softens sunlight.", lo: "Closed", hi: "Open" },
    { id: "double", name: "Day & Night", desc: "Sheer layer for day, heavy drape for night.", lo: "Night", hi: "Day" },
    { id: "roman", name: "Roman Blind", desc: "Neat horizontal folds that stack as it lifts.", lo: "Down", hi: "Up" },
    { id: "roller", name: "Roller Blind", desc: "Clean, flat and minimal; rolls up fully.", lo: "Down", hi: "Up" },
    { id: "venetian", name: "Venetian Blind", desc: "Slats that tilt to control light and privacy.", lo: "Shut", hi: "Tilted" },
];

const fabrics = [
    { name: "Burgundy", color: "#7a2434" },
    { name: "Sage", color: "#6f8767" },
    { name: "Navy", color: "#223350" },
    { name: "Sand", color: "#c2aa80" },
    { name: "Charcoal", color: "#3a3a3f" },
];

const spring = { type: "spring", stiffness: 90, damping: 18 } as const;

// Side panel that gathers toward the left/right edge
function Panel({
    side, scale, color, opacity = 1,
}: { side: "left" | "right"; scale: number; color: string; opacity?: number }) {
    return (
        <motion.div
            className={`studio-panel ${side} fabric`}
            style={{ backgroundColor: color, transformOrigin: `${side} center`, opacity }}
            animate={{ scaleX: scale }}
            transition={spring}
        />
    );
}

export default function CurtainStudio() {
    const [type, setType] = useState<CType>("pleated");
    const [fabric, setFabric] = useState(fabrics[0]);
    const [open, setOpen] = useState(40); // 0 = closed, 100 = fully open

    const t = open / 100;
    const current = types.find((x) => x.id === type)!;
    const sideScale = 1 - t * 0.82;      // drapes: how far panels squeeze to the edges
    const blindH = 100 - t * 80;          // blinds: visible height in %
    const isBlind = ["roman", "roller", "venetian"].includes(type);

    // What gets drawn inside the window, depending on the selected type
    const renderCurtain = () => {
        switch (type) {
            case "pleated":
                return (
                    <>
                        <Panel side="left" scale={sideScale} color={fabric.color} />
                        <Panel side="right" scale={sideScale} color={fabric.color} />
                    </>
                );

            case "sheer": // see-through: low opacity + light colour
                return (
                    <>
                        <Panel side="left" scale={sideScale} color="#f4efe6" opacity={0.55} />
                        <Panel side="right" scale={sideScale} color="#f4efe6" opacity={0.55} />
                    </>
                );

            case "double": // sheer stays mostly in place, heavy drape opens fully
                return (
                    <>
                        <Panel side="left" scale={1 - t * 0.2} color="#f4efe6" opacity={0.5} />
                        <Panel side="right" scale={1 - t * 0.2} color="#f4efe6" opacity={0.5} />
                        <Panel side="left" scale={sideScale} color={fabric.color} />
                        <Panel side="right" scale={sideScale} color={fabric.color} />
                    </>
                );

            case "roman": // horizontal folds, height shrinks upward
                return (
                    <motion.div
                        className="blind roman"
                        style={{ backgroundColor: fabric.color }}
                        animate={{ height: `${blindH}%` }}
                        transition={spring}
                    >
                        <div className="roman-folds" />
                        <div className="blind-bar" />
                    </motion.div>
                );

            case "roller": // flat sheet, rolls up
                return (
                    <motion.div
                        className="blind roller"
                        style={{ backgroundColor: fabric.color }}
                        animate={{ height: `${blindH}%` }}
                        transition={spring}
                    >
                        <div className="blind-bar" />
                    </motion.div>
                );

            case "venetian": // slats squash flat (tilt) as slider increases
                return (
                    <div className="slats">
                        {Array.from({ length: 14 }).map((_, i) => (
                            <motion.div
                                key={i}
                                className="slat"
                                style={{ backgroundColor: fabric.color }}
                                animate={{ scaleY: 1 - t * 0.88 }}
                                transition={{ ...spring, delay: i * 0.015 }} // ripple effect
                            />
                        ))}
                    </div>
                );
        }
    };

    return (
        <div className="studio">
            {/* ───────── Window scene ───────── */}
            <div className="studio-scene">
                <div className="sky">
                    <motion.div
                        className="sun"
                        animate={{ opacity: 0.35 + t * 0.65, scale: 0.9 + t * 0.3 }}
                    />
                    <div className="hill h1" />
                    <div className="hill h2" />
                </div>
                <div className="mullion v" />
                <div className="mullion h" />

                {/* Curtain layer: fades when switching type */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={type}
                        className="stage"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                    >
                        {renderCurtain()}
                    </motion.div>
                </AnimatePresence>

                {/* Rod + rings for curtains, headrail for blinds */}
                {isBlind ? (
                    <div className="headrail" />
                ) : (
                    <>
                        <div className="studio-rod" />
                        <div className="rings small" />
                    </>
                )}
                <div className="studio-frame" />
            </div>

            {/* ───────── Controls ───────── */}
            <div className="studio-controls">
                <span className="kicker">Interactive</span>
                <h4>Try it yourself</h4>

                {/* Curtain type selector */}
                <div className="type-tabs">
                    {types.map((tp) => (
                        <button
                            key={tp.id}
                            className={`type-tab ${type === tp.id ? "active" : ""}`}
                            onClick={() => setType(tp.id)}
                        >
                            {type === tp.id && (
                                <motion.span
                                    layoutId="type-pill" // pill slides between tabs
                                    className="type-pill"
                                    transition={{ type: "spring", stiffness: 300, damping: 28 }}
                                />
                            )}
                            <span className="type-label">{tp.name}</span>
                        </button>
                    ))}
                </div>
                <p className="type-desc">{current.desc}</p>

                {/* Fabric colour */}
                <div className="swatches">
                    {fabrics.map((f) => (
                        <motion.button
                            key={f.name}
                            aria-label={f.name}
                            className={`swatch-btn ${fabric.name === f.name ? "active" : ""}`}
                            style={{ background: f.color }}
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setFabric(f)}
                        />
                    ))}
                </div>
                <span className="fabric-name">{fabric.name}</span>

                {/* Open / close slider (labels change per type) */}
                <input
                    type="range"
                    min={0}
                    max={100}
                    value={open}
                    onChange={(e) => setOpen(Number(e.target.value))}
                    className="slider"
                    aria-label="Openness"
                />
                <div className="slider-labels">
                    <span>{current.lo}</span>
                    <span>{current.hi}</span>
                </div>
            </div>
        </div>
    );
}