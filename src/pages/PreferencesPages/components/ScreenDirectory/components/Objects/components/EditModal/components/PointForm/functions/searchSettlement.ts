/* eslint-disable import/no-unresolved */

import { ContextedFunction } from "uikit/dist/hooks/useContextedFunction";
import Map from "../../../../../../../../../../../redux/services/Map";

const searchSettlement: ContextedFunction<searchSettlement.Context, [], void> =
	// eslint-disable-next-line func-names
	async function () {
		if (
			!this ||
			!this.query ||
			this.query.length < this.minSearchQueryLength
		)
			return;

		const settlements = await Map.Point.search(this.query, {
			searchType: "settlement",
			country: "ua",
			language: this.language,
		});

		this.onSearch(settlements);
	};

declare namespace searchSettlement {
	interface Context {
		query: string;
		language: Map.Language;
		minSearchQueryLength: number;

		onSearch: (settlements: any[]) => void;
	}
}

export default searchSettlement;
