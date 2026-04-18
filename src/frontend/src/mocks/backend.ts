import type { backendInterface, ClientCase, Testimonial, Lead, Service, ServiceTemplate } from "../backend";
import { Category, ServiceCategory } from "../backend";

const mockPortfolioItems: ClientCase[] = [
  {
    id: BigInt(0),
    projectTitle: "E-Commerce Platform",
    imageUrl: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800",
    category: Category.FullStack,
    liveLink: "https://example.com/ecommerce",
  },
  {
    id: BigInt(1),
    projectTitle: "Banking App Redesign",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
    category: Category.UIUx,
    liveLink: "https://example.com/banking",
  },
  {
    id: BigInt(2),
    projectTitle: "SaaS Dashboard",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
    category: Category.FullStack,
    liveLink: "https://example.com/saas",
  },
  {
    id: BigInt(3),
    projectTitle: "Mobile Checkout Flow",
    imageUrl: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800",
    category: Category.UIUx,
    liveLink: "https://example.com/checkout",
  },
];

const mockTestimonials: Testimonial[] = [
  {
    id: BigInt(0),
    clientName: "Priya Sharma",
    company: "NovaPay Fintech",
    text: "Srimukha Solutions transformed our payment portal into a seamless, on-chain experience. The attention to UX detail is unmatched — our conversion rate jumped 40% in the first quarter.",
    rating: BigInt(5),
  },
  {
    id: BigInt(1),
    clientName: "Marcus Okafor",
    company: "Zenith SaaS",
    text: "The team delivered a stunning dashboard redesign ahead of schedule. They truly understand how design and engineering intersect at scale. Our user retention has never been higher.",
    rating: BigInt(5),
  },
  {
    id: BigInt(2),
    clientName: "Elena Vasquez",
    company: "Luminary Retail",
    text: "Working with Srimukha felt like having an in-house design studio. Every pixel was intentional. Our mobile checkout flow now feels world-class and our cart abandonment dropped significantly.",
    rating: BigInt(4),
  },
  {
    id: BigInt(3),
    clientName: "James Thornton",
    company: "Apex Capital Group",
    text: "We needed a complete overhaul of our banking app and Srimukha delivered beyond expectations. Clean, accessible, and built to last. A genuinely exceptional team.",
    rating: BigInt(5),
  },
];

const mockLeads: Lead[] = [];

const mockServices: Service[] = [];
const mockTemplates: ServiceTemplate[] = [];

export const mockBackend: backendInterface = {
  addPortfolioItem: async (projectTitle, imageUrl, category, liveLink) => {
    const newItem: ClientCase = {
      id: BigInt(mockPortfolioItems.length),
      projectTitle,
      imageUrl,
      category,
      liveLink,
    };
    mockPortfolioItems.push(newItem);
    return newItem;
  },

  addTestimonial: async (clientName, company, text, rating) => {
    const newTestimonial: Testimonial = {
      id: BigInt(mockTestimonials.length),
      clientName,
      company,
      text,
      rating,
    };
    mockTestimonials.push(newTestimonial);
    return newTestimonial;
  },

  deleteLead: async (id) => {
    const index = mockLeads.findIndex((l) => l.id === id);
    if (index !== -1) {
      mockLeads.splice(index, 1);
      return true;
    }
    return false;
  },

  deletePortfolioItem: async (id) => {
    const index = mockPortfolioItems.findIndex((c) => c.id === id);
    if (index !== -1) {
      mockPortfolioItems.splice(index, 1);
      return true;
    }
    return false;
  },

  deleteTestimonial: async (id) => {
    const index = mockTestimonials.findIndex((t) => t.id === id);
    if (index !== -1) {
      mockTestimonials.splice(index, 1);
      return true;
    }
    return false;
  },

  getPortfolioItem: async (id) => {
    return mockPortfolioItems.find((c) => c.id === id) ?? null;
  },

  getTestimonial: async (id) => {
    return mockTestimonials.find((t) => t.id === id) ?? null;
  },

  listLeads: async () => [...mockLeads],

  listPortfolioItems: async () => [...mockPortfolioItems],

  listTestimonials: async () => [...mockTestimonials],

  submitLead: async (name, email, projectType, budget) => {
    const newLead: Lead = {
      id: BigInt(mockLeads.length),
      name,
      email,
      projectType,
      budget,
      submittedAt: BigInt(Date.now()),
    };
    mockLeads.push(newLead);
    return newLead;
  },

  updatePortfolioItem: async (id, projectTitle, imageUrl, category, liveLink) => {
    const index = mockPortfolioItems.findIndex((c) => c.id === id);
    if (index !== -1) {
      mockPortfolioItems[index] = { id, projectTitle, imageUrl, category, liveLink };
      return true;
    }
    return false;
  },

  updateTestimonial: async (id, clientName, company, text, rating) => {
    const index = mockTestimonials.findIndex((t) => t.id === id);
    if (index !== -1) {
      mockTestimonials[index] = { id, clientName, company, text, rating };
      return true;
    }
    return false;
  },

  addService: async (category, name, icon, description, templates) => {
    const newService: Service = {
      id: BigInt(mockServices.length),
      category,
      name,
      icon,
      description,
      templates,
    };
    mockServices.push(newService);
    return newService;
  },

  addTemplate: async (serviceCategory, title, description, imageUrl, tags) => {
    const newTemplate: ServiceTemplate = {
      id: BigInt(mockTemplates.length),
      serviceCategory,
      title,
      description,
      imageUrl,
      tags,
    };
    mockTemplates.push(newTemplate);
    return newTemplate;
  },

  deleteService: async (id) => {
    const index = mockServices.findIndex((s) => s.id === id);
    if (index !== -1) { mockServices.splice(index, 1); return true; }
    return false;
  },

  deleteTemplate: async (id) => {
    const index = mockTemplates.findIndex((t) => t.id === id);
    if (index !== -1) { mockTemplates.splice(index, 1); return true; }
    return false;
  },

  getService: async (id) => mockServices.find((s) => s.id === id) ?? null,

  getTemplate: async (id) => mockTemplates.find((t) => t.id === id) ?? null,

  listServices: async () => [...mockServices],

  listTemplates: async () => [...mockTemplates],

  listTemplatesByCategory: async (category) =>
    mockTemplates.filter((t) => t.serviceCategory === category),

  updateService: async (id, category, name, icon, description, templates) => {
    const index = mockServices.findIndex((s) => s.id === id);
    if (index !== -1) {
      mockServices[index] = { id, category, name, icon, description, templates };
      return true;
    }
    return false;
  },

  updateTemplate: async (id, serviceCategory, title, description, imageUrl, tags) => {
    const index = mockTemplates.findIndex((t) => t.id === id);
    if (index !== -1) {
      mockTemplates[index] = { id, serviceCategory, title, description, imageUrl, tags };
      return true;
    }
    return false;
  },
};
