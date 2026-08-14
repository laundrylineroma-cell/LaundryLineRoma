import { Reveal } from "@/components/common/reveal";
import { useTranslation } from "react-i18next";

export function BookingHeader() {
  const { t } = useTranslation();

  return (
    <Reveal className="text-center mb-12">
      <span className="section-badge mb-4">{t("booking.badge")}</span>
      <h2 className="section-title">{t("booking.heading")}</h2>
      <p className="section-subtitle mt-4">{t("booking.subtitleFull")}</p>
    </Reveal>
  );
}
