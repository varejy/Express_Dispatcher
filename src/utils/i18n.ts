import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import Backend from "i18next-http-backend";
import { languagePackages } from "../assets/languages/langs";

i18next
	.use(initReactI18next)
	.use(LanguageDetector)
	.use(Backend)
	.init({
		lng: "ru",
		fallbackLng: "ru",
		debug: false,
		resources: {
			ru: {
				translation: languagePackages.ru.translation,
			},
		},
		preload: false,
		react: {
			useSuspense: false,
			// wait: true,
			// bindStore: false,
		},
		interpolation: {
			escapeValue: false,
		},
	});

export default i18next;
