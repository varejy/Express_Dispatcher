import { PolygonList } from "../../../../pages/PreferencesPages/components/ScreenDirectory/components/PolygonsEditor/type";
import mapConstants from "../../../constants/map.constants";

export default function set(value: PolygonList) {
	return {
		type: mapConstants.polygons.set,
		payload: value,
	};
}
