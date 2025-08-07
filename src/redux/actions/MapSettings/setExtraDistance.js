import mapSettings from "../../constants/mapSettings.constants";

const setExtraDistance = (payload) => ({
	type: mapSettings.setExtraDistance,
	payload,
});

export default setExtraDistance;
