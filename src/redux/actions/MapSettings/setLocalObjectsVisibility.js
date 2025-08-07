import mapSettings from "../../constants/mapSettings.constants";

const setLocalObjectsVisibility = (payload) => ({
	type: mapSettings.setLocalObjectsVisibility,
	payload,
});

export default setLocalObjectsVisibility;
