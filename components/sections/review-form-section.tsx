"use client";

import { useState, useEffect } from "react";
import { MessageSquare } from "lucide-react";
import { useTranslation } from "react-i18next";
import { ReviewHeader } from "@/components/review/review-header";
import { ReviewForm } from "@/components/review/review-form";
import { SuccessModal } from "@/components/booking/success-modal";

export function ReviewFormSection() {
  const { t } = useTranslation();
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const handleSuccess = () => setSuccess(true);
    window.addEventListener("review-success", handleSuccess);
    return () => window.removeEventListener("review-success", handleSuccess);
  }, []);

  return (
    <section id="review" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/5 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ReviewHeader />
        <ReviewForm onSuccess={success} />
      </div>

      {success && (
        <SuccessModal
          icon={<MessageSquare className="w-16 h-16 text-blue-500" />}
          title={t("review.successTitle")}
          message={t("review.successMessage")}
          buttonText={t("booking.done")}
          onClose={() => setSuccess(false)}
        />
      )}
    </section>
  );
}
