import Map from "../../redux/services/Map";

interface LanguageOption {
	key: Map.Language;
	label: string;
	value: Map.Language;
}

export const shortenedSelectOptions: LanguageOption[] = [
	{
		key: "ru",
		label: "РУ",
		value: "ru",
	},
	{
		key: "uk",
		label: "УК",
		value: "uk",
	},
	{
		key: "en",
		label: "EN",
		value: "en",
	},
];

export default shortenedSelectOptions;
