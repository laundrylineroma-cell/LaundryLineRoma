"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { Reveal } from "@/components/common/reveal";
import { StarRating } from "@/components/common/star-rating";
import { FormField } from "@/components/forms/form-field";
import { TextInput } from "@/components/forms/text-input";
import { TextareaInput } from "@/components/forms/textarea-input";
import { SelectField } from "@/components/forms/select-field";
import { useFormSubmit } from "@/hooks/use-form-submit";
import { useReviewServices } from "@/hooks/use-review-services";
import { useLocalizedText } from "@/lib/i18n/helpers";
import type { ReviewFormData, ReviewService } from "@/types";
import { createReviewSchema } from "@/types/review";
import { useTranslation } from "react-i18next";

interface ReviewFormProps {
  onSuccess: boolean;
}

export function ReviewForm({ onSuccess }: ReviewFormProps) {
  const { submitReview, isSubmitting } = useFormSubmit();
  const services = useReviewServices();
  const { getText } = useLocalizedText();
  const { t } = useTranslation();

  const reviewSchema = createReviewSchema(t);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    setValue,
    watch,
  } = useForm<ReviewFormData>({
    resolver: zodResolver(reviewSchema),
    defaultValues: { name: "", email: "", service: "", rating: 0, review: "" },
  });

  const formValues = watch();
  const serviceOptions = services?.map((s: ReviewService) => getText(s.name, s.name_italian)) || [];

  const onSubmit = async (data: ReviewFormData) => {
    try {
      const payload: ReviewFormData = {
        ...data,
        review: data.review ?? "",
      };
      await submitReview(payload);
      reset({ name: "", service: "", rating: 0, review: "" });
      toast.success(t("review.toast.success"), {
        description: t("review.toast.successDesc"),
      });
      window.dispatchEvent(new CustomEvent("review-success"));
    } catch {
      toast.error(t("review.toast.error"), {
        description: t("review.toast.errorDesc"),
      });
    }
  };

  useEffect(() => {
    if (onSuccess) {
      reset({ name: "", email: "", service: "", rating: 0, review: "" });
    }
  }, [onSuccess, reset]);

  return (
    <Reveal>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="glass-card rounded-3xl p-6 md:p-10"
      >
        <div className="grid sm:grid-cols-3 gap-4 mb-4">
          <FormField id="r-name" label={t("review.yourName")} error={errors.name}>
            <TextInput
              id="r-name"
              type="text"
              placeholder={t("review.placeholders.name")}
              autoComplete="off"
              {...register("name")}
            />
          </FormField>
          <FormField id="r-email" label={t("review.yourEmail")} error={errors.email}>
            <TextInput
              id="r-email"
              type="text"
              placeholder={t("review.placeholders.email")}
              autoComplete="off"
              {...register("email")}
            />
          </FormField>
          <FormField id="r-service" label={t("review.service")} error={errors.service}>
            <SelectField
              id="r-service"
              label={t("review.service")}
              placeholder={t("review.selectService")}
              value={formValues.service}
              options={serviceOptions}
              onChange={(v) => setValue("service", v, { shouldValidate: true })}
              showLabel={false}
            />
          </FormField>
        </div>

        <div className="flex flex-col gap-1.5 mb-4">
          <label className="text-xs font-medium text-slate-600 dark:text-slate-300">
            {t("review.yourRating")}
          </label>
          <StarRating
            value={formValues.rating}
            onChange={(rating) => setValue("rating", rating, { shouldValidate: true })}
            interactive
            size={28}
          />
          {errors.rating?.message ? (
            <p className="text-xs text-red-500">{errors.rating.message}</p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5 mb-6">
          <FormField
            id="r-review"
            label={t("review.yourReview")}
            error={errors.review}
          >
            <TextareaInput
              id="r-review"
              rows={4}
              placeholder={t("review.placeholders.review")}
              {...register("review")}
            />
          </FormField>
        </div>

        <button
          type="submit"
          disabled={isSubmitting || formValues.rating === 0}
          className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" /> {t("review.submitting")}
            </>
          ) : (
            <>
              <Send className="w-5 h-5" /> {t("review.submit")}
            </>
          )}
        </button>
      </form>
    </Reveal>
  );
}
