"use client";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ReactNode, useRef } from "react";

// Button gently pulls toward the cursor when it's near
export default function MagneticButton({
    children,
    href,
    className = "btn",
}: {
    children: ReactNode;
    href: string;
    className?: string;
}) {
    const ref = useRef<HTMLAnchorElement>(null);
    const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
    const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });

    const onMove = (e: React.MouseEvent) => {
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * 0.35);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
    };
    const reset = () => { x.set(0); y.set(0); };

    return (
        <motion.a
            ref={ref}
            href={href}
            className={className}
            style={{ x, y }}
            onMouseMove={onMove}
            onMouseLeave={reset}
            whileTap={{ scale: 0.95 }}
        >
            {children}
        </motion.a>
    );
}