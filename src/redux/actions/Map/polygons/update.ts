import { Key } from "react";
import { Polygon } from "../../../../pages/PreferencesPages/components/ScreenDirectory/components/PolygonsEditor/type";
import mapConstants from "../../../constants/map.constants";

export default function update(id: Key, value: Polygon) {
	return {
		type: mapConstants.polygons.update,
		id,
		payload: value,
	};
}
