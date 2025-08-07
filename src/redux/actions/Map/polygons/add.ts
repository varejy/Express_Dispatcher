import { Polygon } from "../../../../pages/PreferencesPages/components/ScreenDirectory/components/PolygonsEditor/type";
import mapConstants from "../../../constants/map.constants";

export default function update(value: Polygon) {
	return {
		type: mapConstants.polygons.add,
		payload: value,
	};
}
