import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight } from "lucide-react";
import { useServices } from "../hooks/use-backend";
import type { Service } from "../types";

function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <div
      data-ocid={`services.card.${index + 1}`}
      className="glass rounded-2xl p-6 border border-foreground/8 hover:border-accent/40 transition-smooth group cursor-pointer slide-up"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="mb-4 flex items-start justify-between">
        <div className="w-12 h-12 rounded-xl glass-accent flex items-center justify-center text-2xl border border-accent/20 group-hover:border-glow group-hover:scale-110 transition-smooth">
          {service.icon}
        </div>
        <span className="text-xs font-medium text-accent/70 bg-accent/10 px-2 py-1 rounded-full border border-accent/20">
          {service.templates.length} templates
        </span>
      </div>

      <h3 className="font-display font-bold text-foreground text-lg mb-2 group-hover:text-accent transition-smooth">
        {service.name}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">
        {service.description}
      </p>

      <Link
        to="/services"
        search={{ category: service.id }}
        data-ocid={`services.view_templates_link.${index + 1}`}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:gap-3 transition-smooth group/link"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        View Templates
        <ChevronRight
          size={15}
          className="group-hover/link:translate-x-0.5 transition-smooth"
        />
      </Link>
    </div>
  );
}

export function ServicesPreview() {
  const { data: services = [] } = useServices();

  return (
    <section
      id="services"
      data-ocid="services.section"
      className="py-24 bg-background relative overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-3">
            What We Offer
          </p>
          <h2 className="font-display font-extrabold text-4xl md:text-5xl text-foreground mb-4 leading-tight">
            Creative Services{" "}
            <span className="text-gradient-cyan">Built to Perform</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From scroll-stopping ads to polished data systems — every service
            comes with 3 ready-to-use templates so your project launches fast.
          </p>
        </div>

        {/* Services grid */}
        <div
          data-ocid="services.list"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 text-center">
          <Link to="/services" data-ocid="services.view_all_button">
            <button
              type="button"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-accent text-background font-display font-bold text-base hover:bg-accent/90 hover:shadow-[0_0_32px_rgba(0,180,216,0.45)] transition-smooth border-glow"
            >
              View All Services &amp; Templates
              <ArrowRight size={18} />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
