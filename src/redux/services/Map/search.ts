import { defaultLanguage, Language } from "../../../assets/languages/langs";
import { getPRPC } from "../../../hooks/usePRPC";
import SearchType from "../../../types/SearchType";
import createRPCQuery from "../../../utils/createRPCQuery.util";
import { store } from "../../store";

/**
	search(query: string, params: Partial<ISearchInterestsParams>);
 */

interface IPoint {
	lat: number;
	lng: number;
}

interface IMapNearParams {
	point: IPoint;
	zoom?: number;
	radius?: number;
}

interface ISearchInterestsParams {
	searchType: SearchType | SearchType[];
	country?: string;
	near?: IMapNearParams;
	lang?: Language;
}

export default async function search(query, params: ISearchInterestsParams) {
	const prpcow = getPRPC();

	if (!prpcow) return null;

	return createRPCQuery(() => prpcow.theirsModel.map.search(query, params), {
		silent: true,
	}).then((result) => {
		console.log("[search]: Search request and response: ", {
			request: { query, params },
			response: result,
			lang: store.getState().settings.map.mapLanguage || defaultLanguage,
		});

		if (!Array.isArray(result?.objects)) return [];

		return result.objects.map((item) => ({
			...item.properties.language[
				store.getState().settings.map.mapLanguage || defaultLanguage
			],
			coordinates: item.properties.geoCentroid,
			bbox: item.properties.bbox,
			geometry: item.properties.geometry,
			type: item.type,
		}));
	});
}
