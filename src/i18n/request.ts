import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";
import { Locale } from "./config";

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = (await requestLocale) as Locale;

  if (!locale || !routing.locales.includes(locale)) {
    locale = routing.defaultLocale;
  }

  const [common, landing, auth, dashboard] = await Promise.all([
    import(`./${locale}/common.json`),
    import(`./${locale}/landing.json`),
    import(`./${locale}/auth.json`),
    import(`./${locale}/dashboard.json`),
  ]);

  return {
    locale,
    messages: {
      common: common.default,
      landing: landing.default,
      auth: auth.default,
      dashboard: dashboard.default,
    },
  };
});
