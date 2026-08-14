import { z } from "zod";

export const bookingSchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required"),
  email: z.string().trim().email("Invalid email address"),
  phone: z.string().trim().min(1, "Phone number is required"),
  tourCode: z.string().trim().min(1, "Tour code is required"),
  company: z.string().trim().min(1, "Company is required"),
  hotel: z.string().trim().min(1, "Hotel is required"),
  date: z.string().trim().min(1, "Date is required"),
  time: z.string().trim().min(1, "Time is required"),
  notes: z.string().trim().optional(),
});

export const feedbackSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  email: z.string().trim().email("Invalid email address"),
  service: z.string().trim().min(1, "Service is required"),
  rating: z.number().int().positive("Rating is required"),
  review: z.string().trim().optional(),
});

export type BookingFormData = z.infer<typeof bookingSchema>;
export type FeedbackFormData = z.infer<typeof feedbackSchema>;
