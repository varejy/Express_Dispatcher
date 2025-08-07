import mapConstants from "../../constants/map.constants";

const setSearchType = (payload) => ({
	type: mapConstants.setSearchType,
	payload,
});

export default setSearchType;
