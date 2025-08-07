import constants from "../../../constants/Preferences/colors";

const setColors = (payload) => ({
	type: constants.setColors,
	payload,
});

export default setColors;
