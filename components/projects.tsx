"use client"

import { useRef, useState } from "react"
import { motion, useInView, useScroll, useTransform } from "framer-motion"

const projects = [
  {
    id: "01",
    title: "Magento Ecommerce UI",
    desc: "Built a fully responsive ecommerce storefront on Magento with custom theme components, optimised PDP/PLP pages, and a seamless cart experience.",
    tags: ["Magento", "HTML/CSS", "JavaScript", "Responsive"],
    color: "#2dd4bf",
    icon: "🛒",
    size: "large",
    stat: { value: "100%", label: "Figma Accuracy" },
  },
  {
    id: "02",
    title: "Warehouse Chatbot AI",
    desc: "Conversational AI tool for warehouse admins to query shipping details, track orders and pull inventory reports — no SQL needed, just plain English.",
    tags: ["Javascript", "HTML", "CSS", "Bootstrap"],
    color: "#22d3ee",
    icon: "🤖",
    size: "small",
    stat: { value: "0 SQL", label: "Required" },
  },
  {
    id: "03",
    title: "Landing Page Design",
    desc: "Converted a multi-section Figma design into a pixel-perfect, fully responsive production website with smooth scroll animations.",
    tags: ["Figma", "HTML/CSS", "JavaScript", "Animations", "React.js"],
    color: "#a78bfa",
    icon: "✦",
    size: "small",
    stat: { value: "3x", label: "Faster Delivery" },
  },
]

/* ── Tag chip ── */
function Tag({ label, color }: { label: string; color: string }) {
  return (
    <span style={{
      display: "inline-block",
      padding: "3px 10px",
      borderRadius: "999px",
      background: `${color}10`,
      border: `1px solid ${color}28`,
      color: `${color}cc`,
      fontSize: "10px",
      fontFamily: "'Inter', sans-serif",
      fontWeight: 600,
      letterSpacing: "0.05em",
      whiteSpace: "nowrap",
    }}>
      {label}
    </span>
  )
}

/* ── Project Card ── */
function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-8%" })
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, filter: "blur(8px)" }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.75, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: "22px",
        background: hovered ? "rgba(8,24,28,0.98)" : "rgba(5,18,22,0.85)",
        border: `1px solid ${hovered ? project.color + "35" : "rgba(45,212,191,0.1)"}`,
        backdropFilter: "blur(16px)",
        position: "relative",
        overflow: "hidden",
        cursor: "default",
        transition: "background 0.35s, border-color 0.35s",
        display: "flex",
        flexDirection: "column",
        padding: "32px",
        gap: "20px",
      }}
    >
      {/* Top glow line */}
      <motion.div
        animate={{ scaleX: hovered ? 1 : 0, opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.35 }}
        style={{
          position: "absolute", top: 0, left: "8%", right: "8%", height: "1.5px",
          background: `linear-gradient(90deg, transparent, ${project.color}, transparent)`,
          transformOrigin: "center", borderRadius: "1px",
        }}
      />

      {/* Corner radial glow */}
      <div style={{
        position: "absolute", top: 0, right: 0,
        width: "180px", height: "180px",
        background: `radial-gradient(circle at top right, ${project.color}${hovered ? "14" : "08"}, transparent 70%)`,
        transition: "opacity 0.4s",
      }} />

      {/* ── Header row ── */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        {/* Icon badge */}
        <motion.div
          animate={{ scale: hovered ? 1.08 : 1 }}
          transition={{ duration: 0.3 }}
          style={{
            width: "48px", height: "48px",
            borderRadius: "14px",
            background: `${project.color}12`,
            border: `1px solid ${project.color}28`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "20px",
            boxShadow: hovered ? `0 0 18px ${project.color}28` : "none",
            transition: "box-shadow 0.35s",
            flexShrink: 0,
          }}
        >
          {project.icon}
        </motion.div>

        {/* Project number */}
        <span style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 800,
          fontSize: "2.5rem",
          color: `${project.color}10`,
          lineHeight: 1,
          userSelect: "none",
          transition: "color 0.35s",
          ...(hovered && { color: `${project.color}18` }),
        }}>
          {project.id}
        </span>
      </div>

      {/* ── Title ── */}
      <div>
        <h3 style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 800,
          fontSize: "1.2rem",
          color: hovered ? "#fff" : "rgba(226,232,240,0.9)",
          margin: "0 0 10px",
          letterSpacing: "-0.01em",
          lineHeight: 1.25,
          transition: "color 0.25s",
        }}>
          {project.title}
        </h3>
        <p style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "13px",
          color: "rgba(148,163,184,0.7)",
          lineHeight: 1.7,
          fontWeight: 300,
          margin: 0,
        }}>
          {project.desc}
        </p>
      </div>

      {/* ── Stat highlight ── */}
      <div style={{
        display: "flex", alignItems: "center", gap: "12px",
        padding: "12px 16px",
        borderRadius: "12px",
        background: `${project.color}08`,
        border: `1px solid ${project.color}18`,
      }}>
        <span style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 800,
          fontSize: "1.4rem",
          color: project.color,
          textShadow: `0 0 16px ${project.color}40`,
        }}>
          {project.stat.value}
        </span>
        <span style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "11px",
          color: "rgba(148,163,184,0.55)",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          fontWeight: 500,
        }}>
          {project.stat.label}
        </span>
      </div>

      {/* ── Tags ── */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
        {project.tags.map((t) => <Tag key={t} label={t} color={project.color} />)}
      </div>

    </motion.div>
  )
}

/* ── Main Projects ── */
export default function Projects() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] })
  const orbY1 = useTransform(scrollYProgress, [0, 1], [-60, 60])
  const orbY2 = useTransform(scrollYProgress, [0, 1], [40, -40])

  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, margin: "-10%" })

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Inter:wght@300;400;500;600&display=swap');
      `}</style>

      <section
        id="projects"
        ref={sectionRef}
        style={{
          position: "relative",
          background: "linear-gradient(180deg, #071c20 0%, #051418 50%, #020d0f 100%)",
          overflow: "hidden",
          padding: "130px 24px",
        }}
      >
        {/* Background orbs */}
        <motion.div style={{
          y: orbY1, position: "absolute", top: "15%", right: "-8%",
          width: "480px", height: "480px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(20,184,166,0.06), transparent 70%)",
          filter: "blur(60px)", pointerEvents: "none",
        }} />
        <motion.div style={{
          y: orbY2, position: "absolute", bottom: "10%", left: "-6%",
          width: "360px", height: "360px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(167,139,250,0.05), transparent 70%)",
          filter: "blur(50px)", pointerEvents: "none",
        }} />

        {/* Grid overlay */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          backgroundImage:
            "linear-gradient(rgba(20,184,166,0.03) 1px, transparent 1px)," +
            "linear-gradient(90deg, rgba(20,184,166,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }} />

        <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 1 }}>

          {/* ── Header ── */}
          <div ref={headerRef} style={{ marginBottom: "64px" }}>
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
              }}>Selected Work</span>
            </motion.div>

            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "20px" }}>
              <motion.h2
                initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                animate={headerInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  fontFamily: "'Syne', sans-serif", fontWeight: 800,
                  fontSize: "clamp(2rem, 4.5vw, 3.5rem)",
                  lineHeight: 1.1, letterSpacing: "-0.02em",
                  color: "#fff", margin: 0,
                }}
              >
                Projects I've{" "}
                <span style={{
                  background: "linear-gradient(135deg, #5eead4, #2dd4bf, #14b8a6)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                }}>
                  built.
                </span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0 }}
                animate={headerInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.35 }}
                style={{
                  fontFamily: "'Inter', sans-serif", fontSize: "13px",
                  color: "rgba(148,163,184,0.5)", maxWidth: "280px",
                  lineHeight: 1.65, fontWeight: 300,
                }}
              >
                A curated set of work reflecting quality interfaces, real-world problems and clean code.
              </motion.p>
            </div>
          </div>

          {/* ── Cards ── */}
          <div
            className="projects-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "18px",
            }}
          >
            {projects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>

          {/* ── Bottom CTA ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4 }}
            style={{ textAlign: "center", marginTop: "60px" }}
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: "inline-flex", alignItems: "center", gap: "8px",
                padding: "13px 32px", borderRadius: "14px",
                background: "rgba(45,212,191,0.08)",
                border: "1px solid rgba(45,212,191,0.22)",
                color: "#5eead4",
                fontFamily: "'Inter', sans-serif", fontWeight: 600,
                fontSize: "13px", letterSpacing: "0.05em",
                textDecoration: "none",
                backdropFilter: "blur(10px)",
                transition: "all 0.25s ease",
              }}
            >
              Let's build something together
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >→</motion.span>
            </motion.a>
          </motion.div>
        </div>

        {/* Responsive */}
        <style>{`
          @media (max-width: 900px) { .projects-grid { grid-template-columns: 1fr 1fr !important; } }
          @media (max-width: 580px) { .projects-grid { grid-template-columns: 1fr !important; } }
        `}</style>
      </section>
    </>
  )
}