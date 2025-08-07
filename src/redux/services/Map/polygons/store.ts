import { LatLngLiteral } from "leaflet";
import { Dispatch } from "redux";
import { getPRPC } from "../../../../hooks/usePRPC";
import { ReadyPolygon } from "../../../../pages/PreferencesPages/components/ScreenDirectory/components/PolygonsEditor/type";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import add from "../../../actions/Map/polygons/add";

interface StorePolygon {
	taxiServiceId: number;
	name: string;
	vertices: LatLngLiteral[];
	status: boolean;
}

export default function store(value: ReadyPolygon, saveResult = true) {
	return async (dispatch: Dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		const processedValue: StorePolygon = {
			taxiServiceId: value.taxiServiceId,
			name: value.name,
			vertices: value.vertices.map(([lat, lng]) => ({ lat, lng })),
			status: value.status,
		};

		const polygon = await createRPCQuery(() =>
			prpcow.theirsModel.polygon.create(processedValue),
		);

		if (saveResult) {
			dispatch(
				add({
					id: polygon.id,
					name: polygon.name,
					position: polygon.position,
					vertices: polygon.vertices[0].map(({ lat, lng }) => [
						lat,
						lng,
					]),
					status: polygon.status,
				}),
			);
		}

		return null;
	};
}
