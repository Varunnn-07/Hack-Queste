import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import kriyaLogo from "/Kriya-logo.png";
import Home from "./pages/Home";

const navItems = ["Home", "About", "Events", "Team", "Gallery", "Contact"];

function App() {
  const [hovered, setHovered] = useState(null);
  const [inView, setInView] = useState(true);
  const radius = 180;
  const angleStep = (2 * Math.PI) / navItems.length;

  useEffect(() => {
    window.history.replaceState(null, "", "#nav");
    const navSection = document.getElementById("nav");
    if (navSection) navSection.scrollIntoView({ behavior: "instant" });
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.3 }
    );
    if (navSection) observer.observe(navSection);
    return () => observer.disconnect();
  }, []);

  const stars = Array.from({ length: 200 }, () => ({
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    size: `${Math.random() * 2 + 1}px`,
    opacity: Math.random(),
    twinkle: Math.random() * 1.5 + 0.5,
  }));

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    const section = document.getElementById(targetId);
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-black relative text-white overflow-x-hidden scroll-smooth">
      <div className="absolute top-0 left-0 w-full h-full z-0">
        {stars.map((star, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full animate-pulse"
            style={{
              width: star.size,
              height: star.size,
              top: star.top,
              left: star.left,
              opacity: star.opacity,
              animationDuration: `${star.twinkle}s`,
            }}
          />
        ))}
      </div>

      {/* AU LOGO with fade-in and pink aura */}
      <motion.a
        href="https://www.anurag.edu.in/"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute top-6 right-6 z-20"
      >
        <div className="relative">
          <img
            src="/AU-LOGO-2.jpg"
            alt="AU Logo"
            className="h-16 md:h-20 w-auto object-contain"
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                          w-32 h-32 md:w-36 md:h-36 rounded-full
                          bg-pink-500/20 blur-3xl z-[-1]"></div>
        </div>
      </motion.a>

      <section
        id="nav"
        className="relative w-full min-h-screen flex justify-center items-center z-10"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0.5, scale: 0.9 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative flex items-center justify-center"
        >
          <img
            src={kriyaLogo}
            alt="Kriya Logo"
            className="h-48 w-48 md:h-56 md:w-56 z-10 rounded-full
                       backdrop-blur-md bg-white/10
                       shadow-[0_0_80px_rgba(244,114,182,0.9)]
                       border border-white/20"
          />
        </motion.div>

        {[1, 2].map((r, idx) => (
          <motion.div
            key={idx}
            initial={{ scale: 0, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0.4 }}
            transition={{
              delay: 0.3 * idx,
              duration: 1,
              ease: "easeOut",
            }}
            className="absolute rounded-full border border-pink-600/30 pointer-events-none"
            style={{
              width: `${radius * (idx + 1)}px`,
              height: `${radius * (idx + 1)}px`,
            }}
          />
        ))}

        {navItems.map((item, index) => {
          const angle = index * angleStep;
          const orbitRadius = radius + 20;
          const x = orbitRadius * Math.cos(angle);
          const y = orbitRadius * Math.sin(angle);
          const targetId = item === "Home" ? "home" : item.toLowerCase();

          return (
            <motion.div
              key={item}
              initial={{ opacity: 0, scale: 0 }}
              animate={
                inView
                  ? { opacity: 1, scale: 1, x, y }
                  : { opacity: 0.3, scale: 0.9, x: x * 0.8, y: y * 0.8 }
              }
              transition={{
                delay: 0.4 + index * 0.2,
                duration: 0.8,
                ease: "easeOut",
              }}
              className="absolute"
            >
              <motion.a
                href={`#${targetId}`}
                onClick={(e) => handleNavClick(e, targetId)}
                className="px-4 py-2 rounded-full font-semibold text-sm md:text-base
                           text-white shadow-[0_0_15px_rgba(244,114,182,0.3)] transition-all"
                whileHover={{
                  scale: 1.2,
                  boxShadow: "0 0 25px rgba(244,114,182,0.8)",
                }}
              >
                {item}
              </motion.a>
            </motion.div>
          );
        })}
      </section>

      <div className="w-full mt-0 z-10">
        <section id="home">
          <Home />
        </section>
        <main className="flex-1 w-full z-10">
          {navItems.slice(1).map((item) => (
            <section
              id={item.toLowerCase()}
              key={item}
              className="h-screen flex items-center justify-center 
                         bg-gradient-to-b from-black via-[#111] to-black 
                         backdrop-blur-lg"
            >
              <h1 className="text-4xl md:text-6xl text-white font-bold tracking-wide">
                {item} Section
              </h1>
            </section>
          ))}
        </main>
      </div>
    </div>
  );
}

export default App;
