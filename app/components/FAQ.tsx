"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const faqs = [
    { q: "How long does a custom curtain take?", a: "Most orders are stitched and installed within 5–7 working days after fabric selection." },
    { q: "Is the home measurement really free?", a: "Yes. Our team visits, measures every window and shows fabric samples at no charge." },
    { q: "Can I get blackout and sheer together?", a: "Absolutely. A double-layer setup on a dual track gives you day privacy and night darkness." },
    { q: "Do you offer curtain washing and repair?", a: "Yes. We handle re-hemming, lining replacement and professional cleaning." },
];

export default function FAQ() {
    const [open, setOpen] = useState<number | null>(0);
    return (
        <div className="faq">
            {faqs.map((f, i) => (
                <div key={f.q} className="faq-item">
                    <button className="faq-q" onClick={() => setOpen(open === i ? null : i)}>
                        <span>{f.q}</span>
                        {/* Plus rotates into a cross when open */}
                        <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="faq-plus">+</motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                        {open === i && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                                style={{ overflow: "hidden" }}
                            >
                                <p className="faq-a">{f.a}</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            ))}
        </div>
    );
}