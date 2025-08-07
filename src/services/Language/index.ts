import shortenedSelectOptions from "./constants";

type Language = "uk" | "ru" | "en";

namespace Language {
	export const constants = {
		select: {
			options: {
				shortened: shortenedSelectOptions,
			},
		},
	};
}

export default Language;
