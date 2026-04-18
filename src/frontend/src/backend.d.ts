import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Lead {
    id: bigint;
    projectType: string;
    name: string;
    submittedAt: Timestamp;
    email: string;
    budget: string;
}
export type Timestamp = bigint;
export interface ClientCase {
    id: bigint;
    imageUrl: string;
    projectTitle: string;
    category: Category;
    liveLink: string;
}
export interface ServiceTemplate {
    id: bigint;
    title: string;
    serviceCategory: ServiceCategory;
    tags: Array<string>;
    description: string;
    imageUrl: string;
}
export interface Service {
    id: bigint;
    templates: Array<bigint>;
    icon: string;
    name: string;
    description: string;
    category: ServiceCategory;
}
export interface Testimonial {
    id: bigint;
    clientName: string;
    text: string;
    company: string;
    rating: bigint;
}
export enum Category {
    UIUx = "UIUx",
    FullStack = "FullStack"
}
export enum ServiceCategory {
    Ads = "Ads",
    VideoEditing = "VideoEditing",
    DataEntry = "DataEntry",
    Thumbnails = "Thumbnails",
    Albums = "Albums",
    Animations = "Animations",
    ImageEditing = "ImageEditing",
    SocialMediaPost = "SocialMediaPost"
}
export interface backendInterface {
    addPortfolioItem(projectTitle: string, imageUrl: string, category: Category, liveLink: string): Promise<ClientCase>;
    addService(category: ServiceCategory, name: string, icon: string, description: string, templates: Array<bigint>): Promise<Service>;
    addTemplate(serviceCategory: ServiceCategory, title: string, description: string, imageUrl: string, tags: Array<string>): Promise<ServiceTemplate>;
    addTestimonial(clientName: string, company: string, text: string, rating: bigint): Promise<Testimonial>;
    deleteLead(id: bigint): Promise<boolean>;
    deletePortfolioItem(id: bigint): Promise<boolean>;
    deleteService(id: bigint): Promise<boolean>;
    deleteTemplate(id: bigint): Promise<boolean>;
    deleteTestimonial(id: bigint): Promise<boolean>;
    getPortfolioItem(id: bigint): Promise<ClientCase | null>;
    getService(id: bigint): Promise<Service | null>;
    getTemplate(id: bigint): Promise<ServiceTemplate | null>;
    getTestimonial(id: bigint): Promise<Testimonial | null>;
    listLeads(): Promise<Array<Lead>>;
    listPortfolioItems(): Promise<Array<ClientCase>>;
    listServices(): Promise<Array<Service>>;
    listTemplates(): Promise<Array<ServiceTemplate>>;
    listTemplatesByCategory(category: ServiceCategory): Promise<Array<ServiceTemplate>>;
    listTestimonials(): Promise<Array<Testimonial>>;
    submitLead(name: string, email: string, projectType: string, budget: string): Promise<Lead>;
    updatePortfolioItem(id: bigint, projectTitle: string, imageUrl: string, category: Category, liveLink: string): Promise<boolean>;
    updateService(id: bigint, category: ServiceCategory, name: string, icon: string, description: string, templates: Array<bigint>): Promise<boolean>;
    updateTemplate(id: bigint, serviceCategory: ServiceCategory, title: string, description: string, imageUrl: string, tags: Array<string>): Promise<boolean>;
    updateTestimonial(id: bigint, clientName: string, company: string, text: string, rating: bigint): Promise<boolean>;
}
