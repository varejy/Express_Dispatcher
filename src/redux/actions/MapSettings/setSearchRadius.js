import mapSettings from "../../constants/mapSettings.constants";

const setSearchRadius = (payload) => ({
	type: mapSettings.setSearchRadius,
	payload,
});

export default setSearchRadius;
