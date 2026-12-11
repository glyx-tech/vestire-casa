"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ReactNode } from "react";

// 3D tilt that follows the mouse + moving light shine
export default function TiltCard({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
    const mx = useMotionValue(0.5);
    const my = useMotionValue(0.5);
    const rotateX = useSpring(useTransform(my, [0, 1], [10, -10]), { stiffness: 200, damping: 20 });
    const rotateY = useSpring(useTransform(mx, [0, 1], [-10, 10]), { stiffness: 200, damping: 20 });
    const shine = useTransform(
        [mx, my],
        ([x, y]: number[]) =>
            `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,.35), transparent 55%)`
    );

    const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
    };
    const reset = () => { mx.set(0.5); my.set(0.5); };

    return (
        <motion.div
            className="tilt"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay }}
            style={{ rotateX, rotateY, transformPerspective: 900 }}
            onMouseMove={onMove}
            onMouseLeave={reset}
        >
            {children}
            <motion.div className="shine" style={{ background: shine }} />
        </motion.div>
    );
}