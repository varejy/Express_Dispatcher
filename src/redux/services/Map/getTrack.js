import request from "superagent";
import setTrack from "../../actions/Map/setTrack";
import base from "../base";

import { baseHost } from "../domain/domain";

import { store } from "../../store";

export default function getTrack(values) {
	const { routeCalculationMode: modeForTrack } = store.getState().mapSettings;
	const points = [...values];
	delete points[0];
	delete points[points.length - 1];
	return (dispatch) =>
		base(
			request.post(`${baseHost}/map/calcRoute`).send({
				origin: values[0],
				interm:
					values.length > 2
						? points.filter((item) => item !== null)
						: [],
				destination: values[values.length - 1],
				mode: modeForTrack || "driving",
			}),
		)
			.then((payload) => {
				dispatch(
					setTrack({
						coordinates: payload.data.segments.map((item) =>
							item.map((point) => point.reverse()),
						),
						distance: payload.data.distance,
						track:
							payload.data.polygons.map((item) => ({
								...item,
								polygon: item.polygon.map((block) =>
									block.reverse(),
								),
							})) || [],
					}),
				);
			})
			.catch((error) => {
				console.log(error);
			});
}
