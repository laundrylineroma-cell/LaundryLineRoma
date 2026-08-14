"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { Reveal } from "@/components/common/reveal";
import { FlatpickrField } from "@/components/common/flatpickr-field";
import { FormField } from "@/components/forms/form-field";
import { TextInput } from "@/components/forms/text-input";
import { SelectField } from "@/components/forms/select-field";
import { useCompanies } from "@/hooks/use-companies";
import { useHotels } from "@/hooks/use-hotels";
import { useFormSubmit } from "@/hooks/use-form-submit";
import { useTranslation } from "react-i18next";
import type { BookingFormData } from "@/types";
import { createBookingSchema, createBookingTextFields, emptyForm } from "@/types/booking";

interface BookingFormProps {
  onSuccess: boolean;
}

export function BookingForm({ onSuccess }: BookingFormProps) {
  const companies = useCompanies();
  const hotels = useHotels();
  const { submitBooking, isSubmitting } = useFormSubmit();
  const { t } = useTranslation();

  const bookingSchema = createBookingSchema(t);
  const textFields = createBookingTextFields(t);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    setValue,
    watch,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: emptyForm,
  });

  const formValues = watch();

  const onSubmit = async (data: BookingFormData) => {
    try {
      await submitBooking(data);
      reset(emptyForm);
      toast.success(t("booking.toast.success"), {
        description: t("booking.toast.successDesc"),
      });
      window.dispatchEvent(new CustomEvent("booking-success"));
    } catch {
      toast.error(t("booking.toast.error"), {
        description: t("booking.toast.errorDesc"),
      });
    }
  };

  useEffect(() => {
    if (onSuccess) {
      reset(emptyForm);
    }
  }, [onSuccess, reset]);

  return (
    <Reveal>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="glass-card rounded-3xl p-6 md:p-10"
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {textFields.map((field) => (
            <FormField
              key={field.name}
              id={field.name}
              label={field.label}
              error={errors[field.name]}
            >
              <TextInput
                id={field.name}
                type={field.type}
                placeholder={field.placeholder}
                autoComplete="off"
                {...register(field.name)}
              />
            </FormField>
          ))}

          <FormField
            id="company"
            label={t("booking.company")}
            error={errors.company}
          >
            <SelectField
              id="company"
              label={t("booking.company")}
              placeholder={t("booking.selectCompany")}
              value={formValues.company}
              options={companies ?? []}
              onChange={(v) => setValue("company", v, { shouldValidate: true })}
              showLabel={false}
            />
          </FormField>

          <FormField id="hotel" label={t("booking.hotel")} error={errors.hotel}>
            <SelectField
              id="hotel"
              label={t("booking.hotel")}
              placeholder={t("booking.selectHotel")}
              value={formValues.hotel}
              options={hotels ?? []}
              onChange={(v) => setValue("hotel", v, { shouldValidate: true })}
              showLabel={false}
            />
          </FormField>

          <FormField id="date" label={t("booking.date")} error={errors.date}>
            <FlatpickrField
              id="date"
              label={t("booking.date")}
              placeholder={t("booking.selectDate")}
              value={formValues.date}
              onChange={(v) => setValue("date", v, { shouldValidate: true })}
              mode="date"
              showLabel={false}
            />
          </FormField>

          <FormField id="time" label={t("booking.time")} error={errors.time}>
            <FlatpickrField
              id="time"
              label={t("booking.time")}
              placeholder={t("booking.selectTime")}
              value={formValues.time}
              onChange={(v) => setValue("time", v, { shouldValidate: true })}
              mode="time"
              showLabel={false}
            />
          </FormField>

          <FormField id="notes" label={t("booking.notes")} error={errors.notes}>
            <TextInput
              id="notes"
              type="text"
              placeholder={t("booking.placeholders.notes")}
              autoComplete="off"
              {...register("notes")}
            />
          </FormField>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary w-full mt-6 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" /> {t("booking.sending")}
            </>
          ) : (
            <>
              <Send className="w-5 h-5" /> {t("booking.submit")}
            </>
          )}
        </button>
      </form>
    </Reveal>
  );
}
