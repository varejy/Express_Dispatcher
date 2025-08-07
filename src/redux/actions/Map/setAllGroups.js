import mapConstants from "../../constants/map.constants";

const setAllGroups = (payload) => ({
	type: mapConstants.setLocalObjectsGroups,
	payload,
});

export default setAllGroups;
