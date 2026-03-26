"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

/* ─────────────────────────────────────────
   Canvas: Floating Particle Network
   Dots drift + connect when close + react to mouse
───────────────────────────────────────── */
function ParticleCanvas({ mouseX, mouseY }: { mouseX: number; mouseY: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouse = useRef({ x: mouseX, y: mouseY })

  useEffect(() => {
    mouse.current = { x: mouseX, y: mouseY }
  }, [mouseX, mouseY])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")!
    let animId: number

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener("resize", resize)

    // Particles
    const COUNT = 72
    type P = { x: number; y: number; vx: number; vy: number; r: number; opacity: number }
    const particles: P[] = Array.from({ length: COUNT }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 0.6,
      opacity: Math.random() * 0.5 + 0.2,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Mouse repulsion + attraction
      const mx = mouse.current.x
      const my = mouse.current.y

      particles.forEach((p) => {
        const dx = p.x - mx
        const dy = p.y - my
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 130) {
          const force = (130 - dist) / 130
          p.vx += (dx / dist) * force * 0.12
          p.vy += (dy / dist) * force * 0.12
        }

        // Speed cap
        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
        if (speed > 1.8) { p.vx = (p.vx / speed) * 1.8; p.vy = (p.vy / speed) * 1.8 }

        p.x += p.vx
        p.y += p.vy

        // Wrap edges
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0

        // Draw dot
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(45, 212, 191, ${p.opacity})`
        ctx.fill()
      })

      // Draw connections
      for (let i = 0; i < COUNT; i++) {
        for (let j = i + 1; j < COUNT; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 110) {
            const alpha = (1 - dist / 110) * 0.18
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(45, 212, 191, ${alpha})`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }

        // Connect to mouse
        const dx = particles[i].x - mx
        const dy = particles[i].y - my
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 160) {
          const alpha = (1 - dist / 160) * 0.35
          ctx.beginPath()
          ctx.moveTo(particles[i].x, particles[i].y)
          ctx.lineTo(mx, my)
          ctx.strokeStyle = `rgba(20, 184, 166, ${alpha})`
          ctx.lineWidth = 0.9
          ctx.stroke()
        }
      }

      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener("resize", resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
    />
  )
}

/* ─────────────────────────────────────────
   Floating Orbs — react to mouse position
───────────────────────────────────────── */
function Orbs({ mouseX, mouseY, centerX, centerY }: { mouseX: number; mouseY: number; centerX: number; centerY: number }) {
  const orbs = [
    { size: 520, baseX: "15%",  baseY: "20%",  color: "rgba(20,184,166,0.11)",   speed: 0.022 },
    { size: 380, baseX: "75%",  baseY: "65%",  color: "rgba(6,182,212,0.09)",    speed: -0.016 },
    { size: 280, baseX: "60%",  baseY: "15%",  color: "rgba(16,185,129,0.08)",   speed: 0.018 },
    { size: 200, baseX: "30%",  baseY: "78%",  color: "rgba(45,212,191,0.09)",   speed: -0.012 },
  ]

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
      {orbs.map((orb, i) => {
        const offsetX = (mouseX - centerX) * orb.speed
        const offsetY = (mouseY - centerY) * orb.speed
        return (
          <motion.div
            key={i}
            animate={{ x: offsetX, y: offsetY }}
            transition={{ type: "spring", stiffness: 60, damping: 25 }}
            style={{
              position: "absolute",
              left: orb.baseX, top: orb.baseY,
              width: orb.size, height: orb.size,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${orb.color}, transparent 70%)`,
              filter: "blur(55px)",
              transform: "translate(-50%, -50%)",
            }}
          />
        )
      })}
    </div>
  )
}

/* ─────────────────────────────────────────
   Typewriter for the role text
───────────────────────────────────────── */
function Typewriter({ words }: { words: string[] }) {
  const [wordIdx, setWordIdx] = useState(0)
  const [displayed, setDisplayed] = useState("")
  const [deleting, setDeleting] = useState(false)
  const [pause, setPause] = useState(false)

  useEffect(() => {
    if (pause) {
      const t = setTimeout(() => setPause(false), 1400)
      return () => clearTimeout(t)
    }
    const current = words[wordIdx]
    if (!deleting && displayed.length < current.length) {
      const t = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 72)
      return () => clearTimeout(t)
    }
    if (!deleting && displayed.length === current.length) {
      setPause(true); setDeleting(true)
      return
    }
    if (deleting && displayed.length > 0) {
      const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 38)
      return () => clearTimeout(t)
    }
    if (deleting && displayed.length === 0) {
      setDeleting(false)
      setWordIdx((prev) => (prev + 1) % words.length)
    }
  }, [displayed, deleting, pause, wordIdx, words])

  return (
    <span>
      {displayed}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
        style={{ display: "inline-block", marginLeft: "2px", color: "#2dd4bf" }}
      >|</motion.span>
    </span>
  )
}

/* ─────────────────────────────────────────
   Stat chip
───────────────────────────────────────── */
function Chip({ label }: { label: string }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.07, y: -2 }}
      style={{
        display: "inline-block",
        padding: "6px 14px",
        borderRadius: "999px",
        background: "rgba(20,184,166,0.1)",
        border: "1px solid rgba(45,212,191,0.22)",
        color: "rgba(153,246,228,0.9)",
        fontSize: "12px",
        fontFamily: "'Inter', sans-serif",
        fontWeight: 500,
        letterSpacing: "0.04em",
        cursor: "default",
        backdropFilter: "blur(8px)",
      }}
    >
      {label}
    </motion.span>
  )
}

/* ─────────────────────────────────────────
   MAIN HERO
───────────────────────────────────────── */
export default function Hero() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 })
  const [center, setCenter] = useState({ x: 0, y: 0 })

  useEffect(() => {
    if (typeof window === "undefined") return
    setCenter({ x: window.innerWidth / 2, y: window.innerHeight / 2 })
    setMouse({ x: window.innerWidth / 2, y: window.innerHeight / 2 })

    const handleMove = (e: MouseEvent) => setMouse({ x: e.clientX, y: e.clientY })
    const handleResize = () => setCenter({ x: window.innerWidth / 2, y: window.innerHeight / 2 })

    window.addEventListener("mousemove", handleMove)
    window.addEventListener("resize", handleResize)
    return () => {
      window.removeEventListener("mousemove", handleMove)
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  // Smooth spring for tilt card effect
  const springX = useSpring(useMotionValue(0), { stiffness: 80, damping: 20 })
  const springY = useSpring(useMotionValue(0), { stiffness: 80, damping: 20 })

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    springX.set(((e.clientX - cx) / (rect.width  / 2)) * 6)
    springY.set(((e.clientY - cy) / (rect.height / 2)) * -6)
  }
  const resetCard = () => { springX.set(0); springY.set(0) }

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.13, delayChildren: 0.3 } },
  }

  const item = {
    hidden: { opacity: 0, y: 32, filter: "blur(8px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.75,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      },
    },
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@800;900&family=Syne:wght@700;800&family=Inter:wght@300;400;500&display=swap');

        .hero-name  { font-family: 'Syne', sans-serif; font-weight: 800; }
        .hero-body  { font-family: 'Inter', sans-serif; }
        .logo-font  { font-family: 'Orbitron', monospace; font-weight: 900; }

        /* Aurora base — deep dark teal-ocean */
        .aurora-bg {
          background: linear-gradient(
            135deg,
            #020d0f 0%,
            #051418 20%,
            #071c20 40%,
            #040e12 60%,
            #050f13 80%,
            #030b0e 100%
          );
        }

        /* Subtle noise grain overlay */
        .grain::after {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
          background-repeat: repeat;
          background-size: 180px 180px;
          opacity: 0.028;
          pointer-events: none;
        }

        /* Scroll indicator bounce */
        @keyframes bounce-y {
          0%, 100% { transform: translateY(0);   }
          50%       { transform: translateY(7px); }
        }
        .bounce { animation: bounce-y 1.6s ease-in-out infinite; }

        /* Glow ring on CTA */
        @keyframes ring-pulse {
          0%, 100% { box-shadow: 0 0 0 0   rgba(20,184,166,0.45), 0 6px 28px rgba(20,184,166,0.28); }
          50%       { box-shadow: 0 0 0 6px rgba(20,184,166,0.08), 0 6px 32px rgba(20,184,166,0.42); }
        }
        .cta-primary { animation: ring-pulse 3s ease-in-out infinite; }
      `}</style>

      <section
        className="aurora-bg grain"
        style={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          overflow: "hidden",
          paddingTop: "80px",
        }}
      >
        {/* ── Layer 1: Particle canvas ── */}
        <ParticleCanvas mouseX={mouse.x} mouseY={mouse.y} />

        {/* ── Layer 2: Floating aurora orbs ── */}
        <Orbs mouseX={mouse.x} mouseY={mouse.y} centerX={center.x} centerY={center.y} />

        {/* ── Layer 3: Subtle grid lines ── */}
        <div
          style={{
            position: "absolute", inset: 0, pointerEvents: "none",
            backgroundImage:
              "linear-gradient(rgba(20,184,166,0.05) 1px, transparent 1px)," +
              "linear-gradient(90deg, rgba(20,184,166,0.05) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        {/* ── Layer 4: Vignette edges ── */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          background: "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, rgba(2,10,12,0.75) 100%)",
        }} />

        {/* ── Content card (tilt on mouse) ── */}
        <motion.div
          style={{ rotateX: springY, rotateY: springX, transformPerspective: 1200, position: "relative", zIndex: 10 }}
          onMouseMove={handleCardMove}
          onMouseLeave={resetCard}
        >
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", maxWidth: "720px", padding: "0 24px" }}
          >


            {/* ── Name ── */}
            <motion.div variants={item} style={{ marginTop: "32px" }}>
              <h1
                className="hero-name"
                style={{
                  fontSize: "clamp(2rem, 5.5vw, 4rem)",
                  lineHeight: 1.1,
                  letterSpacing: "-0.02em",
                  color: "#ffffff",
                  marginBottom: "4px",
                  textShadow:
                    "0 0 40px rgba(20,184,166,0.3)," +
                    "0 0 80px rgba(20,184,166,0.12)," +
                    "0 2px 4px rgba(0,0,0,0.5)",
                }}
              >
                Hi, I'm{" "}
                <span style={{
                  background: "linear-gradient(135deg, #5eead4 0%, #2dd4bf 40%, #14b8a6 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}>
                  Sriram
                </span>
              </h1>
            </motion.div>

            {/* ── Typewriter role ── */}
            <motion.div variants={item}>
              <p
                className="logo-font"
                style={{
                  fontSize: "clamp(0.9rem, 2.5vw, 1.2rem)",
                  color: "rgba(94,234,212,0.75)",
                  letterSpacing: "0.2em",
                  marginTop: "16px",
                  marginBottom: "20px",
                  minHeight: "2em",
                }}
              >
                <Typewriter words={["Junior UI Developer", "Figma to Code"]} />
              </p>
            </motion.div>

            {/* ── Description ── */}
            <motion.div variants={item}>
              <p
                className="hero-body"
                style={{
                  fontSize: "clamp(0.9rem, 1.8vw, 1.05rem)",
                  color: "rgba(148,163,184,0.8)",
                  lineHeight: 1.75,
                  fontWeight: 300,
                  maxWidth: "520px",
                  marginBottom: "36px",
                }}
              >
                I build responsive, pixel-perfect web interfaces using{" "}
                <span style={{ color: "rgba(94,234,212,0.9)", fontWeight: 500 }}>HTML</span>, CSS, Bootstrap, JavaScript,{" "}
                <span style={{ color: "rgba(94,234,212,0.9)", fontWeight: 500 }}>React.js</span> and{" "}
                <span style={{ color: "rgba(94,234,212,0.9)", fontWeight: 500 }}>Magento Frontend</span> —
                converting Figma designs into living, breathing experiences.
              </p>
            </motion.div>

            {/* ── Skill chips ── */}
            <motion.div variants={item}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center", marginBottom: "40px" }}>
                {["React.js", "Magento UI", "Figma → Code", "Bootstrap", "JavaScript"].map((s, i) => (
                  <motion.div key={s} transition={{ delay: i * 0.06 + 0.9 }}>
                    <Chip label={s} />
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* ── CTAs ── */}
            <motion.div variants={item}>
              <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", justifyContent: "center" }}>

                {/* Primary */}
                <motion.a
                  href="#projects"
                  whileHover={{ scale: 1.06, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  className="cta-primary hero-body"
                  style={{
                    display: "inline-flex", alignItems: "center", gap: "8px",
                    padding: "13px 30px",
                    borderRadius: "14px",
                    background: "linear-gradient(135deg, #0d9488 0%, #14b8a6 50%, #2dd4bf 100%)",
                    color: "#fff",
                    fontWeight: 600,
                    fontSize: "14px",
                    letterSpacing: "0.04em",
                    textDecoration: "none",
                    border: "1px solid rgba(255,255,255,0.2)",
                    position: "relative", overflow: "hidden",
                  }}
                >
                  {/* Shine */}
                  <span style={{
                    position: "absolute", top: 0, left: 0, right: 0, height: "50%",
                    background: "linear-gradient(180deg,rgba(255,255,255,0.18),transparent)",
                    borderRadius: "14px 14px 0 0", pointerEvents: "none",
                  }} />
                  View My Work
                  <span style={{ fontSize: "16px" }}>→</span>
                </motion.a>

                {/* Secondary (glass) */}
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.06, y: -2, borderColor: "rgba(45,212,191,0.5)", color: "#5eead4" }}
                  whileTap={{ scale: 0.96 }}
                  className="hero-body"
                  style={{
                    display: "inline-flex", alignItems: "center", gap: "8px",
                    padding: "13px 30px",
                    borderRadius: "14px",
                    background: "rgba(255,255,255,0.04)",
                    backdropFilter: "blur(12px)",
                    color: "rgba(153,246,228,0.8)",
                    fontWeight: 500,
                    fontSize: "14px",
                    letterSpacing: "0.04em",
                    textDecoration: "none",
                    border: "1px solid rgba(20,184,166,0.25)",
                    transition: "all 0.25s ease",
                  }}
                >
                  Contact Me
                </motion.a>
              </div>
            </motion.div>

            {/* ── Scroll indicator — inline below buttons ── */}
            <motion.div
              variants={item}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px",
                marginTop: "36px",
              }}
            >
              <span
                className="hero-body"
                style={{
                  fontSize: "11px",
                  color: "rgba(94,234,212,0.5)",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  fontWeight: 500,
                }}
              >
                Scroll
              </span>
              <motion.div
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  width: "22px", height: "36px", borderRadius: "11px",
                  border: "1.5px solid rgba(45,212,191,0.35)",
                  display: "flex", justifyContent: "center", paddingTop: "6px",
                }}
              >
                <motion.div
                  animate={{ opacity: [1, 0.2, 1], y: [0, 8, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                  style={{
                    width: "3px", height: "7px", borderRadius: "2px",
                    background: "rgba(45,212,191,0.8)",
                  }}
                />
              </motion.div>
            </motion.div>

          </motion.div>
        </motion.div>


      </section>
    </>
  )
}