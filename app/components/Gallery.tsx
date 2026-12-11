"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ph } from "../lib/ph";

// r = aspect ratio, gives the masonry its uneven, editorial look
const items = [
    { f: "gallery-1.png", r: "3 / 4", fb: "linear-gradient(160deg,#d8c7ab,#9b8461)" },
    { f: "gallery-2.png", r: "4 / 3", fb: "linear-gradient(160deg,#7a2434,#3d1520)" },
    { f: "gallery-3.png", r: "1 / 1", fb: "linear-gradient(160deg,#a7b8a0,#667a62)" },
    { f: "gallery-4.png", r: "3 / 4", fb: "linear-gradient(160deg,#3a4452,#1b212b)" },
    { f: "gallery-5.png", r: "4 / 3", fb: "linear-gradient(160deg,#e8dcc6,#bda57c)" },
    { f: "gallery-6.png", r: "1 / 1", fb: "linear-gradient(160deg,#5c4636,#2a1f18)" },
];

export default function Gallery() {
    const [sel, setSel] = useState<number | null>(null);

    // Close lightbox with Esc
    useEffect(() => {
        const k = (e: KeyboardEvent) => e.key === "Escape" && setSel(null);
        window.addEventListener("keydown", k);
        return () => window.removeEventListener("keydown", k);
    }, []);

    return (
        <>
            <div className="masonry">
                {items.map((it, i) => (
                    <motion.div
                        key={it.f}
                        className="g-wrap"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.7, delay: (i % 3) * 0.12 }}
                    >
                        <motion.div
                            layoutId={`g${i}`}
                            className="ph g-item"
                            style={{ ...ph(it.f, it.fb), aspectRatio: it.r }}
                            onClick={() => setSel(i)}
                            whileHover={{ scale: 1.03 }}
                        />
                    </motion.div>
                ))}
            </div>

            <AnimatePresence>
                {sel !== null && (
                    <motion.div
                        className="lightbox"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSel(null)}
                    >
                        <motion.div
                            layoutId={`g${sel}`}
                            className="ph lb-img"
                            style={{ ...ph(items[sel].f, items[sel].fb), aspectRatio: items[sel].r }}
                        />
                        <button className="lb-close" aria-label="Close">✕</button>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}