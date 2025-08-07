import mapSettings from "../../constants/mapSettings.constants";

const setMapLang = (payload) => ({
	type: mapSettings.setMapLang,
	payload,
});

export default setMapLang;
