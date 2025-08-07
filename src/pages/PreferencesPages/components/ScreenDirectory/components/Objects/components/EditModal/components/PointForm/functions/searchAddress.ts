/* eslint-disable import/no-unresolved */
/* eslint-disable no-shadow */

import { ContextedFunction } from "uikit/dist/hooks/useContextedFunction";
import { LatLngLiteral } from "leaflet";
import Map from "../../../../../../../../../../../redux/services/Map";

const searchAddress: ContextedFunction<searchAddress.Context, [], void> =
	// eslint-disable-next-line func-names
	async function () {
		if (
			!this ||
			!this.query ||
			typeof this.searchRadius !== "number" ||
			typeof this.minSearchQueryLength !== "number" ||
			this.query.length < this.minSearchQueryLength ||
			!this.coordinates ||
			!this.onSearch
		)
			return;

		const addresses = await Map.Point.search(this.query, {
			searchType: "address",
			country: "ua",
			language: this.language,
			near: {
				point: this.coordinates,
				radius: this.searchRadius,
			},
		});

		if (!addresses) return;

		this.onSearch(addresses);
	};

declare namespace searchAddress {
	interface Context {
		query?: string;
		searchRadius?: number;
		coordinates?: LatLngLiteral;
		language?: Map.Language;
		minSearchQueryLength?: number;

		onSearch?: (addresses: any[]) => void;
	}
}

export default searchAddress;
