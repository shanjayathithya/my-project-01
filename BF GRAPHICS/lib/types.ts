export type UploadedFile = {
  name: string;
  type: string;
  size: number;
  url: string;
  isImage: boolean;
  storage: "cloudinary" | "local";
};

export type ServiceItem = {
  title: string;
  description: string;
  details: string;
  accent: string;
  image: string;
  tags: string[];
};

export type PortfolioItem = {
  title: string;
  category: string;
  description: string;
  coverImage: string;
  images: string[];
  year: string;
};

export type TimelineItem = {
  title: string;
  copy: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export type RequestPayload = {
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  options: string[];
  description: string;
  referenceLinks: string[];
  budget: number;
  deadline: string;
  files: UploadedFile[];
  captchaToken?: string;
  website?: string;
};
