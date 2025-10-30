"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="hero">
      <div className="hero__content">
        <motion.div
          className="hero__eyebrow"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Quantum Learning Lab
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.8 }}
        >
          Develop intuition for quantum computing through interactive exploration.
        </motion.h1>

        <motion.p
          className="hero__tagline"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          Learn qubits, gates, algorithms, and error mitigation with guided lessons, visual simulators, and knowledge
          checks designed for both classical developers and physicists.
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <Link href="#learning-tracks" className="button button--primary">
            Explore learning paths
          </Link>
          <Link href="#playground" className="button button--ghost">
            Launch qubit sandbox
          </Link>
        </motion.div>
      </div>

      <motion.div
        className="hero__orbital"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 1.1 }}
      >
        <div className="hero__orbital-core" />
        <div className="hero__orbital-ring hero__orbital-ring--one" />
        <div className="hero__orbital-ring hero__orbital-ring--two" />
        <div className="hero__orbital-ring hero__orbital-ring--three" />
      </motion.div>
    </section>
  );
}
