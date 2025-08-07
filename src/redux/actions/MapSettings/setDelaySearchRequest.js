import mapSettings from "../../constants/mapSettings.constants";

const setDelaySearchRequest = (payload) => ({
	type: mapSettings.setDelaySearchRequest,
	payload,
});

export default setDelaySearchRequest;
