import mapConstants from "../../constants/map.constants";

const addNewPoint = (payload) => ({
	type: mapConstants.addNewPoint,
	payload,
});

export default addNewPoint;
