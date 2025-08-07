import mapConstants from "../../constants/map.constants";

const setCities = (payload) => ({
	type: mapConstants.setCities,
	payload,
});

export default setCities;
