import mapConstants from "../../constants/map.constants";

const setActivePoint = (payload) => ({
	type: mapConstants.setActivePoint,
	payload,
});

export default setActivePoint;
