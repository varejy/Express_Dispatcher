import { Key } from "react";
import mapConstants from "../../../constants/map.constants";

export default function remove(ids: Key | Key[]) {
	if (!Array.isArray(ids)) ids = [ids];

	return {
		type: mapConstants.polygons.remove,
		ids,
	};
}
