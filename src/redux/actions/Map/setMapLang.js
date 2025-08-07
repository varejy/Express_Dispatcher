import mapConstants from "../../constants/map.constants";

const setMapLang = (payload) => ({
	type: mapConstants.setMapLang,
	payload,
});

export default setMapLang;
