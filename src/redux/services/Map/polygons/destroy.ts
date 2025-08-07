import { polygon } from "leaflet";
import { Key } from "react";
import { Dispatch } from "redux";
import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import remove from "../../../actions/Map/polygons/remove";
import { RootState } from "../../../store";

export default function destroy(ids: Key | Key[], saveResult = true) {
	return async (dispatch: Dispatch, getState: () => RootState) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		if (!Array.isArray(ids)) ids = [ids];

		await Promise.all(
			ids
				.filter(
					(id) =>
						!!getState().mapReducer.polygons.find(
							(polygon) => polygon.id === id,
						),
				)
				.map((id) =>
					createRPCQuery(() => prpcow.theirsModel.polygon.delete(id)),
				),
		);

		if (saveResult) return dispatch(remove(ids));

		return undefined;
	};
}
