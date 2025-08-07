import mapConstants from "../../constants/map.constants";

const setListType = (payload) => ({
	type: mapConstants.listType,
	payload,
});

export default setListType;
