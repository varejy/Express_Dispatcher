import mapConstants from "../../constants/map.constants";

const addPolygon = (payload) => ({
	type: mapConstants.addPolygon,
	payload,
});

export default addPolygon;
