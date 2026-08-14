import { Reveal } from "@/components/common/reveal";
import { useTranslation } from "react-i18next";

export function ReviewHeader() {
  const { t } = useTranslation();

  return (
    <Reveal className="text-center mb-12">
      <span className="section-badge mb-4">{t("review.badge")}</span>
      <h2 className="section-title">{t("review.heading")}</h2>
      <p className="section-subtitle mt-4">{t("review.subtitleFull")}</p>
    </Reveal>
  );
}
