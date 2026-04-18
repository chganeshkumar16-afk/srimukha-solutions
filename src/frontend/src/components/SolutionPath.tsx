import { Globe, Palette, Server } from "lucide-react";
import { motion } from "motion/react";

const STEPS = [
  {
    number: "01",
    icon: Server,
    title: "Architecture",
    description:
      "We begin by mapping your technical landscape — defining scalable system design, data models, and integration points. Every decision is made with your long-term growth in mind.",
  },
  {
    number: "02",
    icon: Palette,
    title: "Design",
    description:
      "Our designers craft pixel-perfect interfaces that balance aesthetics with usability. Iterative wireframes evolve into a polished, brand-aligned visual language.",
  },
  {
    number: "03",
    icon: Globe,
    title: "On-Chain Deployment",
    description:
      "We deploy your application on the Internet Computer — censorship-resistant, globally distributed, and served entirely from blockchain. Your product lives on the future of the web.",
  },
];

export function SolutionPath() {
  return (
    <section
      id="process"
      data-ocid="process.section"
      className="py-24 bg-muted/20 section-divider"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-accent mb-4">
            How We Work
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground">
            Our Process
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            A proven three-phase methodology that turns your vision into a
            fully-deployed, production-ready product.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-[38px] md:left-1/2 top-8 bottom-8 w-px bg-gradient-to-b from-accent/40 via-accent/20 to-transparent hidden sm:block md:-translate-x-px" />

          <div className="space-y-10 md:space-y-0">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              const isEven = i % 2 === 0;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: isEven ? -32 : 32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className={[
                    "relative flex flex-col sm:flex-row md:grid md:grid-cols-2 gap-6 md:gap-12 items-start sm:items-center",
                    isEven ? "" : "md:flex-row-reverse",
                  ].join(" ")}
                  data-ocid={`process.step.${i + 1}`}
                >
                  {/* Content card — alternates sides on md+ */}
                  <div
                    className={[
                      "glass-muted rounded-2xl p-6 md:p-8 flex-1",
                      isEven
                        ? "md:text-right md:order-1"
                        : "md:text-left md:order-2",
                    ].join(" ")}
                  >
                    <div
                      className={[
                        "flex items-center gap-3 mb-3",
                        isEven ? "md:justify-end" : "md:justify-start",
                      ].join(" ")}
                    >
                      <div className="w-9 h-9 rounded-lg glass-accent flex items-center justify-center shrink-0">
                        <Icon size={18} className="text-accent" />
                      </div>
                      <span className="font-display font-bold text-2xl text-foreground">
                        {step.title}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Centre badge */}
                  <div
                    className={[
                      "relative z-10 flex items-center justify-center shrink-0",
                      isEven ? "md:order-2" : "md:order-1",
                    ].join(" ")}
                  >
                    <div className="w-[76px] h-[76px] rounded-full glass-accent border border-accent/40 flex items-center justify-center shadow-[0_0_30px_rgba(0,180,216,0.25)]">
                      <span className="font-display font-black text-xl text-accent text-glow-sm">
                        {step.number}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
