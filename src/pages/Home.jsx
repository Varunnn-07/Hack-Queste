import React, { useState } from "react";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import "../App.css";

const services = [
  {
    title: "Volunteer Management",
    description:
      "Empower volunteers to take ownership, track tasks, and celebrate achievements.",
  },
  {
    title: "Event Planning",
    description:
      "Organize and execute memorable events with streamlined coordination and creativity.",
  },
  {
    title: "Corporate Collaboration",
    description:
      "Build meaningful partnerships with corporates for mentorship, sponsorships, and CSR initiatives.",
  },
  {
    title: "Community Impact",
    description:
      "Create positive change through campaigns, workshops, and social outreach programs.",
  },
];

const stats = [
  { label: "Volunteers", value: 200, color: "#38bdf8" },
  { label: "Events Completed", value: 50, color: "#f472b6" },
  { label: "Years Active", value: 7, color: "#a366ff" },
];

export default function Home() {
  const [animateKey, setAnimateKey] = useState(0);

  // Intersection Observer for stats
  const { ref: statsRef, inView: statsInView } = useInView({
    triggerOnce: false, // trigger every time
    threshold: 0.5,
  });

  return (
    <section
      key={animateKey}
      id="home"
      className="relative w-full min-h-screen flex flex-col items-center justify-center bg-home text-white px-6 md:px-12 overflow-hidden"
    >
      {/* KRIYA Heading Slide-In */}
      <div className="flex items-center mb-4">
        <motion.span
          className="text-5xl md:text-6xl font-extrabold kriya-text mr-2"
          style={{ color: "#ff80bf" }}
          initial={{ x: -250, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          KRI
        </motion.span>
        <motion.span
          className="text-5xl md:text-6xl font-extrabold kriya-text"
          style={{ color: "#a366ff" }}
          initial={{ x: 250, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          YA
        </motion.span>
      </div>

      {/* Subheading */}
      <motion.p
        className="mt-1 text-base md:text-xl text-pink-300 font-semibold text-center"
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        For the <span className="text-purple-300">KRIYATORS</span> of Events
      </motion.p>

      {/* Flip Cards */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-6 my-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false }}
        transition={{ staggerChildren: 0.2 }}
      >
        {services.map((s, idx) => (
          <motion.div
            key={idx}
            className="flip-card w-64 h-36 cursor-pointer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: idx * 0.2 }}
            viewport={{ once: false }}
          >
            <div className="flip-card-inner w-full h-full">
              <div
                className={`flip-card-front flex items-center justify-center rounded-xl shadow-lg text-white font-semibold text-center p-3`}
                style={{
                  background:
                    idx % 2 === 0
                      ? "linear-gradient(135deg, #38bdf8, #6366f1)"
                      : "linear-gradient(135deg, #f472b6, #f59e0b)",
                }}
              >
                {s.title}
              </div>
              <div className="flip-card-back absolute inset-0 flex flex-col items-center justify-center rounded-xl shadow-lg bg-white/10 text-white text-center p-3 text-sm">
                {s.description}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Stats Section */}
      <motion.div
        ref={statsRef}
        className="flex flex-wrap justify-center gap-8 mb-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false }}
        transition={{ staggerChildren: 0.3 }}
      >
        {stats.map((st, idx) => (
          <motion.div
            key={idx}
            className="stat-card w-28 h-28 md:w-32 md:h-32 flex flex-col items-center justify-center"
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 1, delay: idx * 0.2 }}
          >
            <span
              className="text-lg md:text-2xl font-bold"
              style={{ color: st.color }}
            >
              {statsInView && (
                <CountUp
                  start={0}
                  end={st.value}
                  duration={3}
                  separator=","
                  redraw={true}
                />
              )}
              +
            </span>
            <span className="text-xs md:text-sm mt-1">{st.label}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* Request Volunteers Button */}
      <motion.a
        href="#contact"
        className="glass-animated-btn relative"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ delay: 0.8, duration: 0.8 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Request Volunteers
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </motion.a>
    </section>
  );
}
