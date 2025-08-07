import mapSettings from "../../constants/mapSettings.constants";

const setRadius = (payload) => ({
	type: mapSettings.setRadius,
	payload,
});

export default setRadius;
