"use client";

import { SegmentedControl } from "@once-ui-system/core";

import { useLanguage } from "@/components/LanguageProvider";
import type { SiteLanguage } from "@/utils/language";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <SegmentedControl
      compact
      fillWidth={false}
      selected={language}
      onToggle={(value) => setLanguage(value as SiteLanguage)}
      buttons={[
        {
          value: "vi",
          label: "VI",
          size: "s",
          "aria-label": "Hiển thị tiếng Việt",
        },
        {
          value: "en",
          label: "EN",
          size: "s",
          "aria-label": "Show English",
        },
      ]}
    />
  );
}
