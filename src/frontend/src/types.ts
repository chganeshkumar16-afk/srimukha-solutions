// Frontend-only utility types
export type CategoryFilter = "All" | "UIUx" | "FullStack";

export interface InquiryFormData {
  projectType: string;
  budget: string;
  name: string;
  email: string;
}

export type InquiryStep = 1 | 2 | 3;

// ─── Services ────────────────────────────────────────────────────────────────

export type ServiceCategoryId =
  | "ads"
  | "video-editing"
  | "animations"
  | "thumbnails"
  | "social-media"
  | "image-editing"
  | "data-entry"
  | "albums";

export interface ServiceTemplate {
  id: string;
  serviceCategory: ServiceCategoryId;
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
}

export interface Service {
  id: ServiceCategoryId;
  category: string;
  name: string;
  icon: string;
  description: string;
  templates: ServiceTemplate[];
}
