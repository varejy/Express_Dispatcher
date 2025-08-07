import { Option } from "uikit";
import typedKeys from "../../utils/typedKeys";
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import ruTranslation from "./ru.yml";

type TRecord<T> = Record<string, T>;
interface RecursiveDictionary extends TRecord<string | RecursiveDictionary> {}

interface LanguagePackage {
	name: string;
	translation: RecursiveDictionary;
}

export type Language = "en" | "ru" | "uk";
type LanguagePackages = Record<Language, LanguagePackage>;

export const languagePackages: LanguagePackages = {
	ru: {
		name: "Русский",
		translation: ruTranslation,
	},
	en: {
		name: "English",
		translation: ruTranslation,
	},
	uk: {
		name: "Українська",
		translation: ruTranslation,
	},
} as const;

export const languages: Language[] = typedKeys(languagePackages);
export const defaultLanguage: Language = "ru";

export const languageOptions: Option<Language>[] = typedKeys(
	languagePackages,
).map((key) => ({
	key,
	value: key,
	label: languagePackages[key].name,
}));
