import { z } from "zod";
import type { BookingFormData } from "./index";

export const emptyForm: BookingFormData = {
  fullName: "",
  email: "",
  phone: "",
  tourCode: "",
  company: "",
  hotel: "",
  date: "",
  time: "",
  notes: "",
};

export const createBookingSchema = (t: (key: string) => string) =>
  z.object({
    fullName: z.string().trim().min(1, t("booking.errors.fullName")),
    email: z.string().trim().email(t("booking.errors.email")),
    phone: z.string().trim().min(1, t("booking.errors.phone")),
    tourCode: z.string().trim().min(1, t("booking.errors.tourCode")),
    company: z.string().trim().min(1, t("booking.errors.company")),
    hotel: z.string().trim().min(1, t("booking.errors.hotel")),
    date: z.string().trim().min(1, t("booking.errors.date")),
    time: z.string().trim().min(1, t("booking.errors.time")),
    notes: z.string().trim().optional(),
  });

export const createBookingTextFields = (t: (key: string) => string) => [
  {
    name: "fullName" as const,
    label: t("booking.fullName"),
    type: "text" as const,
    placeholder: t("booking.placeholders.fullName"),
  },
  {
    name: "email" as const,
    label: t("booking.email"),
    type: "email" as const,
    placeholder: t("booking.placeholders.email"),
  },
  {
    name: "phone" as const,
    label: t("booking.phone"),
    type: "tel" as const,
    placeholder: t("booking.placeholders.phone"),
  },
  {
    name: "tourCode" as const,
    label: t("booking.tourCode"),
    type: "text" as const,
    placeholder: t("booking.placeholders.tourCode"),
  },
] as const;
