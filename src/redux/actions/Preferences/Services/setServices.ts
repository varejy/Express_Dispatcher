import constants from "../../../constants/Preferences/services";

const setServices = (payload) => ({
	type: constants.setServices,
	payload,
});

export default setServices;
