"use client";

import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { BookingHeader } from "@/components/booking/booking-header";
import { BookingForm } from "@/components/booking/booking-form";
import { SuccessModal } from "@/components/booking/success-modal";

export function BookingSection() {
  const { t } = useTranslation();
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const handleSuccess = () => setSuccess(true);
    window.addEventListener("booking-success", handleSuccess);
    return () => window.removeEventListener("booking-success", handleSuccess);
  }, []);

  return (
    <section id="booking" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/40 to-transparent dark:via-blue-950/20" />
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <BookingHeader />
        <BookingForm onSuccess={success} />
      </div>

      <AnimatePresence>
        {success && (
          <SuccessModal
            icon={<CheckCircle2 className="w-16 h-16 text-blue-500" />}
            title={t("booking.successTitle")}
            message={t("booking.successMessage")}
            buttonText={t("booking.done")}
            onClose={() => setSuccess(false)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
