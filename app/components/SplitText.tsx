"use client";
import { motion } from "framer-motion";

// Splits text into letters; each letter slides up from a clipped mask
export default function SplitText({
    text,
    delay = 0,
    className,
}: {
    text: string;
    delay?: number;
    className?: string;
}) {
    let n = 0; // running letter index for stagger
    return (
        <span className={className} aria-label={text}>
            {text.split(" ").map((word, wi) => (
                <span key={wi} className="word" aria-hidden="true">
                    {word.split("").map((ch, ci) => (
                        <motion.span
                            key={ci}
                            className="char"
                            initial={{ y: "115%", rotate: 10 }}
                            animate={{ y: 0, rotate: 0 }}
                            transition={{
                                duration: 0.8,
                                delay: delay + n++ * 0.035,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                        >
                            {ch}
                        </motion.span>
                    ))}
                    {"\u00A0"}
                </span>
            ))}
        </span>
    );
}