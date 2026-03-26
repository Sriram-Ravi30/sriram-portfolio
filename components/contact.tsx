"use client"

import { useRef, useState } from "react"
import { motion, useInView, useScroll, useTransform } from "framer-motion"

/* ── Reveal wrapper ── */
function Reveal({ children, delay = 0, direction = "up" }: {
  children: React.ReactNode
  delay?: number
  direction?: "up" | "left" | "right"
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-8%" })
  const from =
    direction === "left"  ? { opacity: 0, x: -40, filter: "blur(6px)" }
    : direction === "right" ? { opacity: 0, x: 40,  filter: "blur(6px)" }
    : { opacity: 0, y: 32, filter: "blur(6px)" }

  return (
    <motion.div
      ref={ref}
      initial={from}
      animate={inView ? { opacity: 1, x: 0, y: 0, filter: "blur(0px)" } : from}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
    >
      {children}
    </motion.div>
  )
}

/* ── Social link card ── */
function SocialLink({ icon, label, value, href, color, delay }: {
  icon: string
  label: string
  value: string
  href: string
  color: string
  delay: number
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [hovered, setHovered] = useState(false)

  return (
    <motion.a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "18px",
        padding: "22px 24px",
        borderRadius: "18px",
        background: hovered ? `${color}0c` : "rgba(5,18,22,0.7)",
        border: `1px solid ${hovered ? color + "35" : "rgba(45,212,191,0.1)"}`,
        textDecoration: "none",
        transition: "all 0.3s ease",
        backdropFilter: "blur(12px)",
        cursor: "pointer",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top glow on hover */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0, scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{
          position: "absolute", top: 0, left: "10%", right: "10%", height: "1px",
          background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
          transformOrigin: "center",
        }}
      />

      {/* Icon */}
      <div style={{
        width: "48px", height: "48px",
        borderRadius: "14px",
        background: `${color}12`,
        border: `1px solid ${color}28`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "20px", flexShrink: 0,
        boxShadow: hovered ? `0 0 18px ${color}28` : "none",
        transition: "box-shadow 0.3s",
      }}>
        {icon}
      </div>

      {/* Text */}
      <div style={{ flex: 1 }}>
        <div style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "10px", fontWeight: 600,
          letterSpacing: "0.22em", textTransform: "uppercase",
          color: `${color}80`, marginBottom: "4px",
        }}>
          {label}
        </div>
        <div style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "14px", fontWeight: 500,
          color: hovered ? "#fff" : "rgba(226,232,240,0.8)",
          transition: "color 0.25s",
        }}>
          {value}
        </div>
      </div>

      {/* Arrow */}
      <motion.span
        animate={{ x: hovered ? 6 : 0 }}
        transition={{ duration: 0.25 }}
        style={{
          fontSize: "18px",
          color: hovered ? color : "rgba(148,163,184,0.2)",
          transition: "color 0.25s",
        }}
      >
        →
      </motion.span>
    </motion.a>
  )
}

/* ── Info card ── */
function InfoCard({ value, label, sub, delay }: {
  value: string
  label: string
  sub: string
  delay: number
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
      whileHover={{ y: -3 }}
      style={{
        padding: "24px",
        borderRadius: "18px",
        background: "rgba(5,18,22,0.7)",
        border: "1px solid rgba(45,212,191,0.1)",
        backdropFilter: "blur(12px)",
        position: "relative", overflow: "hidden",
        cursor: "default",
        transition: "border-color 0.3s",
      }}
    >
      <div style={{
        position: "absolute", top: 0, right: 0,
        width: "80px", height: "80px",
        background: "radial-gradient(circle at top right, rgba(45,212,191,0.08), transparent 70%)",
      }} />
      <div style={{
        fontFamily: "'Syne', sans-serif", fontWeight: 800,
        fontSize: "1.8rem", color: "#2dd4bf", lineHeight: 1,
        marginBottom: "6px", textShadow: "0 0 20px rgba(45,212,191,0.3)",
      }}>
        {value}
      </div>
      <div style={{
        fontFamily: "'Syne', sans-serif", fontWeight: 700,
        fontSize: "13px", color: "#fff", marginBottom: "3px",
      }}>
        {label}
      </div>
      <div style={{
        fontFamily: "'Inter', sans-serif", fontSize: "11px",
        color: "rgba(148,163,184,0.45)", fontWeight: 300,
      }}>
        {sub}
      </div>
      <div style={{
        position: "absolute", bottom: 0, left: "20%", right: "20%", height: "1px",
        background: "linear-gradient(90deg, transparent, rgba(45,212,191,0.2), transparent)",
      }} />
    </motion.div>
  )
}

/* ── Main Contact ── */
export default function Contact() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] })
  const orbY1 = useTransform(scrollYProgress, [0, 1], [-50, 50])
  const orbY2 = useTransform(scrollYProgress, [0, 1], [40, -40])

  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, margin: "-10%" })

  const socials = [
    { icon: "✉️", label: "Email",    value: "sriramravi3012@gmail.com",      href: "mailto:sriramravi3012@gmail.com",        color: "#2dd4bf" },
    { icon: "📱", label: "Mobile",   value: "+91 6383214664",               href: "tel:+91 6383214664",                      color: "#34d399" },
    { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/sriram-ravi-ui", href: "https://linkedin.com/in/sriram-ravi-ui", color: "#22d3ee" },
    { icon: "🐙", label: "GitHub",   value: "github.com/Sriram-Ravi30",       href: "https://github.com/Sriram-Ravi30",       color: "#a78bfa" },
  ]

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Inter:wght@300;400;500;600&display=swap');
      `}</style>

      <section
        id="contact"
        ref={sectionRef}
        style={{
          position: "relative",
          background: "linear-gradient(180deg, #020d0f 0%, #040e12 50%, #071c20 100%)",
          overflow: "hidden",
          padding: "130px 24px 80px",
        }}
      >
        {/* Orbs */}
        <motion.div style={{
          y: orbY1, position: "absolute", top: "5%", left: "-8%",
          width: "500px", height: "500px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(20,184,166,0.06), transparent 70%)",
          filter: "blur(60px)", pointerEvents: "none",
        }} />
        <motion.div style={{
          y: orbY2, position: "absolute", bottom: "10%", right: "-6%",
          width: "380px", height: "380px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(167,139,250,0.05), transparent 70%)",
          filter: "blur(50px)", pointerEvents: "none",
        }} />

        {/* Grid */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          backgroundImage:
            "linear-gradient(rgba(20,184,166,0.03) 1px, transparent 1px)," +
            "linear-gradient(90deg, rgba(20,184,166,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }} />

        <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 1 }}>

          {/* Header */}
          <div ref={headerRef} style={{ marginBottom: "72px" }}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={headerInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}
            >
              <span style={{ width: "32px", height: "1px", background: "#2dd4bf" }} />
              <span style={{
                fontFamily: "'Inter', sans-serif", fontSize: "11px",
                color: "rgba(45,212,191,0.7)", letterSpacing: "0.3em",
                textTransform: "uppercase", fontWeight: 500,
              }}>Get in Touch</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
              animate={headerInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              style={{
                fontFamily: "'Syne', sans-serif", fontWeight: 800,
                fontSize: "clamp(2.2rem, 5vw, 4rem)",
                lineHeight: 1.05, letterSpacing: "-0.02em",
                color: "#fff", margin: 0,
              }}
            >
              Let's build something{" "}
              <span style={{
                background: "linear-gradient(135deg, #5eead4, #2dd4bf, #14b8a6)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
              }}>
                great together.
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={headerInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
              style={{
                fontFamily: "'Inter', sans-serif", fontSize: "14px",
                color: "rgba(148,163,184,0.55)", marginTop: "16px",
                lineHeight: 1.7, fontWeight: 300, maxWidth: "460px",
              }}
            >
              Open to collaborations, freelance projects and full-time opportunities. Drop a message and I'll get back to you.
            </motion.p>
          </div>

          {/* Two column layout */}
          <div
            className="contact-grid"
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", alignItems: "start" }}
          >
            {/* LEFT: Availability + Social links */}
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>

              {/* Availability */}
              <Reveal delay={0.1}>
                <div style={{
                  padding: "22px 24px", borderRadius: "18px",
                  background: "rgba(5,18,22,0.85)",
                  border: "1px solid rgba(45,212,191,0.15)",
                  backdropFilter: "blur(12px)",
                  display: "flex", alignItems: "center", gap: "16px",
                  position: "relative", overflow: "hidden",
                }}>
                  <div style={{
                    position: "absolute", top: 0, left: "15%", right: "15%", height: "1px",
                    background: "linear-gradient(90deg, transparent, rgba(45,212,191,0.3), transparent)",
                  }} />
                  <div style={{ position: "relative", flexShrink: 0 }}>
                    <div style={{
                      width: "12px", height: "12px", borderRadius: "50%",
                      background: "#22c55e", boxShadow: "0 0 10px rgba(34,197,94,0.7)",
                    }} />
                    <motion.div
                      animate={{ scale: [1, 2.5, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "#22c55e" }}
                    />
                  </div>
                  <div>
                    <div style={{
                      fontFamily: "'Syne', sans-serif", fontWeight: 700,
                      fontSize: "15px", color: "#fff", marginBottom: "3px",
                    }}>
                      Available for work
                    </div>
                    <div style={{
                      fontFamily: "'Inter', sans-serif", fontSize: "12px",
                      color: "rgba(148,163,184,0.5)", fontWeight: 300,
                    }}>
                      Open to full-time & freelance roles
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Social links including mobile */}
              {socials.map((s, i) => (
                <SocialLink key={s.label} {...s} delay={0.15 + i * 0.1} />
              ))}
            </div>

            {/* RIGHT: Info cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                <InfoCard value="24h"  label="Response Time" sub="I reply within a day, always." delay={0.2} />
                <InfoCard value="2.5+" label="Years Exp."    sub="Building production UIs."       delay={0.3} />
              </div>

              <Reveal delay={0.35} direction="right">
                <div style={{
                  padding: "28px",
                  borderRadius: "18px",
                  background: "rgba(5,18,22,0.85)",
                  border: "1px solid rgba(45,212,191,0.12)",
                  backdropFilter: "blur(12px)",
                  position: "relative", overflow: "hidden",
                }}>
                  <div style={{
                    position: "absolute", top: 0, right: 0,
                    width: "160px", height: "160px",
                    background: "radial-gradient(circle at top right, rgba(45,212,191,0.07), transparent 70%)",
                  }} />
                  <div style={{
                    fontFamily: "'Inter', sans-serif", fontSize: "11px",
                    color: "rgba(45,212,191,0.6)", letterSpacing: "0.25em",
                    textTransform: "uppercase", fontWeight: 500, marginBottom: "14px",
                  }}>
                    What I'm looking for
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    {[
                      { icon: "🎯", text: "Frontend Developer or UX/UI Designer roles" },
                      { icon: "⚛️", text: "React & Magento projects" },
                      { icon: "🤝", text: "Freelance collaborations" },
                      { icon: "🌍", text: "Remote or hybrid opportunities" },
                    ].map((item) => (
                      <div key={item.text} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <span style={{ fontSize: "14px" }}>{item.icon}</span>
                        <span style={{
                          fontFamily: "'Inter', sans-serif", fontSize: "13px",
                          color: "rgba(226,232,240,0.65)", fontWeight: 300,
                        }}>
                          {item.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.5} direction="right">
                <motion.a
                  href="mailto:sriramravi3012@gmail.com"
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "center", gap: "10px",
                    padding: "16px 28px", borderRadius: "14px",
                    background: "linear-gradient(135deg, #0d9488, #14b8a6, #2dd4bf)",
                    color: "#fff", fontFamily: "'Inter', sans-serif",
                    fontWeight: 600, fontSize: "14px", letterSpacing: "0.05em",
                    textDecoration: "none",
                    border: "1px solid rgba(255,255,255,0.15)",
                    position: "relative", overflow: "hidden",
                    boxShadow: "0 0 28px rgba(20,184,166,0.28)",
                  }}
                >
                  <span style={{
                    position: "absolute", top: 0, left: 0, right: 0, height: "50%",
                    background: "linear-gradient(180deg,rgba(255,255,255,0.15),transparent)",
                    borderRadius: "14px 14px 0 0", pointerEvents: "none",
                  }} />
                  <motion.span
                    animate={{ x: ["-120%", "220%"] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "linear", repeatDelay: 1.5 }}
                    style={{
                      position: "absolute", inset: 0, width: "30%",
                      background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent)",
                      transform: "skewX(-15deg)", pointerEvents: "none",
                    }}
                  />
                  Say Hello ✉️
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.4, repeat: Infinity }}
                    style={{ fontSize: "16px" }}
                  >
                    →
                  </motion.span>
                </motion.a>
              </Reveal>
            </div>
          </div>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            style={{
              marginTop: "72px", paddingTop: "28px",
              borderTop: "1px solid rgba(45,212,191,0.07)",
              display: "flex", justifyContent: "space-between",
              alignItems: "center", flexWrap: "wrap", gap: "12px",
            }}
          >
            <span style={{
              fontFamily: "'Syne', sans-serif", fontWeight: 700,
              fontSize: "13px", color: "rgba(255,255,255,0.2)", letterSpacing: "0.05em",
            }}>
              &lt;SRIRAM_DEV/&gt;
            </span>
            <span style={{
              fontFamily: "'Inter', sans-serif", fontSize: "12px",
              color: "rgba(148,163,184,0.25)", fontWeight: 300,
            }}>
              © 2025 Sriram · Designed with passion, built with precision
            </span>
          </motion.div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .contact-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>
    </>
  )
}