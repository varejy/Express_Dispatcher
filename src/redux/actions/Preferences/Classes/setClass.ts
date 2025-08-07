import constants from "../../../constants/Preferences/class";

const setClasses = (payload) => ({
	type: constants.setClasses,
	payload,
});

export default setClasses;
