"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence, useScroll } from "framer-motion"

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hovered, setHovered] = useState<string | null>(null)
  const { scrollY } = useScroll()

  useEffect(() => {
    const unsub = scrollY.on("change", (v) => setScrolled(v > 40))
    return () => unsub()
  }, [scrollY])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [menuOpen])

  const links = ["About", "Skills", "Projects", "Contact"]

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@800;900&family=Inter:wght@400;500;600&display=swap');

        .logo-font { font-family: 'Orbitron', monospace; font-weight: 900; }
        .nav-font  { font-family: 'Inter', sans-serif; }

        .crystal-glass {
          background: rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(20px) saturate(180%) brightness(1.05);
          -webkit-backdrop-filter: blur(20px) saturate(180%) brightness(1.05);
          border: 1.5px solid rgba(255, 255, 255, 0.5);
          box-shadow:
            0 0 0 1px rgba(45, 212, 191, 0.15),
            0 0 20px 2px rgba(45, 212, 191, 0.08),
            0 8px 32px rgba(0, 0, 0, 0.07),
            inset 0 1px 0 rgba(255, 255, 255, 1),
            inset 0 -1px 0 rgba(255, 255, 255, 0.4);
        }
        .crystal-glass-scrolled {
          background: rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(28px) saturate(200%) brightness(1.08);
          -webkit-backdrop-filter: blur(28px) saturate(200%) brightness(1.08);
          border: 1px solid rgba(255, 255, 255, 0.5);
          box-shadow:
            0 0 0 1.5px rgba(45, 212, 191, 0.22),
            0 0 28px 4px rgba(45, 212, 191, 0.10),
            0 12px 40px rgba(0, 0, 0, 0.09),
            inset 0 1px 0 rgba(255, 255, 255, 1),
            inset 0 -1px 0 rgba(255, 255, 255, 0.5);
        }

        .nav-link {
          position: relative;
          transition: color 0.2s;
          text-decoration: none;
        }
        .nav-link::before {
          content: '';
          position: absolute;
          inset: -4px -12px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0);
          border: 1px solid transparent;
          transition: background 0.22s, border-color 0.22s, box-shadow 0.22s;
          z-index: -1;
        }
        .nav-link:hover::before {
          background: rgba(45, 212, 191, 0.1);
          border-color: rgba(45, 212, 191, 0.28);
          box-shadow: 0 0 12px rgba(45, 212, 191, 0.12), inset 0 1px 0 rgba(255,255,255,0.08);
        }

        @keyframes glow-pulse {
          0%, 100% { box-shadow: 0 0 0 0px rgba(45,212,191,0.35), 0 4px 16px rgba(20,184,166,0.25); }
          50%       { box-shadow: 0 0 0 4px rgba(45,212,191,0.08), 0 4px 22px rgba(20,184,166,0.38); }
        }
        .cta-btn { animation: glow-pulse 3s ease-in-out infinite; }

        @keyframes dot-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.35; transform: scale(0.5); }
        }
        .dot-pulse { animation: dot-pulse 2.2s ease-in-out infinite; }

        .mobile-bg {
          background: rgba(5, 18, 22, 0.97);
          backdrop-filter: blur(32px) saturate(160%);
          -webkit-backdrop-filter: blur(32px) saturate(160%);
        }
      `}</style>

      <motion.div
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0,
          zIndex: 50,
          display: "flex",
          justifyContent: "center",
          padding: "14px 20px 0",
        }}
      >
        <motion.nav
          animate={{ maxWidth: scrolled ? "660px" : "860px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className={scrolled ? "crystal-glass-scrolled" : "crystal-glass"}
          style={{ width: "100%", borderRadius: "20px" }}
        >

          {/* ── DESKTOP: Logo | Links | CTA ── */}
          <div
            className="hidden md:grid"
            style={{
              gridTemplateColumns: "1fr auto 1fr",
              alignItems: "center",
              padding: "12px 22px",
              gap: "12px",
            }}
          >
            {/* Logo */}
            <motion.a
              href="#"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              style={{ display: "flex", alignItems: "center", gap: "5px", textDecoration: "none", justifySelf: "start" }}
            >
              <span style={{ fontFamily: "monospace", fontWeight: 900, fontSize: "15px", color: "#0d9488", lineHeight: 1 }}>
                {"<"}
              </span>
              <span
                className="logo-font"
                style={{ fontSize: "13px", color: "#f8fafc", letterSpacing: "0.12em", textShadow: "0 0 16px rgba(20,184,166,0.3)" }}
              >
                SRIRAM<span style={{ color: "#14b8a6" }}>_</span>DEV
              </span>
              <span style={{ fontFamily: "monospace", fontWeight: 900, fontSize: "15px", color: "#0d9488", lineHeight: 1 }}>
                {"/>"}
              </span>
              <span
                className="dot-pulse"
                style={{ display: "block", width: "6px", height: "6px", borderRadius: "50%", background: "#22c55e", marginLeft: "4px", boxShadow: "0 0 6px rgba(34,197,94,0.55)" }}
              />
            </motion.a>

            {/* Links */}
            <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
              {links.map((link, i) => (
                <motion.a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 + 0.28 }}
                  onMouseEnter={() => setHovered(link)}
                  onMouseLeave={() => setHovered(null)}
                  className="nav-link nav-font"
                  style={{
                    fontSize: "13px",
                    fontWeight: 500,
                    letterSpacing: "0.02em",
                    color: hovered === link ? "#2dd4bf" : "#cbd5e1",
                    padding: "7px 15px",
                    borderRadius: "10px",
                    display: "block",
                  }}
                >
                  {link}
                </motion.a>
              ))}
            </div>

            {/* Hire Me */}
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <motion.a
                href="#contact"
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.58 }}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                className="cta-btn nav-font"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  textDecoration: "none",
                  fontSize: "12px",
                  fontWeight: 600,
                  letterSpacing: "0.07em",
                  color: "#fff",
                  background: "linear-gradient(135deg, #0d9488 0%, #14b8a6 50%, #2dd4bf 100%)",
                  padding: "9px 20px",
                  borderRadius: "12px",
                  border: "1px solid rgba(255,255,255,0.38)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <span style={{
                  position: "absolute", top: 0, left: 0, right: 0, height: "50%",
                  background: "linear-gradient(180deg, rgba(255,255,255,0.22), transparent)",
                  borderRadius: "12px 12px 0 0", pointerEvents: "none",
                }} />
                <motion.span
                  animate={{ x: ["-120%", "220%"] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "linear", repeatDelay: 2 }}
                  style={{
                    position: "absolute", inset: 0, width: "30%",
                    background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent)",
                    transform: "skewX(-15deg)", pointerEvents: "none",
                  }}
                />
                Hire Me
                <span style={{ opacity: 0.75, fontSize: "11px" }}>↗</span>
              </motion.a>
            </div>
          </div>

          {/* ── MOBILE: Logo | Hamburger lines only ── */}
          <div
            className="flex md:hidden"
            style={{ alignItems: "center", justifyContent: "space-between", padding: "14px 20px" }}
          >
            {/* Logo */}
            <motion.a
              href="#"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              style={{ display: "flex", alignItems: "center", gap: "5px", textDecoration: "none" }}
            >
              <span style={{ fontFamily: "monospace", fontWeight: 900, fontSize: "15px", color: "#0d9488", lineHeight: 1 }}>{"<"}</span>
              <span className="logo-font" style={{ fontSize: "13px", color: "#f8fafc", letterSpacing: "0.12em", textShadow: "0 0 16px rgba(20,184,166,0.3)" }}>
                SRIRAM<span style={{ color: "#14b8a6" }}>_</span>DEV
              </span>
              <span style={{ fontFamily: "monospace", fontWeight: 900, fontSize: "15px", color: "#0d9488", lineHeight: 1 }}>{"/>"}</span>
              <span className="dot-pulse" style={{ display: "block", width: "6px", height: "6px", borderRadius: "50%", background: "#22c55e", marginLeft: "4px", boxShadow: "0 0 6px rgba(34,197,94,0.55)" }} />
            </motion.a>

            {/* Bare hamburger — no box, no border, just 3 lines */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              style={{
                background: "none",
                border: "none",
                padding: "6px",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                gap: "5px",
              }}
            >
              {[0, 1, 2].map((idx) => (
                <motion.span
                  key={idx}
                  animate={
                    idx === 0 ? (menuOpen ? { rotate: 45,  y: 6,  width: "22px" } : { rotate: 0,  y: 0, width: "22px" })
                  : idx === 1 ? (menuOpen ? { opacity: 0, scaleX: 0 }             : { opacity: 1, scaleX: 1 })
                  :             (menuOpen ? { rotate: -45, y: -6, width: "22px" } : { rotate: 0,  y: 0, width: "16px" })
                  }
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    display: "block",
                    width: idx === 2 ? "16px" : "22px",
                    height: "2px",
                    borderRadius: "2px",
                    background: "#0d9488",
                  }}
                />
              ))}
            </button>
          </div>

        </motion.nav>
      </motion.div>

      {/* ── MOBILE OVERLAY ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: "circle(0% at calc(100% - 2.7rem) 2.5rem)" }}
            animate={{ clipPath: "circle(170% at calc(100% - 2.7rem) 2.5rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 2.7rem) 2.5rem)" }}
            transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            className="mobile-bg"
            style={{ position: "fixed", inset: 0, zIndex: 40, display: "flex", justifyContent: "center", alignItems: "center" }}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ delay: 0.15, duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              style={{
                padding: "44px 64px", borderRadius: "28px",
                display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", minWidth: "300px",
                background: "rgba(5, 22, 26, 0.9)",
                border: "1px solid rgba(45,212,191,0.2)",
                backdropFilter: "blur(24px)",
                boxShadow: "0 0 0 1px rgba(45,212,191,0.06), 0 24px 64px rgba(0,0,0,0.5), inset 0 1px 0 rgba(45,212,191,0.12)",
              }}
            >
              {links.map((link, i) => (
                <motion.a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ delay: i * 0.06 + 0.18, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setMenuOpen(false)}
                  className="nav-font nav-link"
                  style={{
                    fontSize: "22px", fontWeight: 600, color: "#f8fafc",
                    letterSpacing: "0.04em", padding: "10px 28px",
                    borderRadius: "12px", width: "100%", textAlign: "center",
                  }}
                >
                  {link}
                </motion.a>
              ))}

              <motion.a
                href="#contact"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.44 }}
                onClick={() => setMenuOpen(false)}
                className="nav-font cta-btn"
                style={{
                  marginTop: "20px", fontSize: "13px", fontWeight: 600,
                  letterSpacing: "0.08em", padding: "12px 40px", borderRadius: "14px",
                  background: "linear-gradient(135deg, #0d9488 0%, #14b8a6 50%, #2dd4bf 100%)",
                  color: "#fff", textDecoration: "none",
                  border: "1px solid rgba(255,255,255,0.35)",
                  position: "relative", overflow: "hidden",
                }}
              >
                <span style={{ position: "absolute", top: 0, left: 0, right: 0, height: "50%", background: "linear-gradient(180deg,rgba(255,255,255,0.2),transparent)", pointerEvents: "none", borderRadius: "14px 14px 0 0" }} />
                Hire Me ↗
              </motion.a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}