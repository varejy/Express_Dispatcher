import constants from "../../../constants/Preferences/carTypes";

const setBodyTypesForCarsTypes = (payload) => ({
	type: constants.setBodyTypesForCarsTypes,
	payload,
});

export default setBodyTypesForCarsTypes;
