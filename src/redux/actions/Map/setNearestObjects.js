import mapConstants from "../../constants/map.constants";

const setNearestObjects = (payload) => ({
	type: mapConstants.setNearestObjects,
	payload,
});

export default setNearestObjects;
