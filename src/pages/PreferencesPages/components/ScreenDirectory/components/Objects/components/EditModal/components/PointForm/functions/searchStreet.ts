/* eslint-disable import/no-unresolved */

import { ContextedFunction } from "uikit/dist/hooks/useContextedFunction";
import { LatLngLiteral } from "leaflet";
import Map from "../../../../../../../../../../../redux/services/Map";

const searchStreet: ContextedFunction<searchStreet.Context, [], void> =
	// eslint-disable-next-line func-names
	async function () {
		if (
			!this ||
			!this.query ||
			typeof this.minSearchQueryLength !== "number" ||
			this.query.length < this.minSearchQueryLength ||
			!this.coordinates ||
			!this.onSearch
		)
			return;

		const streets = await Map.Point.search(this.query, {
			searchType: "street",
			country: "ua",
			language: this.language,
			near: {
				point: this.coordinates,
				radius: this.searchRadius,
			},
		});
		// ?.filter(
		// 	(street) =>
		// 		street.settlement ===
		// 		this.selectedFullSettlement.settlement,
		// )
		// .map((object, index) => ({
		// 	key: index,
		// 	label: `${object.streetType} ${object.street}`,
		// 	value: {
		// 		streetType: object.streetType,
		// 		street: object.street,
		// 		coordinates: object.coordinates,
		// 	},
		// }));

		this.onSearch(streets);
	};

declare namespace searchStreet {
	interface Context {
		query?: string;
		searchRadius?: number;
		coordinates?: LatLngLiteral;
		language?: Map.Language;
		minSearchQueryLength?: number;

		onSearch?: (streets: any[]) => void;
	}
}

export default searchStreet;
