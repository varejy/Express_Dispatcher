import sessionConstants from "../../constants/session.constants";

const setLang = (payload) => ({
	type: sessionConstants.setLang,
	payload,
});

export default setLang;
