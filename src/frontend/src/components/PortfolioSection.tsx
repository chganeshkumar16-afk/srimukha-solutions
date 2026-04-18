import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ExternalLink } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { Category } from "../backend";
import { usePortfolioCases } from "../hooks/use-backend";
import type { CategoryFilter } from "../types";

const FILTERS: { label: string; value: CategoryFilter }[] = [
  { label: "All", value: "All" },
  { label: "UI/UX", value: "UIUx" },
  { label: "Full-Stack", value: "FullStack" },
];

const PLACEHOLDER_IMAGES = [
  "https://images.unsplash.com/photo-1545665277-5937489579f2?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1496171367470-9ed9a91ea931?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1487014679447-9f8336841d58?w=600&h=400&fit=crop",
];

const SKELETON_KEYS = ["sk-1", "sk-2", "sk-3", "sk-4", "sk-5", "sk-6"];

function PortfolioSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {SKELETON_KEYS.map((key) => (
        <div key={key} className="glass rounded-2xl overflow-hidden">
          <Skeleton className="aspect-video w-full" />
          <div className="p-5 space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/3" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function PortfolioSection() {
  const [filter, setFilter] = useState<CategoryFilter>("All");
  const { data: cases, isLoading } = usePortfolioCases();

  const filtered = (cases ?? []).filter((c) => {
    if (filter === "All") return true;
    if (filter === "UIUx") return c.category === Category.UIUx;
    return c.category === Category.FullStack;
  });

  return (
    <section
      id="portfolio"
      data-ocid="portfolio.section"
      className="py-24 bg-background section-divider"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-accent mb-4">
            Selected Work
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground">
            Client Cases
          </h2>
          <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
            A curated selection of projects we've designed, built, and deployed
            for ambitious clients worldwide.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center justify-center gap-2 mb-10"
          data-ocid="portfolio.filter_tabs"
        >
          {FILTERS.map(({ label, value }) => (
            <button
              key={value}
              type="button"
              data-ocid={`portfolio.filter.${value.toLowerCase()}`}
              onClick={() => setFilter(value)}
              className={[
                "px-5 py-2 rounded-full text-sm font-medium transition-all duration-200",
                filter === value
                  ? "bg-accent text-accent-foreground shadow-[0_0_20px_rgba(0,180,216,0.3)]"
                  : "glass-muted text-muted-foreground hover:text-foreground",
              ].join(" ")}
            >
              {label}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        {isLoading ? (
          <PortfolioSkeleton />
        ) : filtered.length === 0 ? (
          <div
            data-ocid="portfolio.empty_state"
            className="text-center py-20 glass rounded-2xl"
          >
            <p className="text-muted-foreground text-sm">
              No projects found in this category yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item, i) => {
              const imgSrc =
                item.imageUrl ||
                PLACEHOLDER_IMAGES[i % PLACEHOLDER_IMAGES.length];
              const catLabel =
                item.category === Category.UIUx ? "UI/UX" : "Full-Stack";

              return (
                <motion.div
                  key={String(item.id)}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                  data-ocid={`portfolio.item.${i + 1}`}
                  className="group glass rounded-2xl overflow-hidden border border-foreground/8 hover:border-accent/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,180,216,0.1)] hover:scale-[1.02]"
                >
                  {/* Image */}
                  <div className="relative aspect-video overflow-hidden bg-muted">
                    <img
                      src={imgSrc}
                      alt={item.projectTitle}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src =
                          PLACEHOLDER_IMAGES[i % PLACEHOLDER_IMAGES.length];
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    {item.liveLink && (
                      <a
                        href={item.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-ocid={`portfolio.view_link.${i + 1}`}
                        className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 p-2 rounded-lg glass-accent text-accent"
                        aria-label={`View ${item.projectTitle}`}
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>

                  {/* Info */}
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display font-semibold text-foreground text-base leading-snug truncate">
                        {item.projectTitle}
                      </h3>
                      <Badge
                        data-ocid={`portfolio.category_badge.${i + 1}`}
                        className={[
                          "shrink-0 text-xs font-medium",
                          item.category === Category.UIUx
                            ? "bg-accent/15 text-accent border-accent/30"
                            : "bg-primary/20 text-primary-foreground border-primary/30",
                        ].join(" ")}
                        variant="outline"
                      >
                        {catLabel}
                      </Badge>
                    </div>
                    {item.liveLink && (
                      <a
                        href={item.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-accent transition-smooth"
                      >
                        View Project
                        <ExternalLink size={10} />
                      </a>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
