import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { InquiryModal } from "./InquiryModal";

export function HeroSection() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section
      data-ocid="hero.section"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/assets/generated/hero-bg.dim_1600x900.jpg')",
        }}
        aria-hidden="true"
      />

      {/* Gradient overlays */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-background/70 via-transparent to-background/70"
        aria-hidden="true"
      />

      {/* Decorative cyan orb */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.7 0.15 210) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-24">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-accent text-accent text-xs font-semibold tracking-widest uppercase mb-8"
          data-ocid="hero.eyebrow_badge"
        >
          <Zap size={12} />
          Web Design Agency · On-Chain
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground leading-[1.05] tracking-tight mb-6"
          data-ocid="hero.headline"
        >
          Digital Solutions
          <br />
          <span className="text-gradient-cyan text-glow">
            for Global Ambitions
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          data-ocid="hero.subheadline"
        >
          Srimukha Solutions — high-end web design and full-stack development
          for ambitious brands worldwide. We build experiences that convert,
          inspire, and endure.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            data-ocid="hero.launch_project_button"
            size="lg"
            onClick={() => setModalOpen(true)}
            className="group bg-accent text-accent-foreground hover:bg-accent/90 font-semibold px-8 py-6 text-base rounded-xl shadow-[0_0_30px_rgba(0,180,216,0.35)] hover:shadow-[0_0_45px_rgba(0,180,216,0.5)] transition-all duration-300 gap-2"
          >
            Launch Project
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform duration-200"
            />
          </Button>
          <Button
            data-ocid="hero.view_work_button"
            variant="outline"
            size="lg"
            onClick={() =>
              document
                .getElementById("portfolio")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="border-foreground/20 text-foreground hover:bg-foreground/5 font-semibold px-8 py-6 text-base rounded-xl transition-smooth"
          >
            View Our Work
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto"
          data-ocid="hero.stats"
        >
          {[
            { value: "50+", label: "Projects Shipped" },
            { value: "12", label: "Countries Served" },
            { value: "100%", label: "On-Chain" },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="font-display font-black text-2xl text-accent text-glow-sm">
                {value}
              </div>
              <div className="text-xs text-muted-foreground mt-1">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <div className="w-px h-12 bg-gradient-to-b from-accent/60 to-transparent animate-pulse" />
        <span className="text-xs text-muted-foreground tracking-widest uppercase">
          Scroll
        </span>
      </motion.div>

      <InquiryModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}
