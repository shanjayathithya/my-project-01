import type { ServiceItem, PortfolioItem, TimelineItem, Testimonial } from "@/lib/types";

export const services: ServiceItem[] = [
  {
    title: "Customized T-Shirt Printing",
    description: "Professional t-shirt graphics and print-ready apparel layouts for brands, events, and teams.",
    details:
      "From college teams to clothing labels, we create clean artwork, size-ready placements, and vendor-friendly print files.",
    accent: "from-sky-400/25 to-cyan-200/10",
    image:
      "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1200&q=80",
    tags: ["Apparel", "Print-ready", "Brand wear"],
  },
  {
    title: "Invitations",
    description: "Elegant wedding and event invitation designs with premium print finishing in mind.",
    details:
      "We design refined invitation suites for weddings, engagements, receptions, and premium events with print-ready layouts.",
    accent: "from-indigo-400/25 to-blueframe-purple/10",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80",
    tags: ["Wedding", "Event cards", "Luxury print"],
  },
  {
    title: "Business Cards",
    description: "Business card designs built for premium first impressions and modern professional branding.",
    details:
      "We create neat, premium business card layouts for founders, agencies, stores, and corporate teams.",
    accent: "from-blueframe/25 to-white/10",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    tags: ["Corporate", "Brand cards", "Print finish"],
  },
  {
    title: "Notebooks & Stationery",
    description: "Notebook, letterhead, and stationery designs for schools, offices, and branded businesses.",
    details:
      "From notebooks to office stationery kits, we build cohesive print assets that stay consistent with your brand.",
    accent: "from-cyan-300/20 to-slate-200/5",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80",
    tags: ["Stationery", "Office print", "Notebook design"],
  },
  {
    title: "Branding & Logo Design",
    description: "Professional logo and branding systems for startups, local businesses, and product brands.",
    details:
      "We create logos, color systems, typography direction, and brand assets that work across print and digital channels.",
    accent: "from-blueframe-purple/20 to-fuchsia-200/10",
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=80",
    tags: ["Logo", "Brand kit", "Identity"],
  },
  {
    title: "Social Media Graphics",
    description: "Social post, ad, and campaign creatives designed for businesses, creators, and local brands.",
    details:
      "We create attention-grabbing social media graphics for launches, offers, festive campaigns, and daily content needs.",
    accent: "from-sky-300/20 to-violet-200/10",
    image:
      "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?auto=format&fit=crop&w=1200&q=80",
    tags: ["Social posts", "Ads", "Campaigns"],
  },
  {
    title: "Video Editing",
    description: "Short-form reels, promotional videos, event highlights, and branded motion edits for digital channels.",
    details:
      "We shape raw footage into polished videos with pacing, captions, transitions, color, music, and export formats ready for Instagram, YouTube, ads, and presentations.",
    accent: "from-rose-300/20 to-sky-300/10",
    image:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80",
    tags: ["Reels", "Promos", "Motion edits"],
  },
  {
    title: "Packaging Design",
    description: "Product packaging designs that look premium online and feel ready for real print production.",
    details:
      "We design labels, boxes, sleeves, and packaging visuals that suit retail products, gifting, and D2C launches.",
    accent: "from-teal-300/20 to-blueframe/10",
    image:
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80",
    tags: ["Boxes", "Labels", "Retail ready"],
  },
  {
    title: "UI/UX Design",
    description: "Conversion-focused digital experiences with motion, systems thinking, and polish.",
    details:
      "Product strategy, flows, wireframes, UI systems, responsive design, and developer-ready handoff.",
    accent: "from-blueframe/20 to-blueframe-purple/12",
    image:
      "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80",
    tags: ["Flows", "Responsive UI", "Design systems"],
  },
];

export const portfolio: PortfolioItem[] = [
  {
    title: "Nebula Streetwear Capsule",
    category: "T-Shirts",
    description:
      "A capsule merch system with oversized graphics, print-ready separations, and launch visuals for a streetwear drop.",
    coverImage:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1400&q=80",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1400&q=80",
    ],
    year: "2026",
  },
  {
    title: "Aurora Wedding Suite",
    category: "Invitations",
    description:
      "An elegant invitation system with layered inserts, metallic accents, and mobile-first motion previews for guests.",
    coverImage:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=80",
    images: [
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1400&q=80",
    ],
    year: "2025",
  },
  {
    title: "Monolith Founder Cards",
    category: "Business Cards",
    description:
      "Premium founder cards with high-contrast branding, tactile stock recommendations, and metallic foil-ready layouts.",
    coverImage:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1400&q=80",
    images: [
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80",
    ],
    year: "2026",
  },
  {
    title: "Northline Identity System",
    category: "Branding",
    description:
      "A visual identity refresh spanning logo lockups, packaging cues, social launch creatives, and campaign art direction.",
    coverImage:
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1400&q=80",
    images: [
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1523726491678-bf852e717f6a?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1400&q=80",
    ],
    year: "2025",
  },
  {
    title: "Orbit Launch Content Suite",
    category: "Social Media Designs",
    description:
      "A campaign system combining launch posts, motion frames, and ad layouts for a product reveal across multiple platforms.",
    coverImage:
      "https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&w=1400&q=80",
    images: [
      "https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1400&q=80",
    ],
    year: "2026",
  },
  {
    title: "Pulse Video Campaign",
    category: "Video Editing",
    description:
      "A fast-paced video package with social cutdowns, captions, thumbnail direction, and launch-ready exports for paid and organic channels.",
    coverImage:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1400&q=80",
    images: [
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=1400&q=80",
    ],
    year: "2026",
  },
];

export const timeline: TimelineItem[] = [
  {
    title: "Discovery & Strategy",
    copy: "We align on goals, audience, references, constraints, and production context.",
  },
  {
    title: "Creative Direction",
    copy: "Moodboards, motion references, and concept routes lock the visual tone early.",
  },
  {
    title: "Design & Review",
    copy: "We craft assets, prototypes, and mockups, then tighten the work with structured feedback.",
  },
  {
    title: "Delivery & Launch",
    copy: "You receive organized production files, implementation support, and next-step guidance.",
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "BlueFrame translated our rough idea into a launch-ready brand world. The polish felt far beyond a typical design vendor.",
    name: "Maya Rao",
    role: "Founder, Northline Naturals",
  },
  {
    quote:
      "Their invitation system looked premium in motion and even better in print. Guests kept asking who designed it.",
    name: "Ishaan & Rhea",
    role: "Event Clients",
  },
  {
    quote:
      "Fast, collaborative, and unusually thoughtful about production constraints. The team saved us multiple rounds with vendors.",
    name: "Karan Mehta",
    role: "Marketing Lead, Monolith Studio",
  },
];

export const requestSteps = [
  "Personal Info",
  "Service Selection",
  "Project Details",
  "Budget & Timeline",
  "Review & Submit",
] as const;
