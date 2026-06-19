import { z } from "zod";

const allowedServices = [
  "Customized T-Shirt Printing",
  "Invitations",
  "Business Cards",
  "Notebooks & Stationery",
  "Branding & Logo Design",
  "Social Media Graphics",
  "Video Editing",
  "Packaging Design",
  "UI/UX Design",
] as const;

const uploadedFileSchema = z.object({
  name: z.string(),
  type: z.string(),
  size: z.number(),
  url: z.string(),
  isImage: z.boolean(),
  storage: z.enum(["cloudinary", "local"]),
});

export const requestSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().min(8, "Please enter a valid phone number."),
  serviceType: z.enum(allowedServices, {
    errorMap: () => ({ message: "Please select a service." }),
  }),
  options: z.array(z.string()).default([]),
  description: z.string().trim().min(24, "Tell us a bit more about the project."),
  referenceLinks: z.array(z.string().url("Reference links must be valid URLs.")).default([]),
  budget: z.number().min(2000).max(5000000),
  deadline: z.string().min(1, "Please choose a deadline."),
  files: z.array(uploadedFileSchema).default([]),
  captchaToken: z.string().optional(),
  website: z.string().max(0).optional(),
});

export type RequestFormValues = z.infer<typeof requestSchema>;
