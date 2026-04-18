import { Skeleton } from "@/components/ui/skeleton";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTestimonials } from "../hooks/use-backend";

const FALLBACK_TESTIMONIALS = [
  {
    id: BigInt(1),
    clientName: "Arjun Mehta",
    company: "Nexus Ventures",
    text: "Srimukha Solutions delivered an exceptional platform that transformed how we present our brand online. Their attention to detail and on-chain deployment expertise is truly world-class.",
    rating: BigInt(5),
  },
  {
    id: BigInt(2),
    clientName: "Priya Nair",
    company: "Elevate Studio",
    text: "Working with Srimukha was a seamless experience. From initial architecture to the final UI polish, every phase was handled with professionalism and creative flair. Our clients love the new site.",
    rating: BigInt(5),
  },
  {
    id: BigInt(3),
    clientName: "David Chen",
    company: "Orbital Finance",
    text: "We needed a complex full-stack solution delivered on the Internet Computer. Srimukha nailed both the technical requirements and the premium visual design we demanded.",
    rating: BigInt(5),
  },
  {
    id: BigInt(4),
    clientName: "Sofia Reyes",
    company: "Bloom Creative",
    text: "The UI/UX work they produced for our product launch exceeded every expectation. Our user engagement doubled in the first month after launch — incredible ROI.",
    rating: BigInt(4),
  },
];

function StarRating({ rating }: { rating: bigint }) {
  const n = Number(rating);
  const stars = ["star-1", "star-2", "star-3", "star-4", "star-5"];
  return (
    <div className="flex items-center gap-0.5">
      {stars.map((key, i) => (
        <Star
          key={key}
          size={14}
          className={
            i < n ? "text-accent fill-accent" : "text-muted-foreground/40"
          }
        />
      ))}
    </div>
  );
}

export function TestimonialsCarousel() {
  const { data, isLoading } = useTestimonials();
  const testimonials = data && data.length > 0 ? data : FALLBACK_TESTIMONIALS;

  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % testimonials.length);
  }, [testimonials.length]);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  }, [testimonials.length]);

  useEffect(() => {
    if (paused) return;
    intervalRef.current = setInterval(next, 4000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [paused, next]);

  return (
    <section
      data-ocid="testimonials.section"
      className="py-24 bg-card section-divider overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-accent mb-4">
            Client Voices
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground">
            What Our Clients Say
          </h2>
        </motion.div>

        {isLoading ? (
          <div className="glass rounded-2xl p-8 space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-2/3" />
            <div className="flex items-center gap-3 mt-6">
              <Skeleton className="w-10 h-10 rounded-full" />
              <div className="space-y-1">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-3 w-16" />
              </div>
            </div>
          </div>
        ) : (
          <div
            data-ocid="testimonials.carousel"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {/* Card */}
            <div className="relative">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
                data-ocid={`testimonials.item.${current + 1}`}
                className="glass rounded-2xl p-8 md:p-10 border border-foreground/8"
              >
                <StarRating rating={testimonials[current].rating} />
                <blockquote className="mt-5 text-foreground text-lg md:text-xl leading-relaxed font-light">
                  "
                  {testimonials[current].text.length > 200
                    ? `${testimonials[current].text.slice(0, 200)}…`
                    : testimonials[current].text}
                  "
                </blockquote>
                <div className="mt-8 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full glass-accent border border-accent/30 flex items-center justify-center font-display font-bold text-accent text-lg">
                    {testimonials[current].clientName.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      {testimonials[current].clientName}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonials[current].company}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between mt-6">
              {/* Dots */}
              <div
                className="flex items-center gap-2"
                data-ocid="testimonials.dots"
              >
                {testimonials.map((t, i) => (
                  <button
                    key={String(t.id)}
                    type="button"
                    data-ocid={`testimonials.dot.${i + 1}`}
                    onClick={() => setCurrent(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                    className={[
                      "rounded-full transition-all duration-300",
                      i === current
                        ? "w-6 h-2 bg-accent shadow-[0_0_8px_rgba(0,180,216,0.6)]"
                        : "w-2 h-2 bg-foreground/20 hover:bg-foreground/40",
                    ].join(" ")}
                  />
                ))}
              </div>

              {/* Nav buttons */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  data-ocid="testimonials.prev_button"
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="p-2.5 rounded-xl glass-muted text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-smooth border border-transparent"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  data-ocid="testimonials.next_button"
                  onClick={next}
                  aria-label="Next testimonial"
                  className="p-2.5 rounded-xl glass-accent text-accent border border-accent/30 hover:bg-accent/20 transition-smooth"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
