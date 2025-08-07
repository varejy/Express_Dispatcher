import mapConstants from "../../constants/map.constants";

const setStreets = (payload) => ({
	type: mapConstants.setStreets,
	payload,
});

export default setStreets;
