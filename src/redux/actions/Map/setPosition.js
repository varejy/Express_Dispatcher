import mapConstants from "../../constants/map.constants";

const setPositionPoints = (payload) => ({
	type: mapConstants.setPosition,
	payload,
});

export default setPositionPoints;
