"use client"

import { useRef } from "react"
import { motion, useInView, useScroll, useTransform } from "framer-motion"

/* ── Reusable reveal wrapper ── */
function Reveal({
  children,
  delay = 0,
  direction = "up",
}: {
  children: React.ReactNode
  delay?: number
  direction?: "up" | "left" | "right"
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-10%" })

  const from =
    direction === "left" ? { opacity: 0, x: -40, filter: "blur(6px)" }
    : direction === "right" ? { opacity: 0, x: 40, filter: "blur(6px)" }
    : { opacity: 0, y: 36, filter: "blur(6px)" }

  return (
    <motion.div
      ref={ref}
      initial={from}
      animate={inView ? { opacity: 1, x: 0, y: 0, filter: "blur(0px)" } : from}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/* ── Animated stat card ── */
function StatCard({
  value,
  label,
  delay,
}: {
  value: string
  label: string
  delay: number
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-10%" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.25 } }}
      style={{
        padding: "24px 20px",
        borderRadius: "16px",
        background: "rgba(20,184,166,0.06)",
        border: "1px solid rgba(45,212,191,0.15)",
        backdropFilter: "blur(10px)",
        textAlign: "center",
        cursor: "default",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* top glow line */}
      <span style={{
        position: "absolute", top: 0, left: "20%", right: "20%", height: "1px",
        background: "linear-gradient(90deg, transparent, rgba(45,212,191,0.5), transparent)",
      }} />
      <div style={{
        fontFamily: "'Syne', sans-serif",
        fontWeight: 800,
        fontSize: "2rem",
        color: "#2dd4bf",
        lineHeight: 1,
        marginBottom: "6px",
        textShadow: "0 0 20px rgba(45,212,191,0.35)",
      }}>
        {value}
      </div>
      <div style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: "11px",
        color: "rgba(148,163,184,0.7)",
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        fontWeight: 500,
      }}>
        {label}
      </div>
    </motion.div>
  )
}

/* ── Skill tag ── */
function Tag({ label, delay }: { label: string; delay: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-5%" })

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.06, borderColor: "rgba(45,212,191,0.5)", color: "#5eead4" }}
      style={{
        display: "inline-block",
        padding: "6px 14px",
        borderRadius: "999px",
        background: "rgba(20,184,166,0.08)",
        border: "1px solid rgba(45,212,191,0.18)",
        color: "rgba(153,246,228,0.8)",
        fontSize: "12px",
        fontFamily: "'Inter', sans-serif",
        fontWeight: 500,
        letterSpacing: "0.04em",
        cursor: "default",
        transition: "color 0.2s, border-color 0.2s",
      }}
    >
      {label}
    </motion.span>
  )
}

/* ── Main About ── */
export default function About() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] })
  const orbY = useTransform(scrollYProgress, [0, 1], [-60, 60])

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Inter:wght@300;400;500&display=swap');
      `}</style>

      <section
        id="about"
        ref={sectionRef}
        style={{
          position: "relative",
          background: "linear-gradient(180deg, #020d0f 0%, #051418 50%, #071c20 100%)",
          overflow: "hidden",
          padding: "120px 24px",
        }}
      >
        {/* ── Background orb ── */}
        <motion.div
          style={{
            y: orbY,
            position: "absolute",
            top: "10%",
            right: "-10%",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(20,184,166,0.07), transparent 70%)",
            filter: "blur(60px)",
            pointerEvents: "none",
          }}
        />
        <motion.div
          style={{
            y: orbY,
            position: "absolute",
            bottom: "5%",
            left: "-8%",
            width: "350px",
            height: "350px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(6,182,212,0.06), transparent 70%)",
            filter: "blur(50px)",
            pointerEvents: "none",
          }}
        />

        {/* ── Subtle grid ── */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          backgroundImage:
            "linear-gradient(rgba(20,184,166,0.03) 1px, transparent 1px)," +
            "linear-gradient(90deg, rgba(20,184,166,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }} />

        {/* ── Top fade from hero ── */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: "120px", pointerEvents: "none",
          background: "linear-gradient(180deg, #020d0f, transparent)",
        }} />

        <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 1 }}>

          {/* ── Section label ── */}
          <Reveal delay={0}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
              <span style={{ width: "32px", height: "1px", background: "#2dd4bf" }} />
              <span style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "11px",
                color: "rgba(45,212,191,0.7)",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                fontWeight: 500,
              }}>
                About Me
              </span>
            </div>
          </Reveal>

          {/* ── Two-column layout ── */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "72px",
            alignItems: "start",
          }}
            className="about-grid"
          >
            {/* ── LEFT: text ── */}
            <div>
              <Reveal delay={0.1}>
                <h2 style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 800,
                  fontSize: "clamp(2rem, 4vw, 3.2rem)",
                  lineHeight: 1.1,
                  color: "#ffffff",
                  marginBottom: "28px",
                  letterSpacing: "-0.02em",
                }}>
                  Crafting interfaces{" "}
                  <span style={{
                    background: "linear-gradient(135deg, #5eead4 0%, #2dd4bf 50%, #14b8a6 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}>
                    that speak.
                  </span>
                </h2>
              </Reveal>

              <Reveal delay={0.2}>
                <p style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "1rem",
                  color: "rgba(148,163,184,0.85)",
                  lineHeight: 1.85,
                  fontWeight: 300,
                  marginBottom: "20px",
                }}>
                  I'm a{" "}
                  <span style={{ color: "#5eead4", fontWeight: 500 }}>Junior UI Developer</span>{" "}
                  with{" "}
                  <span style={{ color: "#5eead4", fontWeight: 500 }}>2.5 years of experience</span>{" "}
                  at Tychon Solutions, specializing in building responsive interfaces for ecommerce platforms using Magento.
                </p>
              </Reveal>

              <Reveal delay={0.3}>
                <p style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "1rem",
                  color: "rgba(148,163,184,0.7)",
                  lineHeight: 1.85,
                  fontWeight: 300,
                  marginBottom: "36px",
                }}>
                  I convert design systems created in Figma into scalable frontend components using HTML, CSS, JavaScript and React — bridging the gap between design vision and production reality.
                </p>
              </Reveal>

              {/* Tags */}
              <Reveal delay={0.4}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {["HTML & CSS", "JavaScript", "React.js", "Magento", "Bootstrap", "Figma"].map((t, i) => (
                    <Tag key={t} label={t} delay={0.4 + i * 0.06} />
                  ))}
                </div>
              </Reveal>

              {/* CTA */}
              <Reveal delay={0.55}>
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    marginTop: "36px",
                    padding: "12px 28px",
                    borderRadius: "12px",
                    background: "linear-gradient(135deg, #0d9488 0%, #14b8a6 50%, #2dd4bf 100%)",
                    color: "#fff",
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    fontSize: "13px",
                    letterSpacing: "0.05em",
                    textDecoration: "none",
                    border: "1px solid rgba(255,255,255,0.15)",
                    position: "relative",
                    overflow: "hidden",
                    boxShadow: "0 0 24px rgba(20,184,166,0.25)",
                  }}
                >
                  <span style={{
                    position: "absolute", top: 0, left: 0, right: 0, height: "50%",
                    background: "linear-gradient(180deg,rgba(255,255,255,0.15),transparent)",
                    borderRadius: "12px 12px 0 0", pointerEvents: "none",
                  }} />
                  Get in Touch
                  <span style={{ fontSize: "15px" }}>→</span>
                </motion.a>
              </Reveal>
            </div>

            {/* ── RIGHT: stats + visual card ── */}
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

              {/* Stats grid */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                <StatCard value="2.5+" label="Years Experience" delay={0.2} />
                <StatCard value="4+" label="Projects Shipped" delay={0.3} />
                <StatCard value="100%" label="Figma Accuracy" delay={0.4} />
                <StatCard value="6+" label="Tech Skills" delay={0.5} />
              </div>

              {/* Highlight card */}
              <Reveal delay={0.45} direction="right">
                <div style={{
                  padding: "28px",
                  borderRadius: "18px",
                  background: "rgba(5,20,24,0.8)",
                  border: "1px solid rgba(45,212,191,0.12)",
                  backdropFilter: "blur(12px)",
                  position: "relative",
                  overflow: "hidden",
                }}>
                  {/* Accent corner */}
                  <div style={{
                    position: "absolute", top: 0, left: 0,
                    width: "60px", height: "60px",
                    background: "radial-gradient(circle at top left, rgba(45,212,191,0.15), transparent 70%)",
                  }} />

                  <div style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "11px",
                    color: "rgba(45,212,191,0.6)",
                    letterSpacing: "0.25em",
                    textTransform: "uppercase",
                    fontWeight: 500,
                    marginBottom: "14px",
                  }}>
                    Currently at
                  </div>
                  <div style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: "1.3rem",
                    color: "#fff",
                    marginBottom: "8px",
                  }}>
                    Tychon Solutions
                  </div>
                  <div style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "13px",
                    color: "rgba(148,163,184,0.65)",
                    lineHeight: 1.6,
                    fontWeight: 300,
                  }}>
                    Building scalable Magento ecommerce UIs and translating Figma design systems into pixel-perfect React components.
                  </div>

                  {/* bottom teal line */}
                  <div style={{
                    position: "absolute", bottom: 0, left: "15%", right: "15%", height: "1px",
                    background: "linear-gradient(90deg, transparent, rgba(45,212,191,0.3), transparent)",
                  }} />
                </div>
              </Reveal>
            </div>
          </div>
        </div>

        {/* ── Responsive grid override ── */}
        <style>{`
          @media (max-width: 768px) {
            .about-grid {
              grid-template-columns: 1fr !important;
              gap: 48px !important;
            }
          }
        `}</style>
      </section>
    </>
  )
}