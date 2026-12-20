export type FieldType = "text" | "textarea" | "number" | "checkbox" | "file" | "select" | "color";

export interface Field {
  name: string;
  label: string;
  type: FieldType;
  options?: string[];
  accept?: string;
  full?: boolean;
  hint?: string;
}

export interface Collection {
  key: string;
  table: string;
  label: string;
  titleField: string;
  subtitleField?: string;
  thumbField?: string;
  fields: Field[];
}

const CATEGORIES = ["Branding", "Social Media", "Campaign", "Print & Poster", "UI/UX"];
const IMG = "image/*";

export const COLLECTIONS: Collection[] = [
  {
    key: "projects", table: "projects", label: "Projects",
    titleField: "title", subtitleField: "category", thumbField: "image_url",
    fields: [
      { name: "title", label: "Project title", type: "text" },
      { name: "category", label: "Category", type: "select", options: CATEGORIES },
      { name: "client", label: "Client name", type: "text" },
      { name: "year", label: "Year", type: "text" },
      { name: "description", label: "Description", type: "textarea", full: true },
      { name: "image_url", label: "Project image", type: "file", accept: IMG, full: true },
      { name: "link_url", label: "Project link (optional)", type: "text", hint: "External link opened when the card is clicked. Leave empty for none." },
      { name: "featured", label: "Featured project", type: "checkbox" },
    ],
  },
  {
    key: "categories", table: "project_categories", label: "Project Categories",
    titleField: "name",
    fields: [{ name: "name", label: "Category name", type: "text" }],
  },
  {
    key: "brands", table: "brands", label: "Brands",
    titleField: "name", thumbField: "logo_url",
    fields: [
      { name: "name", label: "Brand name", type: "text" },
      { name: "logo_url", label: "Brand logo", type: "file", accept: IMG, full: true, hint: "Transparent PNG works best. Without a logo, the brand name is shown as text." },
    ],
  },
  {
    key: "services", table: "services", label: "Services",
    titleField: "title",
    fields: [
      { name: "title", label: "Service title", type: "text", full: true },
      { name: "description", label: "Description", type: "textarea", full: true },
      { name: "deliverables", label: "Deliverables (separate with ·)", type: "text", full: true },
    ],
  },
  {
    key: "experience", table: "experience", label: "Experience",
    titleField: "role", subtitleField: "company",
    fields: [
      { name: "role", label: "Job title", type: "text" },
      { name: "company", label: "Company", type: "text" },
      { name: "period", label: "Period (e.g. 2025 — Present)", type: "text" },
      { name: "location", label: "Location", type: "text" },
      { name: "description", label: "Description", type: "textarea", full: true },
      { name: "is_current", label: "Current role", type: "checkbox" },
    ],
  },
  {
    key: "training", table: "training", label: "Education & Training",
    titleField: "title", subtitleField: "institution",
    fields: [
      { name: "title", label: "Title", type: "text" },
      { name: "institution", label: "Institution", type: "text" },
      { name: "year", label: "Year", type: "text" },
      { name: "description", label: "Description", type: "textarea", full: true },
      { name: "certificate_url", label: "Certificate file (optional)", type: "file", accept: "image/*,.pdf", full: true },
    ],
  },
  {
    key: "testimonials", table: "testimonials", label: "Testimonials",
    titleField: "name", subtitleField: "role", thumbField: "avatar_url",
    fields: [
      { name: "name", label: "Client name", type: "text" },
      { name: "role", label: "Role / company", type: "text" },
      { name: "quote", label: "Quote", type: "textarea", full: true },
      { name: "avatar_url", label: "Client photo (optional)", type: "file", accept: IMG, full: true },
    ],
  },
  {
    key: "tools", table: "tools", label: "Tools",
    titleField: "name", subtitleField: "note",
    fields: [
      { name: "name", label: "Tool name", type: "text" },
      { name: "short_label", label: "Short label (e.g. Ai, Ps)", type: "text" },
      { name: "note", label: "What you use it for", type: "text", full: true },
      { name: "color", label: "Tile colour", type: "color" },
    ],
  },
  {
    key: "process", table: "process_steps", label: "Process Steps",
    titleField: "title",
    fields: [
      { name: "title", label: "Step title", type: "text", full: true },
      { name: "description", label: "Description", type: "textarea", full: true },
    ],
  },
  {
    key: "stats", table: "stats", label: "Hero Stats",
    titleField: "label",
    fields: [
      { name: "value", label: "Number", type: "number" },
      { name: "suffix", label: "Suffix (e.g. +)", type: "text" },
      { name: "label", label: "Label", type: "text", full: true },
    ],
  },
  {
    key: "metrics", table: "metrics", label: "Experience Metrics",
    titleField: "label",
    fields: [
      { name: "value", label: "Number", type: "number" },
      { name: "suffix", label: "Suffix (e.g. +)", type: "text" },
      { name: "label", label: "Label", type: "text", full: true },
    ],
  },
  {
    key: "ticker", table: "ticker_items", label: "Skills Ticker",
    titleField: "label",
    fields: [{ name: "label", label: "Ticker text", type: "text", full: true }],
  },
];

export const SETTINGS_FIELDS: Field[] = [
  { name: "name", label: "Full name", type: "text" },
  { name: "title", label: "Title / designation", type: "text" },
  { name: "tagline", label: "Tagline", type: "text", full: true },
  { name: "hero_intro", label: "Hero introduction", type: "textarea", full: true },
  { name: "about_heading", label: "About heading", type: "text", full: true },
  { name: "about_text", label: "About text (blank line = new paragraph)", type: "textarea", full: true },
  { name: "portrait_url", label: "Portrait photo", type: "file", accept: IMG, full: true },
  { name: "cv_url", label: "CV file (PDF)", type: "file", accept: ".pdf", full: true },
  { name: "showreel_url", label: "Showreel video (MP4)", type: "file", accept: "video/*", full: true },
  { name: "availability", label: "Availability badge text", type: "text" },
  { name: "location", label: "Location line", type: "text" },
  { name: "email", label: "Email", type: "text" },
  { name: "phone", label: "Phone", type: "text" },
  { name: "whatsapp", label: "WhatsApp number", type: "text" },
  { name: "linkedin", label: "LinkedIn link", type: "text" },
  { name: "facebook", label: "Facebook link", type: "text" },
  { name: "seo_title", label: "SEO title (browser tab / Google)", type: "text", full: true },
  { name: "seo_description", label: "SEO description", type: "textarea", full: true },
];
