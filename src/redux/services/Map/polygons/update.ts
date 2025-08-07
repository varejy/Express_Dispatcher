import { LatLngLiteral } from "leaflet";
import { Dispatch } from "redux";
import { getPRPC } from "../../../../hooks/usePRPC";
import { ReadyPolygon } from "../../../../pages/PreferencesPages/components/ScreenDirectory/components/PolygonsEditor/type";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import updateAction from "../../../actions/Map/polygons/update";

interface UpdatePolygon {
	taxiServiceId: number;

	name: string;
	position: number;
	vertices: LatLngLiteral[];
	status: boolean;
}

export default function update(value: ReadyPolygon, saveResult = true) {
	return async (dispatch: Dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		const processedValue: UpdatePolygon = {
			taxiServiceId: value.taxiServiceId,

			name: value.name,
			position: value.position,
			vertices: value.vertices.map(([lat, lng]) => ({ lat, lng })),
			status: value.status,
		};

		const polygon = await createRPCQuery(() =>
			prpcow.theirsModel.polygon.update(value.id, processedValue),
		);

		if (saveResult) {
			dispatch(
				updateAction(polygon.id, {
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
