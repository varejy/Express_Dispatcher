import constants from "../../../constants/Preferences/carTypes";

const setCarTypes = (payload) => ({
	type: constants.setCarTypes,
	payload,
});

export default setCarTypes;
