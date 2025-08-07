import initialConstants from "../constants/initial.constants";

const setPrpcow = (payload) => ({
	type: initialConstants.prpcow,
	payload,
});

export default setPrpcow;
