import type { PortfolioData } from "./types";

/**
 * Seed / placeholder content.
 * Real facts about Tamim Hossain are used exactly as supplied.
 * Projects, brands, training and testimonials are clearly-marked
 * placeholders that the client replaces from the admin panel.
 * This data is also mirrored as INSERTs in supabase/schema.sql.
 */
export const seedData: PortfolioData = {
  fromDatabase: false,
  settings: {
    name: "Tamim Hossain",
    title: "Graphic Design & UI/UX Designer",
    tagline: "I design brands, campaigns and interfaces people remember.",
    hero_intro:
      "Eight years of turning briefs into bold visuals — brand identities, social media campaigns, posters and app & website interfaces for clients in Bangladesh and around the world.",
    about_heading: "Design is not decoration. It is how a brand speaks.",
    about_text:
      "I am Tamim Hossain, a Graphic Design & UI/UX Designer based in Dhaka, working with clients everywhere. Over the last 8 years I have delivered 1500+ design projects for 200+ clients — from logo and brand identity to Facebook campaign creatives, posters, packaging, and complete app and website interfaces.\n\nMy path has taken me from freelance design into leadership roles, including Managing Director at Shunno International Limited and my current role as Assistant Manager at Vejal Nai. That mix of hands-on craft and team leadership means I design with both the artwork and the business result in mind.\n\nEvery project starts the same way: understand the audience, find the one idea worth remembering, then execute it cleanly — on brand, on time, and ready for every screen and print size.",
    email: "tamimhossain908@gmail.com",
    phone: "01955-129718",
    whatsapp: "01955-129718",
    linkedin: "https://www.linkedin.com/in/tamimhossain908/",
    facebook: "https://www.facebook.com/tamimhossain23",
    location: "Dhaka, Bangladesh — working worldwide",
    availability: "Available for freelance work",
    portrait_url: "/images/portrait.png",
    cv_url: "",
    showreel_url: "",
    seo_title: "Tamim Hossain — Graphic Design & UI/UX Designer",
    seo_description:
      "Portfolio of Tamim Hossain, Graphic Design & UI/UX Designer based in Dhaka with 8 years of experience, 1500+ projects and 200+ clients. Branding, social media design, campaigns, posters and app & website UI.",
  },
  stats: [
    { id: "s1", value: 8, suffix: "+", label: "Years of Experience", sort_order: 1, published: true },
    { id: "s2", value: 1500, suffix: "+", label: "Projects Completed", sort_order: 2, published: true },
    { id: "s3", value: 200, suffix: "+", label: "Happy Clients", sort_order: 3, published: true },
  ],
  ticker: [
    "Branding", "Social Media Design", "Campaign Design", "Poster Design",
    "UI/UX Design", "App UI", "Website UI", "Logo Design", "Print Design",
  ].map((label, i) => ({ id: `t${i}`, label, sort_order: i + 1, published: true })),
  categories: ["Branding", "Social Media", "Campaign", "Print & Poster", "UI/UX"].map(
    (name, i) => ({ id: `c${i}`, name, sort_order: i + 1, published: true })
  ),
  projects: [
    { id: "p1", title: "Nova Studio — Brand Identity", category: "Branding", client: "Placeholder client", year: "2026", description: "Logo, colour system and brand guidelines for a creative studio. Placeholder project — replace with real work in admin.", image_url: "/images/work/brand-identity.svg", link_url: "", featured: true, sort_order: 1, published: true },
    { id: "p2", title: "Season Sale — Social Campaign", category: "Social Media", client: "Placeholder client", year: "2026", description: "A full set of Facebook campaign creatives built around one bold offer message. Placeholder project.", image_url: "/images/work/social-campaign.svg", link_url: "", featured: true, sort_order: 2, published: true },
    { id: "p3", title: "FitTrack — Fitness App UI", category: "UI/UX", client: "Placeholder client", year: "2025", description: "End-to-end app interface: onboarding, dashboard, activity tracking and progress screens. Placeholder project.", image_url: "/images/work/app-ui.svg", link_url: "", featured: true, sort_order: 3, published: true },
    { id: "p4", title: "Music Fest — Event Poster", category: "Print & Poster", client: "Placeholder client", year: "2025", description: "Large-format festival poster with a loud typographic system that reads from across the street. Placeholder project.", image_url: "/images/work/poster-festival.svg", link_url: "", featured: false, sort_order: 4, published: true },
    { id: "p5", title: "Aroma Coffee — Packaging", category: "Branding", client: "Placeholder client", year: "2025", description: "Shelf-ready coffee packaging with a warm, premium label system. Placeholder project.", image_url: "/images/work/packaging.svg", link_url: "", featured: false, sort_order: 5, published: true },
    { id: "p6", title: "E-commerce Website UI", category: "UI/UX", client: "Placeholder client", year: "2025", description: "Responsive online store interface — homepage, product pages and a checkout flow designed to convert. Placeholder project.", image_url: "/images/work/website-ui.svg", link_url: "", featured: false, sort_order: 6, published: true },
    { id: "p7", title: "Burger Night — Food Campaign", category: "Campaign", client: "Placeholder client", year: "2024", description: "Key visual and social cut-downs for a restaurant weekend campaign. Placeholder project.", image_url: "/images/work/social-food.svg", link_url: "", featured: false, sort_order: 7, published: true },
    { id: "p8", title: "Saffron Kitchen — Restaurant Branding", category: "Branding", client: "Placeholder client", year: "2024", description: "Identity, menu and signage design for a family restaurant. Placeholder project.", image_url: "/images/work/brand-restaurant.svg", link_url: "", featured: false, sort_order: 8, published: true },
    { id: "p9", title: "Analytics Dashboard UI", category: "UI/UX", client: "Placeholder client", year: "2024", description: "Clean data dashboard interface with a component system for charts, tables and filters. Placeholder project.", image_url: "/images/work/ui-dashboard.svg", link_url: "", featured: false, sort_order: 9, published: true },
  ],
  brands: [
    "Vejal Nai", "Shunno International", "Brand Placeholder", "Your Brand Here",
    "Client Logo", "Studio Name", "Company Ltd.", "Agency Partner",
  ].map((name, i) => ({ id: `b${i}`, name, logo_url: "", sort_order: i + 1, published: true })),
  experience: [
    { id: "e1", role: "Assistant Manager", company: "Vejal Nai", period: "1 year — Present", location: "Dhaka, Bangladesh", description: "Leading design output across branding, social media campaigns and marketing creatives, while keeping quality and deadlines consistent across every channel.", is_current: true, sort_order: 1, published: true },
    { id: "e2", role: "Managing Director", company: "Shunno International Limited", period: "4 years", location: "Dhaka, Bangladesh", description: "Directed the creative side of the company — brand direction, campaign planning and design delivery for a wide range of clients and industries.", is_current: false, sort_order: 2, published: true },
    { id: "e3", role: "Freelance Graphic & UI/UX Designer", company: "Freelance", period: "3 years", location: "Worldwide (remote)", description: "Built the foundation: logos, social media design, posters and interfaces for local and international clients, project after project.", is_current: false, sort_order: 3, published: true },
  ],
  metrics: [
    { id: "m1", value: 8, suffix: "+", label: "Years of experience", sort_order: 1, published: true },
    { id: "m2", value: 1500, suffix: "+", label: "Projects delivered", sort_order: 2, published: true },
    { id: "m3", value: 200, suffix: "+", label: "Clients served", sort_order: 3, published: true },
  ],
  training: [
    { id: "tr1", title: "Graphic Design Training", institution: "Add institute name in admin", year: "Year", description: "Placeholder — replace with real training or certificate details from the admin panel.", certificate_url: "", sort_order: 1, published: true },
    { id: "tr2", title: "UI/UX Design Course", institution: "Add institute name in admin", year: "Year", description: "Placeholder — replace with real training or certificate details from the admin panel.", certificate_url: "", sort_order: 2, published: true },
    { id: "tr3", title: "Education", institution: "Add institution name in admin", year: "Year", description: "Placeholder — replace with real education details from the admin panel.", certificate_url: "", sort_order: 3, published: true },
  ],
  services: [
    { id: "sv1", title: "Logo & Brand Identity", description: "A logo is only the start. I build complete identities — logo, colours, typography and guidelines — so your brand looks consistent everywhere it appears.", deliverables: "Logo suite · Colour & type system · Brand guidelines · Stationery", sort_order: 1, published: true },
    { id: "sv2", title: "Social Media Design", description: "Scroll-stopping Facebook and social creatives designed around one clear message, in complete campaign sets that keep your page looking alive.", deliverables: "Post design · Campaign sets · Cover & profile design · Ad creatives", sort_order: 2, published: true },
    { id: "sv3", title: "Campaign & Key Visual", description: "One strong key visual that carries the whole campaign — then adapted cleanly for social, print, outdoor and every size in between.", deliverables: "Key visual · Campaign adaptation · Banner design · Offer creatives", sort_order: 3, published: true },
    { id: "sv4", title: "Poster & Print Design", description: "Posters, flyers, brochures and packaging that read clearly from a distance and hold up close — print-ready, every time.", deliverables: "Poster · Flyer & brochure · Packaging · Print-ready files", sort_order: 4, published: true },
    { id: "sv5", title: "App UI Design", description: "Mobile app interfaces that feel effortless — clear flows, consistent components and screens your developer can build without guessing.", deliverables: "App screens · Design system · Prototype · Developer handoff", sort_order: 5, published: true },
    { id: "sv6", title: "Website UI Design", description: "Website interfaces designed to convert — strong hierarchy, honest spacing and a layout that works on phone, tablet and desktop.", deliverables: "Landing page · Full website UI · Responsive layouts · Design system", sort_order: 6, published: true },
  ],
  process: [
    { id: "pr1", title: "Brief", description: "We talk through your goal, audience and deadline. I ask the questions that save revisions later.", sort_order: 1, published: true },
    { id: "pr2", title: "Design", description: "I explore directions and present the strongest concept, designed properly — not a rough sketch.", sort_order: 2, published: true },
    { id: "pr3", title: "Revise", description: "Your feedback, applied carefully. We refine colour, type and layout until it feels right.", sort_order: 3, published: true },
    { id: "pr4", title: "Deliver", description: "Final files in every format you need — print-ready, web-ready and organised for your team.", sort_order: 4, published: true },
  ],
  tools: [
    { id: "to1", name: "Adobe Illustrator", short_label: "Ai", note: "Logo, branding & vector artwork", color: "#FF9A00", sort_order: 1, published: true },
    { id: "to2", name: "Adobe Photoshop", short_label: "Ps", note: "Social creatives, posters & photo work", color: "#31A8FF", sort_order: 2, published: true },
    { id: "to3", name: "Figma", short_label: "Fg", note: "App & website UI, prototypes", color: "#A259FF", sort_order: 3, published: true },
    { id: "to4", name: "Adobe XD", short_label: "Xd", note: "Interface design & wireframes", color: "#FF61F6", sort_order: 4, published: true },
    { id: "to5", name: "Adobe Premiere Pro", short_label: "Pr", note: "Video editing & motion cut-downs", color: "#9999FF", sort_order: 5, published: true },
  ],
  testimonials: [
    { id: "te1", name: "Client Name", role: "Role, Company — placeholder", quote: "Replace this with a real client testimonial from the admin panel. A short, specific quote about the work and the result works best.", avatar_url: "", sort_order: 1, published: true },
    { id: "te2", name: "Client Name", role: "Role, Company — placeholder", quote: "Replace this with a real client testimonial from the admin panel. Mention communication, deadlines and design quality.", avatar_url: "", sort_order: 2, published: true },
    { id: "te3", name: "Client Name", role: "Role, Company — placeholder", quote: "Replace this with a real client testimonial from the admin panel. Real words from real clients build trust.", avatar_url: "", sort_order: 3, published: true },
  ],
};
