import constants from "../../../constants/Accounts/Transports";

const setTransports = (payload) => ({
	type: constants.setTransports,
	payload,
});

export default setTransports;
