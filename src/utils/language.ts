export type SiteLanguage = "vi" | "en";

export const DEFAULT_LANGUAGE: SiteLanguage = "vi";
export const SITE_LANGUAGE_COOKIE = "site-language";
export const SITE_LANGUAGE_STORAGE_KEY = "site-language";

const LANGUAGE_SUFFIX: Record<SiteLanguage, string> = {
  vi: "Vi",
  en: "En",
};

export function isSiteLanguage(value: unknown): value is SiteLanguage {
  return value === "vi" || value === "en";
}

export function getLocalizedField(
  data: Record<string, unknown>,
  key: string,
  language: SiteLanguage,
) {
  const localizedValue = data[`${key}${LANGUAGE_SUFFIX[language]}`];
  const fallbackValue = data[key];

  if (typeof localizedValue === "string" && localizedValue.trim()) {
    return localizedValue;
  }

  if (typeof fallbackValue === "string") {
    return fallbackValue;
  }

  return "";
}

export function selectLocalizedContent(content: string, language: SiteLanguage) {
  const markerPattern = /<!--\s*lang:(vi|en)\s*-->/g;
  const matches = Array.from(content.matchAll(markerPattern));

  if (matches.length === 0) {
    return content;
  }

  const sections = new Map<SiteLanguage, string>();

  matches.forEach((match, index) => {
    const markerIndex = match.index ?? 0;
    const nextMarkerIndex = matches[index + 1]?.index ?? content.length;
    const section = content.slice(markerIndex + match[0].length, nextMarkerIndex).trim();
    const markerLanguage = match[1];

    if (isSiteLanguage(markerLanguage)) {
      sections.set(markerLanguage, section);
    }
  });

  return (
    sections.get(language) ||
    sections.get(DEFAULT_LANGUAGE) ||
    Array.from(sections.values())[0] ||
    ""
  );
}
