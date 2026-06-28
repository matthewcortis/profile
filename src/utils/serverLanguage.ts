import { cookies } from "next/headers";

import { DEFAULT_LANGUAGE, isSiteLanguage, SITE_LANGUAGE_COOKIE } from "@/utils/language";
import type { SiteLanguage } from "@/utils/language";

export async function getServerLanguage(): Promise<SiteLanguage> {
  const cookieStore = await cookies();
  const cookieLanguage = cookieStore.get(SITE_LANGUAGE_COOKIE)?.value;

  return isSiteLanguage(cookieLanguage) ? cookieLanguage : DEFAULT_LANGUAGE;
}
