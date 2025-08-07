import mapSettings from "../../constants/mapSettings.constants";

const setWordsLength = (payload) => ({
	type: mapSettings.setWordsLength,
	payload,
});

export default setWordsLength;
