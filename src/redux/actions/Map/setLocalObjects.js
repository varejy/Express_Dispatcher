import mapConstants from "../../constants/map.constants";

const setLocalObjects = (payload) => ({
	type: mapConstants.setLocalObjects,
	payload,
});

export default setLocalObjects;
