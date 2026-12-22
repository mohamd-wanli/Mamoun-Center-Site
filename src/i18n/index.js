import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import ar from "./ar.json";
import en from "./en.json";

// Remove the deployment directory from the URL before detecting language.
const basePath = import.meta.env.BASE_URL.replace(/\/+$/, "");
const pathname = window.location.pathname;

const appPath =
  basePath && (pathname === basePath || pathname.startsWith(`${basePath}/`))
    ? pathname.slice(basePath.length) || "/"
    : pathname;

// The URL is the source of truth.
export const language = /^\/en(?:\/|$)/.test(appPath) ? "en" : "ar";

export const locale = language === "en" ? "en-GB" : "ar-SY";
document.documentElement.lang = language;
document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
i18n.use(initReactI18next).init({
  lng: language,
  fallbackLng: "ar",
  resources: {
    ar: { translation: ar },
    en: { translation: en },
  },
  keySeparator: false,
  nsSeparator: false,
  interpolation: {
    escapeValue: false,
  },
  initImmediate: false,
});

export const t = (key, values) => i18n.t(key, values);

export default i18n;
