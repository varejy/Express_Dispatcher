import mapConstants from "../../constants/map.constants";

const setPoint = (payload) => ({
	type: mapConstants.setPoint,
	payload,
});

export default setPoint;
