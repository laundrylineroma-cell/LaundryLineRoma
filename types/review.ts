import { z } from "zod";
import type { ReviewFormData } from "./index";

export const createReviewSchema = (t: (key: string) => string) =>
  z.object({
    name: z.string().trim().min(1, t("review.errors.name")),
    email: z.string().trim().min(1, t("review.errors.email")).email(t("review.errors.emailInvalid")),
    service: z.string().trim().min(1, t("review.errors.service")),
    rating: z.number().int().positive(t("review.errors.rating")),
    review: z.string().trim().optional().or(z.literal("")),
  });
