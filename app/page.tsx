"use client";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import CurtainIntro from "./components/CurtainIntro";
import CustomCursor from "./components/CustomCursor";
import ScrollProgress from "./components/ScrollProgress";
import SplitText from "./components/SplitText";
import MagneticButton from "./components/MagneticButton";
import TiltCard from "./components/TiltCard";
import Counter from "./components/Counter";
import CurtainStudio from "./components/CurtainStudio";
import Gallery from "./components/Gallery";
import FAQ from "./components/FAQ";
import ContactForm from "./components/ContactForm";
import { ph } from "./lib/ph";
import HeroShowcase from "./components/HeroShowcase";

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, ease: "easeOut" as const },
};

const collections = [
  { name: "Sheer Linen", desc: "Soft, airy, light-filtering", img: "sheer.png", fb: "linear-gradient(160deg,#efe6d8,#bda57c)" },
  { name: "Velvet Drapes", desc: "Rich, luxurious, light-blocking", img: "velvet.png", fb: "linear-gradient(160deg,#7a2434,#2e0e16)" },
  { name: "Blackout", desc: "Total darkness, better sleep", img: "blackout.png", fb: "linear-gradient(160deg,#3a4452,#14181f)" },
  { name: "Roman Blinds", desc: "Clean, tailored, modern", img: "roman.png", fb: "linear-gradient(160deg,#a7b8a0,#5f7459)" },
];

const stats = [
  { n: 2500, s: "+", l: "Homes Dressed" },
  { n: 12, s: "", l: "Years Experience" },
  { n: 150, s: "+", l: "Fabric Options" },
  { n: 98, s: "%", l: "Happy Clients" },
];

const steps = [
  { t: "Book a visit", d: "Free home consultation at your time." },
  { t: "Pick fabrics", d: "Touch real samples in your own light." },
  { t: "We stitch", d: "Cut and finished in our workshop." },
  { t: "We install", d: "Neat fitting, steamed and styled." },
];

const reviews = [
  { q: "The velvet drapes transformed our living room. Perfect fitting!", a: "Anjali R.", p: "Living room" },
  { q: "Measured, stitched and installed in just 5 days. Superb quality.", a: "Mohammed S.", p: "Whole house" },
  { q: "Sheer linen looks so elegant. Great advice on fabric choice.", a: "Priya K.", p: "Bedroom" },
];

const marquee = ["Velvet", "Linen", "Silk", "Blackout", "Sheer", "Jacquard", "Cotton", "Roman Blinds"];

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);   // photo drifts slower than page
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Nav goes solid after scrolling past the top
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 60));

  return (
    <>
      <CurtainIntro />
      <CustomCursor />
      <ScrollProgress />

      {/* WhatsApp floating button */}
      <motion.a
        href="https://wa.me/910000000000"
        target="_blank"
        className="wa-float"
        aria-label="Chat on WhatsApp"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 5, type: "spring" }}
        whileHover={{ scale: 1.1 }}
      >
        <svg viewBox="0 0 24 24" width="28" height="28" fill="#fff">
          <path d="M20.5 3.5A11 11 0 0 0 3.2 17.3L2 22l4.8-1.2A11 11 0 1 0 20.5 3.5Zm-8.5 17a9 9 0 0 1-4.6-1.3l-.3-.2-2.8.7.8-2.7-.2-.3A9 9 0 1 1 12 20.5Zm5-6.7c-.3-.1-1.6-.8-1.8-.9-.3-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.6.1a7.3 7.3 0 0 1-3.6-3.1c-.3-.5.3-.4.8-1.4.1-.2 0-.3 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.600 1 2.800.1.2 1.800 2.800 4.400 3.900 1.600.7 2.300.7 3.100.6.500-.1 1.600-.7 1.800-1.300.2-.6.2-1.200.2-1.300l-.5-.3Z" />
        </svg>
      </motion.a>

      {/* NAV: transparent over the hero, solid once scrolled */}
      <header className={`nav ${scrolled ? "solid" : ""}`}>
        <span className="logo">VESTIRE CASA</span>
        <nav>
          <a href="#about">About</a>
          <a href="#collections">Collections</a>
          <a href="#studio">Studio</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact" className="btn small">Get Quote</a>
        </nav>
      </header>

      {/* HERO: full-bleed photo */}
      {/* HERO: photo background + text left, interactive showcase right */}
      <section className="hero" ref={heroRef}>
        <motion.div className="hero-bg ph" style={{ ...ph("hero.png", "linear-gradient(135deg,#d9c8ae,#6e5a3f)"), y: bgY }} />
        <div className="hero-shade" />
        <div className="beams" />

        <motion.div className="hero-content" style={{ y: textY, opacity: textOpacity }}>
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, letterSpacing: "1em" }}
            animate={{ opacity: 1, letterSpacing: "0.3em" }}
            transition={{ duration: 1.4, delay: 2.4 }}
          >
            Custom Curtains & Blinds
          </motion.p>

          <h2>
            <SplitText text="Dress your windows" delay={2.6} />
            <br />
            <SplitText text="in" delay={3.2} />{" "}
            <em><SplitText text="elegance." delay={3.3} /></em>
          </h2>

          <motion.p
            className="sub"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 3.8 }}
          >
            Made-to-measure curtains, sheers and blinds, stitched in our own workshop and fitted by our team.
          </motion.p>

          <motion.div
            className="actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 4 }}
          >
            <MagneticButton href="#contact">Book Free Consultation</MagneticButton>
            <MagneticButton href="#studio" className="btn ghost-light">Try Curtain Studio</MagneticButton>
          </motion.div>
        </motion.div>

        {/* Right side: auto-changing, mouse-controlled window */}
        <HeroShowcase />

        <motion.div
          className="scroll-hint"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          Scroll ↓
        </motion.div>
      </section>

      {/* MARQUEE */}
      <div className="marquee">
        <div className="marquee-track">
          {[...marquee, ...marquee, ...marquee].map((m, i) => (
            <span key={i}>{m} <i>✦</i></span>
          ))}
        </div>
      </div>

      {/* ABOUT: image reveals with a wipe, text slides in */}
      <section id="about" className="section about">
        <div className="about-img-wrap">
          <motion.div
            className="ph about-img"
            style={ph("about.png", "linear-gradient(160deg,#d9c8ae,#8a7458)")}
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            whileInView={{ clipPath: "inset(0 0% 0 0)" }}
            viewport={{ once: true }}
            transition={{ duration: 1.3, ease: [0.77, 0, 0.175, 1] }}
          />
          <motion.div
            className="badge"
            initial={{ scale: 0, rotate: -40 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1, type: "spring", stiffness: 140 }}
          >
            <strong>12</strong>
            <span>years of craft</span>
          </motion.div>
        </div>

        <motion.div {...fadeUp} className="about-text">
          <span className="kicker">Our Story</span>
          <h3>Every window tells a story. We help it look its best.</h3>
          <p>
            VESTIRE CASA started as a small tailoring workshop. Today we dress homes, offices and showrooms
            with curtains cut to the millimetre, using fabrics we have personally tested for drape, colour
            fastness and feel.
          </p>
          <ul className="ticks">
            <li>In-house stitching, so quality is under our control</li>
            <li>Fabric samples brought to your home, in your light</li>
            <li>Installation and after-care by the same team</li>
          </ul>
        </motion.div>
      </section>

      {/* COLLECTIONS: photo cards with 3D tilt */}
      <section id="collections" className="section alt">
        <motion.div className="head" {...fadeUp}>
          <span className="kicker">Collections</span>
          <h3>Fabrics you can feel</h3>
        </motion.div>
        <div className="grid cols4">
          {collections.map((c, i) => (
            <TiltCard key={c.name} delay={i * 0.1}>
              <div className="ph card-img" style={ph(c.img, c.fb)}>
                <div className="card-shade" />
                <div className="card-text">
                  <h4>{c.name}</h4>
                  <p>{c.desc}</p>
                  <span className="more">Explore →</span>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        {stats.map((s, i) => (
          <motion.div
            key={s.l}
            className="stat"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, duration: 0.7 }}
          >
            <strong><Counter to={s.n} suffix={s.s} /></strong>
            <span>{s.l}</span>
          </motion.div>
        ))}
      </section>

      {/* CURTAIN STUDIO */}
      <section id="studio" className="section">
        <motion.div className="head" {...fadeUp}>
          <span className="kicker">Visualise</span>
          <h3>Curtain Studio</h3>
        </motion.div>
        <motion.div {...fadeUp}>
          <CurtainStudio />
        </motion.div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="section alt">
        <motion.div className="head" {...fadeUp}>
          <span className="kicker">Our Work</span>
          <h3>Recent installations</h3>
        </motion.div>
        <Gallery />
      </section>

      {/* PROCESS */}
      <section id="process" className="section">
        <motion.div className="head" {...fadeUp}>
          <span className="kicker">Process</span>
          <h3>From measurement to magic</h3>
        </motion.div>
        <div className="steps">
          <motion.div
            className="steps-line"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
          />
          {steps.map((s, i) => (
            <motion.div
              key={s.t}
              className="step"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 160, damping: 12, delay: i * 0.3 }}
              whileHover={{ y: -8 }}
            >
              <div className="circle">{i + 1}</div>
              <h4>{s.t}</h4>
              <p>{s.d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section alt">
        <motion.div className="head" {...fadeUp}>
          <span className="kicker">Reviews</span>
          <h3>Loved by homeowners</h3>
        </motion.div>
        <div className="grid">
          {reviews.map((r, i) => (
            <motion.blockquote
              key={r.a}
              className="review"
              initial={{ opacity: 0, rotate: i % 2 ? 2 : -2, y: 40 }}
              whileInView={{ opacity: 1, rotate: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              whileHover={{ y: -8 }}
            >
              <div className="stars">★★★★★</div>
              <p>“{r.q}”</p>
              <footer><strong>{r.a}</strong><span>{r.p}</span></footer>
            </motion.blockquote>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <motion.div className="head" {...fadeUp}>
          <span className="kicker">FAQ</span>
          <h3>Good to know</h3>
        </motion.div>
        <motion.div {...fadeUp}>
          <FAQ />
        </motion.div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="cta">
        <div className="scallop" />
        <div className="cta-inner">
          <motion.div {...fadeUp} className="cta-text">
            <span className="kicker light">Get in touch</span>
            <h3>Ready to transform your space?</h3>
            <p>Share a few details and we'll arrange a free home measurement. Your message opens in WhatsApp.</p>
            <MagneticButton href="tel:+910000000000" className="btn light">
              Call +91 00000 00000
            </MagneticButton>
          </motion.div>
          <motion.div {...fadeUp}>
            <ContactForm />
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="foot-grid">
          <div>
            <span className="logo light">VESTIRE CASA</span>
            <p>Premium made-to-measure curtains and blinds for homes and offices.</p>
          </div>
          <div>
            <h5>Explore</h5>
            <a href="#about">About</a>
            <a href="#collections">Collections</a>
            <a href="#gallery">Gallery</a>
          </div>
          <div>
            <h5>Services</h5>
            <a href="#contact">Free measurement</a>
            <a href="#contact">Installation</a>
            <a href="#contact">Repair & cleaning</a>
          </div>
          <div>
            <h5>Visit us</h5>
            <p>Your shop address<br />City, State</p>
            <p>Mon–Sat · 9am – 7pm</p>
          </div>
        </div>
        <div className="foot-bottom">© VESTIRE CASA. All rights reserved.</div>
      </footer>
    </>
  );
}