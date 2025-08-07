import mapConstants from "../../constants/map.constants";

const setActiveLocalObject = (payload) => ({
	type: mapConstants.setActiveLocalObject,
	payload,
});

export default setActiveLocalObject;
