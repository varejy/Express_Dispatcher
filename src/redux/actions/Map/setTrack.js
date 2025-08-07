import mapConstants from "../../constants/map.constants";

const setTrack = (payload) => ({
	type: mapConstants.getTrack,
	payload,
});

export default setTrack;
