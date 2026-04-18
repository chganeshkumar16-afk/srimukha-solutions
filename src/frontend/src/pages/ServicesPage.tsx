import { Badge } from "@/components/ui/badge";
import { Link, useSearch } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { InquiryModal } from "../components/InquiryModal";
import { useServices } from "../hooks/use-backend";
import type { Service, ServiceCategoryId } from "../types";

// ─── Unsplash image map — per service category ───────────────────────────────
const SERVICE_IMAGES: Record<ServiceCategoryId, [string, string, string]> = {
  ads: [
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&auto=format&fit=crop",
  ],
  "video-editing": [
    "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1601506521793-dc748fc80b67?w=600&auto=format&fit=crop",
  ],
  animations: [
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&auto=format&fit=crop",
  ],
  thumbnails: [
    "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1535303311164-664fc9ec6532?w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&auto=format&fit=crop",
  ],
  albums: [
    "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&auto=format&fit=crop",
  ],
  "social-media": [
    "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1516251193007-45ef944ab0c6?w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=600&auto=format&fit=crop",
  ],
  "image-editing": [
    "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=600&auto=format&fit=crop",
  ],
  "data-entry": [
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&auto=format&fit=crop",
  ],
};

// ─── Animated section wrapper ─────────────────────────────────────────────────
function AnimatedSection({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={[
        className,
        "transition-all duration-700 ease-out",
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
      ].join(" ")}
    >
      {children}
    </div>
  );
}

// ─── Template card ────────────────────────────────────────────────────────────
function TemplateCard({
  title,
  description,
  imageUrl,
  tags,
  index,
  serviceName,
  onGetStarted,
}: {
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
  index: number;
  serviceName: string;
  onGetStarted: (name: string) => void;
}) {
  return (
    <div
      data-ocid={`template.card.${index + 1}`}
      className="glass rounded-2xl overflow-hidden border border-foreground/8 hover:border-accent/40 transition-smooth group flex flex-col"
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {/* Preview image */}
      <div className="relative h-48 overflow-hidden flex-shrink-0">
        <img
          src={imageUrl}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover opacity-75 group-hover:opacity-95 group-hover:scale-105 transition-smooth"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src =
              "/assets/images/placeholder.svg";
          }}
        />
        {/* Bottom gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
        {/* Category badge top-right */}
        <div className="absolute top-3 right-3">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full glass border border-accent/30 text-accent">
            Template {index + 1}
          </span>
        </div>
      </div>

      {/* Card body */}
      <div className="p-5 flex flex-col flex-1">
        <h4 className="font-display font-bold text-foreground text-base mb-2 group-hover:text-accent transition-smooth leading-snug">
          {title}
        </h4>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {tags.map((tag) => (
            <Badge
              key={tag}
              variant="outline"
              className="text-xs border-accent/30 text-accent/80 bg-accent/5 px-2 py-0.5"
            >
              {tag}
            </Badge>
          ))}
        </div>

        {/* CTA */}
        <button
          type="button"
          data-ocid={`template.get_started_button.${index + 1}`}
          onClick={() => onGetStarted(serviceName)}
          className="w-full py-2.5 rounded-xl border border-accent/40 text-accent text-sm font-semibold hover:bg-accent hover:text-background transition-smooth flex items-center justify-center gap-2 group/btn mt-auto"
        >
          Get Started
          <ArrowRight
            size={14}
            className="group-hover/btn:translate-x-0.5 transition-transform duration-200"
          />
        </button>
      </div>
    </div>
  );
}

// ─── Service section ──────────────────────────────────────────────────────────
function ServiceSection({
  service,
  activeId,
  onGetStarted,
}: {
  service: Service;
  activeId: ServiceCategoryId | null;
  onGetStarted: (name: string) => void;
}) {
  const images = SERVICE_IMAGES[service.id] ?? ["", "", ""];

  return (
    <AnimatedSection
      className={[
        "scroll-mt-28 py-12 border-t border-foreground/6",
        activeId === service.id ? "border-t-accent/30" : "",
      ].join(" ")}
    >
      <div id={service.id} data-ocid={`service.section.${service.id}`}>
        {/* Section header */}
        <div className="glass rounded-2xl border border-accent/15 p-6 mb-8 flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="w-16 h-16 rounded-2xl glass-accent border border-accent/30 flex items-center justify-center text-3xl flex-shrink-0 shadow-[0_0_24px_oklch(0.7_0.15_210_/_0.2)]">
            {service.icon}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-accent text-xs font-semibold uppercase tracking-widest mb-1">
              {service.category}
            </p>
            <h2 className="font-display font-extrabold text-2xl md:text-3xl text-foreground leading-tight mb-2">
              {service.name}
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {service.description}
            </p>
          </div>
          <button
            type="button"
            data-ocid={`service.inquire_button.${service.id}`}
            onClick={() => onGetStarted(service.name)}
            className="flex-shrink-0 px-5 py-2.5 rounded-xl bg-accent/10 border border-accent/30 text-accent text-sm font-semibold hover:bg-accent hover:text-background transition-smooth flex items-center gap-2 self-start sm:self-center"
          >
            <Sparkles size={14} />
            Inquire
          </button>
        </div>

        {/* Template grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {service.templates.map((template, i) => (
            <TemplateCard
              key={template.id}
              title={template.title}
              description={template.description}
              imageUrl={images[i] ?? template.imageUrl}
              tags={template.tags}
              index={i}
              serviceName={service.name}
              onGetStarted={onGetStarted}
            />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

// ─── Sidebar nav item ─────────────────────────────────────────────────────────
function SidebarItem({
  service,
  isActive,
  onClick,
}: {
  service: Service;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      data-ocid={`services.sidebar.${service.id}`}
      onClick={onClick}
      className={[
        "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-smooth text-left",
        isActive
          ? "bg-accent/15 border border-accent/30 text-accent"
          : "text-muted-foreground hover:text-foreground hover:bg-muted/40 border border-transparent",
      ].join(" ")}
    >
      <span className="text-base flex-shrink-0">{service.icon}</span>
      <span className="truncate">{service.name}</span>
      {isActive && (
        <span className="ml-auto w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
      )}
    </button>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export function ServicesPage() {
  const { data: services = [] } = useServices();
  const [activeId, setActiveId] = useState<ServiceCategoryId | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryService, setInquiryService] = useState("");
  const sectionsRef = useRef<Map<string, HTMLElement>>(new Map());
  const search = useSearch({ strict: false }) as { category?: string };

  // Deep-link: scroll to category from URL search param once services load
  useEffect(() => {
    const cat = search.category as ServiceCategoryId | undefined;
    if (!cat || services.length === 0) return;
    // Slight delay so the DOM sections finish rendering
    const timer = setTimeout(() => {
      const el = document.getElementById(cat);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        setActiveId(cat);
      }
    }, 120);
    return () => clearTimeout(timer);
  }, [search.category, services]);

  // Track which section is in view for sidebar highlight
  useEffect(() => {
    if (services.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id as ServiceCategoryId);
          }
        }
      },
      { threshold: 0.3, rootMargin: "-20% 0px -60% 0px" },
    );
    for (const [, el] of sectionsRef.current) {
      observer.observe(el);
    }
    // Also observe dynamically rendered section divs
    const sectionEls = document.querySelectorAll("[data-service-section]");
    for (const el of sectionEls) observer.observe(el);
    return () => observer.disconnect();
  }, [services]);

  function scrollToService(id: ServiceCategoryId) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setActiveId(id);
  }

  function openInquiry(serviceName: string) {
    setInquiryService(serviceName);
    setInquiryOpen(true);
  }

  return (
    <>
      <div data-ocid="services.page" className="min-h-screen bg-background">
        {/* ── Hero ──────────────────────────────────────────────────────── */}
        <div className="relative pt-16 pb-20 px-4 sm:px-6 overflow-hidden">
          {/* Decorative orbs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 left-1/3 w-[500px] h-[500px] rounded-full opacity-[0.08] blur-[100px]"
            style={{ background: "oklch(0.7 0.15 210)" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-10 right-0 w-72 h-72 rounded-full opacity-[0.05] blur-[80px]"
            style={{ background: "oklch(0.7 0.15 210)" }}
          />

          <div className="relative max-w-7xl mx-auto">
            {/* Back link */}
            <Link
              to="/"
              data-ocid="services.back_link"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-accent text-sm font-medium transition-smooth mb-10"
            >
              <ArrowLeft size={15} />
              Back to Home
            </Link>

            <div className="max-w-3xl slide-up">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-accent border border-accent/30 text-accent text-xs font-semibold uppercase tracking-widest mb-5">
                <Sparkles size={12} />
                Our Services
              </div>

              <h1 className="font-display font-extrabold text-5xl md:text-7xl text-foreground leading-[1.05] mb-5">
                <span className="text-gradient-cyan">Our Services</span>
              </h1>

              <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-xl slide-up-delay-1">
                Crafted with precision for maximum impact. 8 specialised
                services, each backed by 3 curated templates — pick a style and
                we'll take it from there.
              </p>

              <div className="flex flex-wrap gap-3 mt-8 slide-up-delay-2">
                {services.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    data-ocid={`services.hero_chip.${s.id}`}
                    onClick={() => scrollToService(s.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full glass border border-foreground/10 text-muted-foreground hover:border-accent/40 hover:text-accent text-xs font-medium transition-smooth"
                  >
                    <span>{s.icon}</span>
                    {s.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── Main content: sidebar + sections ──────────────────────────── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
          <div className="flex gap-8 items-start">
            {/* Desktop sticky sidebar */}
            <aside
              data-ocid="services.sidebar"
              className="hidden lg:flex flex-col gap-1 w-60 flex-shrink-0 sticky top-24 self-start"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground px-3 mb-2">
                Jump to
              </p>
              {services.map((s) => (
                <SidebarItem
                  key={s.id}
                  service={s}
                  isActive={activeId === s.id}
                  onClick={() => scrollToService(s.id)}
                />
              ))}

              {/* Sidebar CTA */}
              <div className="mt-6 glass-accent rounded-xl border border-accent/20 p-4">
                <p className="text-xs font-semibold text-accent mb-1.5">
                  Not sure where to start?
                </p>
                <p className="text-xs text-muted-foreground mb-3">
                  We'll help you find the right service.
                </p>
                <button
                  type="button"
                  data-ocid="services.sidebar_cta_button"
                  onClick={() => openInquiry("")}
                  className="w-full py-2 rounded-lg bg-accent text-background text-xs font-bold hover:bg-accent/90 transition-smooth"
                >
                  Get a Free Consult
                </button>
              </div>
            </aside>

            {/* Mobile sticky tab scroller */}
            <div className="lg:hidden sticky top-16 z-20 -mx-4 px-4 bg-background/90 backdrop-blur-md border-b border-foreground/6 mb-6 -mt-2 py-3">
              <div
                data-ocid="services.mobile_tabs"
                className="flex gap-2 overflow-x-auto scrollbar-none pb-0.5"
                style={{ scrollbarWidth: "none" }}
              >
                {services.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    data-ocid={`services.tab.${s.id}`}
                    onClick={() => scrollToService(s.id)}
                    className={[
                      "flex-shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-smooth border",
                      activeId === s.id
                        ? "bg-accent text-background border-accent"
                        : "border-foreground/15 text-muted-foreground hover:border-accent/40 hover:text-accent",
                    ].join(" ")}
                  >
                    <span>{s.icon}</span>
                    <span className="whitespace-nowrap">{s.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Services content */}
            <div data-ocid="services.content" className="flex-1 min-w-0">
              {services.map((service) => (
                <ServiceSection
                  key={service.id}
                  service={service}
                  activeId={activeId}
                  onGetStarted={openInquiry}
                />
              ))}

              {/* Bottom CTA */}
              <AnimatedSection className="mt-16">
                <div className="relative glass rounded-2xl p-10 md:p-14 border border-foreground/8 overflow-hidden text-center">
                  {/* Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-center justify-center"
                  >
                    <div
                      className="w-64 h-64 rounded-full opacity-[0.06] blur-[80px]"
                      style={{ background: "oklch(0.7 0.15 210)" }}
                    />
                  </div>

                  <div className="relative">
                    <div className="w-14 h-14 rounded-2xl glass-accent border border-accent/30 flex items-center justify-center text-2xl mx-auto mb-5">
                      🚀
                    </div>
                    <h3 className="font-display font-extrabold text-3xl md:text-4xl text-foreground mb-3">
                      Ready to Get Started?
                    </h3>
                    <p className="text-muted-foreground max-w-md mx-auto mb-8 text-base">
                      Tell us about your project and we'll match you with the
                      perfect service and template.
                    </p>
                    <button
                      type="button"
                      data-ocid="services.launch_project_button"
                      onClick={() => openInquiry("")}
                      className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-accent text-background font-display font-bold text-base hover:bg-accent/90 hover:shadow-[0_0_32px_oklch(0.7_0.15_210_/_0.45)] transition-smooth"
                    >
                      Launch Your Project
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </div>

      {/* Inquiry Modal — pre-filled with service name */}
      <InquiryModal
        open={inquiryOpen}
        onClose={() => setInquiryOpen(false)}
        initialServiceType={inquiryService}
      />
    </>
  );
}
