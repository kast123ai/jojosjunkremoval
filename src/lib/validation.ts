import { z } from "zod";

export const LeadFormSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(100),
  lastName: z.string().trim().min(1, "Last name is required").max(100),
  phone: z.string().trim().min(7, "A valid phone number is required").max(30),
  email: z.string().trim().email("A valid email is required"),
  address: z.string().trim().min(1, "Pickup address is required").max(300),
  service: z.string().max(300).optional().default(""),
  itemNotes: z.string().max(2000).optional().default(""),
  estimatedLoad: z.string().max(100).optional().default(""),
  preferredDate: z.string().max(50).optional().default(""),
  preferredTime: z.string().max(100).optional().default(""),
  urgency: z.string().max(50).optional().default(""),
  notes: z.string().max(2000).optional().default(""),
});

export const QuoteItemSchema = z.object({
  name: z.string().max(100),
  quantity: z.number().int().min(1).max(500),
});

export const ContactFormSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(100),
  lastName: z.string().trim().min(1, "Last name is required").max(100),
  phone: z.string().trim().min(7, "A valid phone number is required").max(30),
  email: z.string().trim().email("A valid email is required"),
  notes: z.string().trim().min(1, "Please tell us what needs to go").max(2000),
});

export const ReviewFormSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  rating: z.number().int().min(1, "Please select a rating").max(5),
  comment: z.string().trim().min(10, "Please write a few words about your experience").max(2000),
});
