import mapConstants from "../../constants/map.constants";

const setFieldData = (payload) => ({
	type: mapConstants.setFieldData,
	payload,
});

export default setFieldData;
