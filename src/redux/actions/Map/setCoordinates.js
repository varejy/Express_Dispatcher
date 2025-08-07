import mapConstants from "../../constants/map.constants";

const setCoordinates = (payload) => ({
	type: mapConstants.setCoordinates,
	payload,
});

export default setCoordinates;
