import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z
    .string()
    .min(10, "Please enter a valid 10-digit mobile number")
    .regex(/^[0-9+\s-]{10,15}$/, "Please enter a valid phone number"),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  city: z.string().optional().or(z.literal("")),
  customerType: z
    .enum(["RESIDENTIAL", "COMMERCIAL", "INDUSTRIAL", "AGRICULTURAL"])
    .default("RESIDENTIAL"),
  message: z.string().min(5, "Message must be at least 5 characters"),
});

export const quoteFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z
    .string()
    .min(10, "Please enter a valid 10-digit mobile number")
    .regex(/^[0-9+\s-]{10,15}$/, "Please enter a valid phone number"),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  city: z.string().min(2, "Please enter your city/town in MP"),
  customerType: z.enum([
    "RESIDENTIAL",
    "COMMERCIAL",
    "INDUSTRIAL",
    "AGRICULTURAL",
  ]),
  monthlyBill: z.coerce.number().min(500, "Monthly bill must be at least ₹500"),
  roofArea: z.coerce.number().optional(),
  message: z.string().optional().or(z.literal("")),
});

export const calculatorLeadSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z
    .string()
    .min(10, "Please enter a valid 10-digit mobile number")
    .regex(/^[0-9+\s-]{10,15}$/, "Please enter a valid phone number"),
  city: z.string().optional().or(z.literal("")),
  monthlyBill: z.coerce.number(),
  roofArea: z.coerce.number(),
  recommendedKw: z.coerce.number().optional(),
});

export const leadStatusUpdateSchema = z.object({
  leadId: z.string(),
  status: z.enum([
    "NEW",
    "CONTACTED",
    "SITE_VISIT",
    "QUOTED",
    "WON",
    "LOST",
  ]),
});

export const leadNoteSchema = z.object({
  leadId: z.string(),
  body: z.string().min(2, "Note cannot be empty"),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const serviceSchema = z.object({
  slug: z.string().min(2),
  title: z.string().min(2),
  summary: z.string().min(10),
  content: z.string().min(20),
  iconOrImage: z.string().optional(),
  order: z.coerce.number().default(0),
  isPublished: z.boolean().default(true),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
});

export const projectSchema = z.object({
  slug: z.string().min(2),
  title: z.string().min(2),
  location: z.string().min(2),
  type: z.enum(["RESIDENTIAL", "COMMERCIAL", "INDUSTRIAL", "AGRICULTURAL"]),
  capacityKw: z.coerce.number().min(0.5),
  summary: z.string().min(10),
  content: z.string().min(20),
  coverImage: z
    .string()
    .min(1, "Cover image is required")
    .refine(
      (val) => val.startsWith("/") || /^https?:\/\//.test(val),
      "Must be a valid URL or image path"
    ),
  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(true),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
});

export const postSchema = z.object({
  slug: z.string().min(2),
  title: z.string().min(2),
  excerpt: z.string().min(10),
  content: z.string().min(20),
  category: z.string().min(2),
  tags: z.string().default("[]"),
  status: z.enum(["DRAFT", "PUBLISHED", "SCHEDULED"]),
  coverImage: z.string().optional(),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
});

export const faqSchema = z.object({
  question: z.string().min(5),
  answer: z.string().min(10),
  order: z.coerce.number().default(0),
});

export const testimonialSchema = z.object({
  name: z.string().min(2),
  location: z.string().min(2),
  rating: z.coerce.number().min(1).max(5).default(5),
  quote: z.string().min(10),
  photoUrl: z.string().optional(),
  order: z.coerce.number().default(0),
  isPublished: z.boolean().default(true),
});

export const createUserSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: z.enum(["SUPER_ADMIN", "EDITOR", "SALES"]),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(8, "New password must be at least 8 characters"),
  confirmPassword: z.string().min(8, "Please confirm your new password"),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "New passwords do not match",
  path: ["confirmPassword"],
});

export const adminResetPasswordSchema = z.object({
  userId: z.string(),
  newPassword: z.string().min(8, "New password must be at least 8 characters"),
});

