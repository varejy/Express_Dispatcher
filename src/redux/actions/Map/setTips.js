import mapConstants from "../../constants/map.constants";

const setTips = (payload) => ({
	type: mapConstants.liveSearch,
	payload,
});

export default setTips;
