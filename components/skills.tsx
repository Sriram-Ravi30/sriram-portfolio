"use client"

import { useRef, useState, useEffect } from "react"
import { motion, useInView, useScroll, useTransform, useMotionValue, animate } from "framer-motion"

/* ── Animated counter ── */
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const isDecimal = !Number.isInteger(to)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(v) {
        if (ref.current) {
          ref.current.textContent = isDecimal
            ? parseFloat(v.toFixed(1)) + suffix
            : Math.round(v) + suffix
        }
      },
    })
    return () => controls.stop()
  }, [inView, to, suffix, isDecimal])

  return <span ref={ref}>0{suffix}</span>
}

/* ── Floating orbit ring ── */
function OrbitRing({ skills, radius, duration, color, clockwise = true }: {
  skills: string[]
  radius: number
  duration: number
  color: string
  clockwise?: boolean
}) {
  const size = radius * 2
  const rotation = useMotionValue(0)

  useEffect(() => {
    const end = clockwise ? 360 : -360
    let start = 0
    let startTime: number | null = null

    const tick = (now: number) => {
      if (!startTime) startTime = now
      const elapsed = now - startTime
      const progress = (elapsed % (duration * 1000)) / (duration * 1000)
      rotation.set(start + end * progress)
      id = requestAnimationFrame(tick)
    }

    let id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [clockwise, duration, rotation])

  // Each pill counter-rotates by the negative of the ring rotation
  const counterRotations = skills.map(() => useTransform(rotation, (v) => -v))

  return (
    <div style={{
      position: "absolute",
      width: size,
      height: size,
      top: "50%",
      left: "50%",
      marginTop: -radius,
      marginLeft: -radius,
    }}>
      {/* Dashed ring */}
      <div style={{
        position: "absolute",
        inset: 0,
        borderRadius: "50%",
        border: `1px dashed ${color}22`,
      }} />

      {/* Spinning container */}
      <motion.div
        style={{ position: "absolute", inset: 0, rotate: rotation }}
      >
        {skills.map((skill, i) => {
          const angleDeg = (360 / skills.length) * i
          const angleRad = (angleDeg * Math.PI) / 180
          const x = radius + radius * Math.cos(angleRad - Math.PI / 2)
          const y = radius + radius * Math.sin(angleRad - Math.PI / 2)
          return (
            <motion.div
              key={skill}
              style={{
                position: "absolute",
                left: x,
                top: y,
                x: "-50%",
                y: "-50%",
                rotate: counterRotations[i],
              }}
            >
              <div style={{
                padding: "4px 11px",
                borderRadius: "999px",
                background: `${color}12`,
                border: `1px solid ${color}30`,
                color: color,
                fontSize: "10px",
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                letterSpacing: "0.04em",
                whiteSpace: "nowrap",
                backdropFilter: "blur(8px)",
                boxShadow: `0 0 10px ${color}18`,
              }}>
                {skill}
              </div>
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  )
}

const skills = [
  { name: "HTML",              level: 95, category: "Core"      },
  { name: "CSS",               level: 90, category: "Core"      },
  { name: "JavaScript",        level: 85, category: "Core"      },
  { name: "React.js",          level: 82, category: "Framework" },
  { name: "Magento UI",        level: 88, category: "Platform"  },
  { name: "Bootstrap",         level: 87, category: "Framework" },
  { name: "Figma",             level: 80, category: "Design"    },
  { name: "Responsive Design", level: 93, category: "Core"      },
]

/* ── Horizontal skill bar ── */
function SkillBar({ skill, index }: { skill: typeof skills[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-5%" })
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ cursor: "default" }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "7px" }}>
        <span style={{
          fontFamily: "'Syne', sans-serif", fontWeight: 700,
          fontSize: "13px", color: hovered ? "#2dd4bf" : "rgba(226,232,240,0.85)",
          transition: "color 0.25s", letterSpacing: "0.01em",
        }}>
          {skill.name}
        </span>
        <span style={{
          fontFamily: "'Inter', sans-serif", fontWeight: 600,
          fontSize: "11px", color: "#2dd4bf", opacity: hovered ? 1 : 0.6,
          transition: "opacity 0.25s",
        }}>
          {skill.level}%
        </span>
      </div>

      {/* Track */}
      <div style={{ height: "4px", borderRadius: "999px", background: "rgba(255,255,255,0.05)", overflow: "hidden" }}>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : {}}
          transition={{ duration: 1.2, delay: index * 0.07 + 0.2, ease: [0.22, 1, 0.36, 1] }}
          style={{
            height: "100%",
            borderRadius: "999px",
            background: hovered
              ? "linear-gradient(90deg, #0d9488, #2dd4bf, #67e8f9)"
              : "linear-gradient(90deg, #0d9488, #2dd4bf)",
            boxShadow: hovered ? "0 0 10px rgba(45,212,191,0.5)" : "none",
            transition: "box-shadow 0.3s, background 0.3s",
            position: "relative",
          }}
        >
          {/* Moving shimmer */}
          {hovered && (
            <motion.div
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
              style={{
                position: "absolute", inset: 0, width: "40%",
                background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)",
              }}
            />
          )}
        </motion.div>
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] })
  const orbY = useTransform(scrollYProgress, [0, 1], [-50, 50])

  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, margin: "-10%" })

  const leftRef = useRef(null)
  const leftInView = useInView(leftRef, { once: true, margin: "-10%" })

  const rightRef = useRef(null)
  const rightInView = useInView(rightRef, { once: true, margin: "-10%" })

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Inter:wght@300;400;500;600&display=swap');
      `}</style>

      <section
        id="skills"
        ref={sectionRef}
        style={{
          position: "relative",
          background: "linear-gradient(180deg, #020d0f 0%, #040e12 60%, #071c20 100%)",
          overflow: "hidden",
          padding: "130px 24px",
        }}
      >

        {/* ── Deep background glow ── */}
        <motion.div style={{
          y: orbY,
          position: "absolute", top: "20%", left: "50%", transform: "translateX(-50%)",
          width: "700px", height: "500px",
          background: "radial-gradient(ellipse, rgba(20,184,166,0.05) 0%, transparent 70%)",
          filter: "blur(40px)", pointerEvents: "none",
        }} />

        {/* ── Grid ── */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          backgroundImage:
            "linear-gradient(rgba(20,184,166,0.035) 1px, transparent 1px)," +
            "linear-gradient(90deg, rgba(20,184,166,0.035) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }} />

        <div style={{ maxWidth: "1160px", margin: "0 auto", position: "relative", zIndex: 1 }}>

          {/* ── Section header ── */}
          <div ref={headerRef} style={{ marginBottom: "72px", textAlign: "center" }}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", marginBottom: "20px" }}
            >
              <span style={{ width: "32px", height: "1px", background: "#2dd4bf" }} />
              <span style={{
                fontFamily: "'Inter', sans-serif", fontSize: "11px",
                color: "rgba(45,212,191,0.7)", letterSpacing: "0.3em",
                textTransform: "uppercase", fontWeight: 500,
              }}>Expertise</span>
              <span style={{ width: "32px", height: "1px", background: "#2dd4bf" }} />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
              animate={headerInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              style={{
                fontFamily: "'Syne', sans-serif", fontWeight: 800,
                fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
                lineHeight: 1.1, letterSpacing: "-0.02em",
                color: "#fff", margin: 0,
              }}
            >
              Tools I master{" "}
              <span style={{
                background: "linear-gradient(135deg, #5eead4, #2dd4bf, #14b8a6)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
              }}>every day.</span>
            </motion.h2>
          </div>

          {/* ══════════════════════════════════
              BENTO GRID
          ══════════════════════════════════ */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "auto auto", gap: "20px" }} className="skills-bento">

            {/* ── CELL 1: Orbit visual (large, spans rows) ── */}
            <motion.div
              ref={leftRef}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={leftInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              style={{
                gridRow: "1 / 3",
                borderRadius: "24px",
                background: "rgba(5,18,22,0.85)",
                border: "1px solid rgba(45,212,191,0.12)",
                backdropFilter: "blur(16px)",
                position: "relative",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Radial glow center */}
              <div style={{
                position: "absolute", inset: 0,
                background: "radial-gradient(ellipse 60% 55% at 50% 45%, rgba(20,184,166,0.08), transparent 70%)",
              }} />

              {/* ── Fixed-height solar zone ── */}
              <div style={{
                position: "relative",
                width: "100%",
                height: "480px",
                flexShrink: 0,
              }}>
                {/* Orbit rings */}
                <div style={{ position: "absolute", inset: 0 }}>
                  <OrbitRing skills={["HTML", "CSS"]}              radius={55}  duration={12} color="#2dd4bf" clockwise={true}  />
                  <OrbitRing skills={["React.js", "Bootstrap"]}    radius={105} duration={20} color="#22d3ee" clockwise={false} />
                  <OrbitRing skills={["Magento", "Figma"]}         radius={158} duration={30} color="#34d399" clockwise={true}  />
                  <OrbitRing skills={["JavaScript", "Responsive"]} radius={212} duration={42} color="#a78bfa" clockwise={false} />
                </div>

                {/* Center icon */}
                <div style={{
                  position: "absolute", inset: 0,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  pointerEvents: "none", zIndex: 2,
                }}>
                  <motion.div
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    style={{
                      width: "52px", height: "52px",
                      borderRadius: "16px",
                      background: "rgba(45,212,191,0.12)",
                      border: "1px solid rgba(45,212,191,0.35)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "22px",
                      boxShadow: "0 0 28px rgba(45,212,191,0.22)",
                    }}
                  >
                    ⚡
                  </motion.div>
                </div>
              </div>

              {/* ── Bottom label — always below the solar zone ── */}
              <div style={{
                position: "relative",
                zIndex: 2,
                padding: "28px 32px 36px",
                borderTop: "1px solid rgba(45,212,191,0.07)",
              }}>
                <div style={{
                  fontFamily: "'Syne', sans-serif", fontWeight: 800,
                  fontSize: "1.5rem", color: "#fff", marginBottom: "8px",
                }}>
                  Built to craft{" "}
                  <span style={{
                    background: "linear-gradient(90deg, #5eead4, #2dd4bf)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                  }}>great UI.</span>
                </div>
                <p style={{
                  fontFamily: "'Inter', sans-serif", fontSize: "13px",
                  color: "rgba(148,163,184,0.6)", lineHeight: 1.6, fontWeight: 300, margin: 0,
                }}>
                  Every skill in orbit serves one purpose — building interfaces that are fast, clean and pixel-perfect.
                </p>
              </div>

              {/* Corner top-right glow */}
              <div style={{
                position: "absolute", top: 0, right: 0,
                width: "160px", height: "160px",
                background: "radial-gradient(circle at top right, rgba(45,212,191,0.08), transparent 70%)",
              }} />
            </motion.div>

            {/* ── CELL 2: Skill bars ── */}
            <motion.div
              ref={rightRef}
              initial={{ opacity: 0, x: 40 }}
              animate={rightInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              style={{
                borderRadius: "24px",
                background: "rgba(5,18,22,0.85)",
                border: "1px solid rgba(45,212,191,0.12)",
                backdropFilter: "blur(16px)",
                padding: "32px",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div style={{
                position: "absolute", top: 0, right: 0,
                width: "120px", height: "120px",
                background: "radial-gradient(circle at top right, rgba(34,211,238,0.08), transparent 70%)",
              }} />

              <div style={{
                fontFamily: "'Inter', sans-serif", fontSize: "11px",
                color: "rgba(45,212,191,0.65)", letterSpacing: "0.25em",
                textTransform: "uppercase", fontWeight: 500, marginBottom: "24px",
              }}>
                Proficiency
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {skills.map((s, i) => <SkillBar key={s.name} skill={s} index={i} />)}
              </div>
            </motion.div>

            {/* ── CELL 3: 3 stat cards row ── */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "14px" }}>
              {[
                { value: 2.5, suffix: "+", label: "Years Exp.", icon: "🗓" },
                { value: 4,  suffix: "+", label: "Projects",   icon: "🚀" },
                { value: 6,   suffix: "+", label: "Tech Stack",  icon: "⚙️" },
              ].map((stat, i) => {
                const ref = useRef(null)
                const inView = useInView(ref, { once: true })
                return (
                  <motion.div
                    key={stat.label}
                    ref={ref}
                    initial={{ opacity: 0, y: 24 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -4, borderColor: "rgba(45,212,191,0.3)" }}
                    style={{
                      borderRadius: "18px",
                      background: "rgba(5,18,22,0.85)",
                      border: "1px solid rgba(45,212,191,0.1)",
                      backdropFilter: "blur(12px)",
                      padding: "24px 16px",
                      textAlign: "center",
                      cursor: "default",
                      position: "relative",
                      overflow: "hidden",
                      transition: "border-color 0.3s",
                    }}
                  >
                    <div style={{ fontSize: "22px", marginBottom: "8px" }}>{stat.icon}</div>
                    <div style={{
                      fontFamily: "'Syne', sans-serif", fontWeight: 800,
                      fontSize: "1.8rem", color: "#2dd4bf", lineHeight: 1,
                      marginBottom: "6px", textShadow: "0 0 20px rgba(45,212,191,0.3)",
                    }}>
                      <Counter to={stat.value} suffix={stat.suffix} />
                    </div>
                    <div style={{
                      fontFamily: "'Inter', sans-serif", fontSize: "10px",
                      color: "rgba(148,163,184,0.55)", letterSpacing: "0.15em",
                      textTransform: "uppercase", fontWeight: 500,
                    }}>
                      {stat.label}
                    </div>
                    {/* bottom line */}
                    <div style={{
                      position: "absolute", bottom: 0, left: "20%", right: "20%", height: "1px",
                      background: "linear-gradient(90deg, transparent, rgba(45,212,191,0.25), transparent)",
                    }} />
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* ── Scrolling marquee ── */}
          <div style={{ marginTop: "64px", overflow: "hidden", borderTop: "1px solid rgba(45,212,191,0.07)", paddingTop: "28px" }}>
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              style={{ display: "flex", gap: "56px", whiteSpace: "nowrap" }}
            >
              {[...Array(2)].flatMap(() =>
                skills.map((s) => (
                  <span key={Math.random()} style={{
                    fontFamily: "'Syne', sans-serif", fontWeight: 700,
                    fontSize: "12px", color: "rgba(45,212,191,0.12)",
                    letterSpacing: "0.2em", textTransform: "uppercase",
                  }}>
                    {s.name} &nbsp;·
                  </span>
                ))
              )}
            </motion.div>
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .skills-bento { grid-template-columns: 1fr !important; }
          }
          @media (max-width: 1024px) and (min-width: 769px) {
            .solar-label { padding-top: 48px !important; }
          }
        `}</style>
      </section>
    </>
  )
}