import { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
} from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Menu, X, Mail, FileText } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";

import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Achievements from "./pages/Achievements";
import Contact from "./pages/Contact";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <Router>
      <div className="relative min-h-screen font-sans overflow-hidden transition-colors duration-300">
        {/* ELEMEN LATAR BELAKANG TINGKAT LANJUT (Premium Glassmorphism Booster) */}

        {/* 1. Base Color, Grid, & Noise Texture */}
        <div className="fixed inset-0 -z-20 bg-slate-50 dark:bg-[#0a0f1c]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808015_1px,transparent_1px),linear-gradient(to_bottom,#80808015_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_20%,transparent_100%)]"></div>
          {/* SVG Noise Overlay */}
          <div
            className="absolute inset-0 opacity-[0.04] dark:opacity-[0.06] mix-blend-overlay"
            style={{
              backgroundImage:
                "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')",
            }}
          ></div>
        </div>

        {/* 2. Orbs & Floating Geometric Shapes */}
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
          {/* Orb Primer */}
          <motion.div
            animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-[-15%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[var(--color-primary)] opacity-30 dark:opacity-40 blur-[100px]"
          />

          {/* Orb Sekunder */}
          <motion.div
            animate={{ x: [0, -100, 0], y: [0, -50, 0] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-[-15%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-[var(--color-secondary)] opacity-20 dark:opacity-40 blur-[120px]"
          />

          {/* Floating Shape: Cincin (Ring) */}
          <motion.div
            animate={{ rotate: 360, x: [0, 40, 0], y: [0, -40, 0] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute top-[20%] right-[10%] w-64 h-64 md:w-96 md:h-96 rounded-full border-[8px] md:border-[12px] border-[var(--color-primary)]/10 dark:border-[var(--color-primary)]/20 blur-[2px]"
          />

          {/* Floating Shape: Kapsul (Pill) */}
          <motion.div
            animate={{ rotate: [45, 225, 405], x: [0, -50, 0], y: [0, 50, 0] }}
            transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-[15%] left-[5%] w-32 h-72 md:w-48 md:h-96 rounded-full bg-gradient-to-tr from-[var(--color-primary)]/10 to-[var(--color-secondary)]/10 dark:from-[var(--color-primary)]/20 dark:to-[var(--color-secondary)]/20 blur-[3px]"
          />
        </div>

        <div className="p-4 md:p-8">
          {/* NAVIGASI RESPONSIVE */}
          <nav className="max-w-5xl mx-auto flex justify-between items-center mb-8 glass rounded-[12px] p-3 md:p-4 relative z-50">
            {/* Area Logo */}
            <div className="flex items-center shrink-0">
              <img
                src="/logo-icon.png"
                alt="Logo"
                className="block md:hidden h-8 w-8 object-contain"
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
              <img
                src="/logo-horizontal.png"
                alt="Logo"
                className="hidden md:block h-8 w-auto object-contain"
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
            </div>

            {/* Menu Desktop */}
            <div className="hidden md:flex flex-wrap justify-center gap-2 px-2 flex-grow">
              <NavButton to="/" label="Home" />
              <NavButton to="/about" label="About" />
              <NavButton to="/projects" label="Projects" />
              <NavButton to="/achievements" label="Achievements" />
              <NavButton to="/contact" label="Contact" />
            </div>

            {/* Mode Tema & Tombol Hamburger (Mobile) */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="pill flex items-center gap-2 bg-slate-200/50 dark:bg-slate-800/50 hover:bg-slate-300/50 dark:hover:bg-slate-700/50 transition-colors"
              >
                {darkMode ? <Sun size={14} /> : <Moon size={14} />}
                <span className="hidden sm:inline text-xs font-medium">
                  {darkMode ? "Light" : "Dark"}
                </span>
              </button>

              <button
                className="md:hidden p-2 rounded-[8px] bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 transition-colors"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <Menu size={20} className="text-slate-800 dark:text-white" />
              </button>
            </div>
          </nav>

          {/* SIDE NAVBAR (Khusus Mobile) */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 md:hidden"
                  onClick={closeMobileMenu}
                />

                <motion.div
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "spring", damping: 25, stiffness: 200 }}
                  className="fixed top-0 right-0 bottom-0 w-64 glass border-l border-white/20 z-50 p-6 flex flex-col gap-6 md:hidden shadow-2xl"
                >
                  <div className="flex justify-between items-center border-b border-slate-200/50 dark:border-slate-700/50 pb-4">
                    <span className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider">
                      Menu
                    </span>
                    <button
                      onClick={closeMobileMenu}
                      className="p-2 rounded-[8px] bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 transition-colors"
                    >
                      <X size={20} className="text-slate-800 dark:text-white" />
                    </button>
                  </div>

                  <div className="flex flex-col gap-3">
                    <MobileNavButton
                      to="/"
                      label="Home"
                      onClick={closeMobileMenu}
                    />
                    <MobileNavButton
                      to="/about"
                      label="About"
                      onClick={closeMobileMenu}
                    />
                    <MobileNavButton
                      to="/projects"
                      label="Projects"
                      onClick={closeMobileMenu}
                    />
                    <MobileNavButton
                      to="/achievements"
                      label="Achievements"
                      onClick={closeMobileMenu}
                    />
                    <MobileNavButton
                      to="/contact"
                      label="Contact"
                      onClick={closeMobileMenu}
                    />
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Area Konten Utama */}
          <main className="max-w-5xl mx-auto relative z-10">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/achievements" element={<Achievements />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </div>
    </Router>
  );
}

// Komponen Tombol Navigasi Desktop
function NavButton({ to, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `px-4 py-2 text-sm font-medium rounded-[8px] transition-all duration-300 ${
          isActive
            ? "bg-[var(--color-primary)] text-white shadow-md"
            : "text-slate-600 dark:text-slate-300 hover:bg-black/5 dark:hover:bg-white/10"
        }`
      }
    >
      {label}
    </NavLink>
  );
}

// Komponen Tombol Navigasi Mobile
function MobileNavButton({ to, label, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `px-4 py-3 text-sm font-medium rounded-[8px] transition-all duration-300 ${
          isActive
            ? "bg-[var(--color-primary)] text-white shadow-md"
            : "text-slate-700 dark:text-slate-300 hover:bg-black/5 dark:hover:bg-white/10"
        }`
      }
    >
      {label}
    </NavLink>
  );
}
// Komponen Footer Baru
// Komponen Footer yang sudah disederhanakan
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="max-w-5xl mx-auto w-full mt-16 glass rounded-[12px] p-[4px] relative z-20 shrink-0">
      <div className="bg-white/30 dark:bg-black/20 rounded-[8px] p-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm font-medium text-slate-800 dark:text-slate-200 text-center md:text-left">
          &copy; {currentYear} Aqil Muhammad Fachrezi. All rights reserved.
        </p>
        <p className="text-sm font-medium text-slate-600 dark:text-slate-400 text-center md:text-right">
          Tech Enthusiast & Web Developer
        </p>
      </div>
    </footer>
  );
}
