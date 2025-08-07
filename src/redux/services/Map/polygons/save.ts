import index from ".";
import { getPRPC } from "../../../../hooks/usePRPC";
import {
	ReadyPolygon,
	ReadyPolygonList,
} from "../../../../pages/PreferencesPages/components/ScreenDirectory/components/PolygonsEditor/type";
import { store } from "../../../store";
import destroy from "./destroy";
import storeService from "./store";
import update from "./update";

export default function save(value: ReadyPolygonList) {
	return async (
		dispatch: typeof store.dispatch,
		getState: typeof store.getState,
	) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		const currentValue = getState().mapReducer.polygons as ReadyPolygonList;

		const mappedCurrentValue = currentValue.reduce<
			Record<string, ReadyPolygon>
		>((accumulator, polygon) => {
			accumulator[polygon.id] = polygon;

			return accumulator;
		}, {});

		const mappedValue = value.reduce<Record<string, ReadyPolygon>>(
			(accumulator, polygon) => {
				accumulator[polygon.id] = polygon;

				return accumulator;
			},
			{},
		);

		const currentValueIds = Object.keys(mappedCurrentValue);
		const valueIds = Object.keys(mappedValue);

		const deleted = currentValueIds.filter(
			(currentValueId) => !valueIds.includes(currentValueId),
		);
		const created = valueIds.filter(
			(currentValueId) => !currentValueIds.includes(currentValueId),
		);
		const updated = currentValueIds.filter((currentValueId) =>
			valueIds.includes(currentValueId),
		);

		await Promise.all([
			...deleted.map((polygonId) => dispatch(destroy(polygonId, false))),
			...created.map((polygonId) =>
				dispatch(storeService(mappedValue[polygonId], false)),
			),
			// TODO: Add check if polygon was really changed.
			...updated.map((polygonId) =>
				dispatch(update(mappedValue[polygonId], false)),
			),
		]);

		return dispatch(index());
	};
}
