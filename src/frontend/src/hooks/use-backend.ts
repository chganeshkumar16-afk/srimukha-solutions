import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { type Category, createActor } from "../backend";
import type { Service, ServiceCategoryId, ServiceTemplate } from "../types";

function useBackendActor() {
  return useActor(createActor);
}

// ─── Portfolio ──────────────────────────────────────────────────────────────

export function usePortfolioCases() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["portfolio"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPortfolioItems();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddPortfolioCase() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      projectTitle: string;
      imageUrl: string;
      category: Category;
      liveLink: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addPortfolioItem(
        data.projectTitle,
        data.imageUrl,
        data.category,
        data.liveLink,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["portfolio"] }),
  });
}

export function useUpdatePortfolioCase() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      id: bigint;
      projectTitle: string;
      imageUrl: string;
      category: Category;
      liveLink: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updatePortfolioItem(
        data.id,
        data.projectTitle,
        data.imageUrl,
        data.category,
        data.liveLink,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["portfolio"] }),
  });
}

export function useDeletePortfolioCase() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deletePortfolioItem(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["portfolio"] }),
  });
}

// ─── Leads ──────────────────────────────────────────────────────────────────

export function useLeads() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["leads"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listLeads();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitLead() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      email: string;
      projectType: string;
      budget: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.submitLead(
        data.name,
        data.email,
        data.projectType,
        data.budget,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["leads"] }),
  });
}

export function useDeleteLead() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteLead(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["leads"] }),
  });
}

// ─── Testimonials ────────────────────────────────────────────────────────────

export function useTestimonials() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["testimonials"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listTestimonials();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddTestimonial() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      clientName: string;
      company: string;
      text: string;
      rating: bigint;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addTestimonial(
        data.clientName,
        data.company,
        data.text,
        data.rating,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["testimonials"] }),
  });
}

export function useUpdateTestimonial() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      id: bigint;
      clientName: string;
      company: string;
      text: string;
      rating: bigint;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateTestimonial(
        data.id,
        data.clientName,
        data.company,
        data.text,
        data.rating,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["testimonials"] }),
  });
}

export function useDeleteTestimonial() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteTestimonial(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["testimonials"] }),
  });
}

// ─── Services (static data — no backend canister needed) ─────────────────────

const SERVICES_DATA: Service[] = [
  {
    id: "ads",
    category: "Marketing",
    name: "Ads Design",
    icon: "📢",
    description:
      "Eye-catching ad creatives for Google, Meta, and beyond that drive real conversions.",
    templates: [
      {
        id: "ads-1",
        serviceCategory: "ads",
        title: "Product Launch Ad",
        description:
          "Bold product spotlight ad with punchy headline, hero image, and CTA. Perfect for launch campaigns on Meta & Instagram.",
        imageUrl: "/assets/generated/template-ads-1.dim_600x400.jpg",
        tags: ["Meta Ads", "Product", "Launch"],
      },
      {
        id: "ads-2",
        serviceCategory: "ads",
        title: "Retargeting Banner Set",
        description:
          "Multi-size banner kit (300×250, 728×90, 160×600) for Google Display retargeting with brand-consistent visuals.",
        imageUrl: "/assets/generated/template-ads-2.dim_600x400.jpg",
        tags: ["Google Display", "Retargeting", "Banner"],
      },
      {
        id: "ads-3",
        serviceCategory: "ads",
        title: "Sale Event Carousel",
        description:
          "5-slide carousel ad optimised for Facebook & Instagram stories, showcasing deals with countdown urgency.",
        imageUrl: "/assets/generated/template-ads-3.dim_600x400.jpg",
        tags: ["Carousel", "Sale", "Social"],
      },
    ],
  },
  {
    id: "video-editing",
    category: "Video",
    name: "Video Editing",
    icon: "🎬",
    description:
      "Professional cuts, colour grading, and motion text for reels, promos, and corporate videos.",
    templates: [
      {
        id: "ve-1",
        serviceCategory: "video-editing",
        title: "Brand Promo Reel",
        description:
          "60-second brand highlight reel with cinematic cuts, background score, and logo reveal end card.",
        imageUrl: "/assets/generated/template-ve-1.dim_600x400.jpg",
        tags: ["Promo", "Branding", "60s"],
      },
      {
        id: "ve-2",
        serviceCategory: "video-editing",
        title: "Instagram Reels Edit",
        description:
          "Vertical 15–30 second fast-paced edit with trending transitions, captions, and music sync for maximum reach.",
        imageUrl: "/assets/generated/template-ve-2.dim_600x400.jpg",
        tags: ["Reels", "Instagram", "Trending"],
      },
      {
        id: "ve-3",
        serviceCategory: "video-editing",
        title: "Testimonial Video",
        description:
          "Clean corporate-style testimonial with b-roll inserts, lower thirds, and subtle background music.",
        imageUrl: "/assets/generated/template-ve-3.dim_600x400.jpg",
        tags: ["Testimonial", "Corporate", "Trust"],
      },
    ],
  },
  {
    id: "animations",
    category: "Motion",
    name: "Animations",
    icon: "✨",
    description:
      "2D motion graphics and animated explainers that simplify complex ideas and delight audiences.",
    templates: [
      {
        id: "an-1",
        serviceCategory: "animations",
        title: "Logo Animation",
        description:
          "Smooth logo reveal with particle or morph effect — exported as MP4 and transparent WebM for all placements.",
        imageUrl: "/assets/generated/template-an-1.dim_600x400.jpg",
        tags: ["Logo", "Motion", "Brand"],
      },
      {
        id: "an-2",
        serviceCategory: "animations",
        title: "Explainer Animation",
        description:
          "90-second 2D animated explainer with character illustration, voiceover sync, and step-by-step narrative.",
        imageUrl: "/assets/generated/template-an-2.dim_600x400.jpg",
        tags: ["Explainer", "2D", "Storytelling"],
      },
      {
        id: "an-3",
        serviceCategory: "animations",
        title: "Infographic Motion",
        description:
          "Animated data-driven infographic — bar charts, pie charts, and stats that spring to life with smooth keyframes.",
        imageUrl: "/assets/generated/template-an-3.dim_600x400.jpg",
        tags: ["Infographic", "Data", "Charts"],
      },
    ],
  },
  {
    id: "thumbnails",
    category: "Content",
    name: "Thumbnails",
    icon: "🖼️",
    description:
      "High-CTR YouTube and social thumbnails engineered with contrast, faces, and bold typography.",
    templates: [
      {
        id: "th-1",
        serviceCategory: "thumbnails",
        title: "YouTube Tutorial Thumbnail",
        description:
          "Split-design with expressive face on left, bold step-count text on right, high-contrast background.",
        imageUrl: "/assets/generated/template-th-1.dim_600x400.jpg",
        tags: ["YouTube", "Tutorial", "High-CTR"],
      },
      {
        id: "th-2",
        serviceCategory: "thumbnails",
        title: "Reaction & Review Thumb",
        description:
          "Emotion-forward design with large reaction photo, product image inset, and gradient text overlay.",
        imageUrl: "/assets/generated/template-th-2.dim_600x400.jpg",
        tags: ["Reaction", "Review", "Emotion"],
      },
      {
        id: "th-3",
        serviceCategory: "thumbnails",
        title: "Listicle Thumbnail",
        description:
          "Top-10 style with numbered badge, vibrant background, and teaser icons hinting at the content list.",
        imageUrl: "/assets/generated/template-th-3.dim_600x400.jpg",
        tags: ["Listicle", "Top-10", "Clickable"],
      },
    ],
  },
  {
    id: "social-media",
    category: "Marketing",
    name: "Social Media Posts",
    icon: "📱",
    description:
      "On-brand content calendars, quote cards, and promotional posts across Instagram, LinkedIn, and Facebook.",
    templates: [
      {
        id: "sm-1",
        serviceCategory: "social-media",
        title: "Monthly Content Calendar",
        description:
          "30-day post grid with brand-consistent color palette, mix of educational, promo, and engagement post types.",
        imageUrl: "/assets/generated/template-sm-1.dim_600x400.jpg",
        tags: ["Calendar", "Strategy", "30-day"],
      },
      {
        id: "sm-2",
        serviceCategory: "social-media",
        title: "Quote Card Series",
        description:
          "Set of 10 branded quote cards in square & portrait sizes, with typography hierarchy and subtle texture overlays.",
        imageUrl: "/assets/generated/template-sm-2.dim_600x400.jpg",
        tags: ["Quotes", "Branding", "Series"],
      },
      {
        id: "sm-3",
        serviceCategory: "social-media",
        title: "Festive Promo Post",
        description:
          "Occasion-based promotional graphic (Diwali, Christmas, etc.) with festive elements, offer details, and CTA.",
        imageUrl: "/assets/generated/template-sm-3.dim_600x400.jpg",
        tags: ["Festival", "Promo", "Seasonal"],
      },
    ],
  },
  {
    id: "image-editing",
    category: "Design",
    name: "Image Editing",
    icon: "🎨",
    description:
      "Background removal, colour correction, compositing, and retouching for product and lifestyle photography.",
    templates: [
      {
        id: "ie-1",
        serviceCategory: "image-editing",
        title: "Product White Background",
        description:
          "E-commerce-ready product shots with clean white background removal, shadow add-back, and colour normalisation.",
        imageUrl: "/assets/generated/template-ie-1.dim_600x400.jpg",
        tags: ["E-commerce", "Background", "Product"],
      },
      {
        id: "ie-2",
        serviceCategory: "image-editing",
        title: "Lifestyle Photo Retouch",
        description:
          "Skin retouching, environment colour grade, and light enhancement for model and lifestyle brand photography.",
        imageUrl: "/assets/generated/template-ie-2.dim_600x400.jpg",
        tags: ["Retouch", "Lifestyle", "Portrait"],
      },
      {
        id: "ie-3",
        serviceCategory: "image-editing",
        title: "Composite Scene",
        description:
          "Multi-layer composite combining product, background, and environmental elements into a single cohesive creative.",
        imageUrl: "/assets/generated/template-ie-3.dim_600x400.jpg",
        tags: ["Composite", "Creative", "Advanced"],
      },
    ],
  },
  {
    id: "data-entry",
    category: "Operations",
    name: "Data Entry (Excel)",
    icon: "📊",
    description:
      "Structured data entry, Excel dashboards, pivot tables, and automated formula sheets for business reporting.",
    templates: [
      {
        id: "de-1",
        serviceCategory: "data-entry",
        title: "Sales Tracking Dashboard",
        description:
          "Excel workbook with dynamic pivot tables, monthly sales charts, KPI tiles, and conditional formatting.",
        imageUrl: "/assets/generated/template-de-1.dim_600x400.jpg",
        tags: ["Dashboard", "Sales", "Pivot"],
      },
      {
        id: "de-2",
        serviceCategory: "data-entry",
        title: "Inventory Management Sheet",
        description:
          "Stock-in / stock-out tracker with auto-reorder alerts, category filtering, and summary totals.",
        imageUrl: "/assets/generated/template-de-2.dim_600x400.jpg",
        tags: ["Inventory", "Alerts", "Tracker"],
      },
      {
        id: "de-3",
        serviceCategory: "data-entry",
        title: "CRM Data Migration",
        description:
          "Cleaned and de-duplicated customer database formatted for direct import into HubSpot, Salesforce, or Zoho.",
        imageUrl: "/assets/generated/template-de-3.dim_600x400.jpg",
        tags: ["CRM", "Migration", "Clean Data"],
      },
    ],
  },
  {
    id: "albums",
    category: "Photography",
    name: "Photo Albums",
    icon: "📸",
    description:
      "Beautifully designed digital and print-ready photo albums for weddings, events, and brand portfolios.",
    templates: [
      {
        id: "al-1",
        serviceCategory: "albums",
        title: "Wedding Album Design",
        description:
          "Elegant 40-page wedding album layout with full bleed spreads, caption areas, and timeless typography.",
        imageUrl: "/assets/generated/template-al-1.dim_600x400.jpg",
        tags: ["Wedding", "Print", "Elegant"],
      },
      {
        id: "al-2",
        serviceCategory: "albums",
        title: "Corporate Event Album",
        description:
          "Professional event documentation album with branded cover, chapter dividers, and headcount photo grids.",
        imageUrl: "/assets/generated/template-al-2.dim_600x400.jpg",
        tags: ["Corporate", "Event", "Branded"],
      },
      {
        id: "al-3",
        serviceCategory: "albums",
        title: "Brand Portfolio Lookbook",
        description:
          "High-fashion style lookbook layout for product or brand photography — great for pitches and press kits.",
        imageUrl: "/assets/generated/template-al-3.dim_600x400.jpg",
        tags: ["Lookbook", "Brand", "Press Kit"],
      },
    ],
  },
];

export function useServices() {
  return useQuery<Service[]>({
    queryKey: ["services"],
    queryFn: async () => SERVICES_DATA,
    staleTime: Number.POSITIVE_INFINITY,
  });
}

export function useServiceTemplates(category?: ServiceCategoryId) {
  return useQuery<ServiceTemplate[]>({
    queryKey: ["service-templates", category],
    queryFn: async () => {
      const all = SERVICES_DATA.flatMap((s) => s.templates);
      return category ? all.filter((t) => t.serviceCategory === category) : all;
    },
    staleTime: Number.POSITIVE_INFINITY,
  });
}
