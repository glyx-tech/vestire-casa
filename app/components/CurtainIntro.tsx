"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function CurtainIntro() {
    const [open, setOpen] = useState(false);
    const [done, setDone] = useState(false);

    // Lock scroll while the curtain is closed
    useEffect(() => {
        document.body.style.overflow = done ? "" : "hidden";
        return () => { document.body.style.overflow = ""; };
    }, [done]);

    // Auto-open after 1.8s (click also opens it)
    useEffect(() => {
        const t = setTimeout(() => setOpen(true), 1800);
        return () => clearTimeout(t);
    }, []);

    if (done) return null;

    const ease = [0.77, 0, 0.175, 1] as const;

    return (
        <div className="curtain-wrap" onClick={() => setOpen(true)}>
            {/* Rod + rings + finials */}
            <div className="rod" />
            <div className="rings" />
            <span className="finial l" />
            <span className="finial r" />

            {/* .fabric = realistic pleats + weave (see globals.css) */}
            <motion.div
                className="panel left fabric"
                style={{ transformOrigin: "left center" }}
                animate={{ scaleX: open ? 0.12 : 1 }}
                transition={{ duration: 2.2, ease }}
            />
            <motion.div
                className="panel right fabric"
                style={{ transformOrigin: "right center" }}
                animate={{ scaleX: open ? 0.12 : 1 }}
                transition={{ duration: 2.2, ease }}
                onAnimationComplete={() => open && setDone(true)}
            />

            {/* Gold brand label */}
            <motion.div
                className="curtain-label"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: open ? 0 : 1, y: open ? -20 : 0 }}
                transition={{ duration: 0.8, delay: open ? 0 : 0.3 }}
            >
                <span className="mono">EST. 2014</span>
                <h1>VESTIRE CASA</h1>
                <p>Tap to open</p>
            </motion.div>
        </div>
    );
}