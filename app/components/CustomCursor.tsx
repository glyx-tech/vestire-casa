"use client";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export default function CustomCursor() {
    const x = useMotionValue(-100);
    const y = useMotionValue(-100);
    // Spring makes the ring lag behind the dot (smooth trailing)
    const sx = useSpring(x, { stiffness: 250, damping: 25 });
    const sy = useSpring(y, { stiffness: 250, damping: 25 });
    const [hover, setHover] = useState(false);

    useEffect(() => {
        const move = (e: MouseEvent) => {
            x.set(e.clientX);
            y.set(e.clientY);
            // Grow ring over links, buttons and cards
            const el = e.target as HTMLElement;
            setHover(!!el.closest("a, button, .tilt, input"));
        };
        window.addEventListener("mousemove", move);
        return () => window.removeEventListener("mousemove", move);
    }, [x, y]);

    return (
        <>
            <motion.div className="cursor-dot" style={{ x, y }} />
            <motion.div
                className="cursor-ring"
                style={{ x: sx, y: sy }}
                animate={{ scale: hover ? 1.8 : 1, opacity: hover ? 0.6 : 1 }}
            />
        </>
    );
}