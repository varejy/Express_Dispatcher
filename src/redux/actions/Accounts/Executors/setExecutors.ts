import constants from "../../../constants/Accounts/Executors";

const setExecutors = (payload) => ({
	type: constants.setExecutors,
	payload,
});

export default setExecutors;
