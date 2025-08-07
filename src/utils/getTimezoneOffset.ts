function getTimezoneOffset() {
	return new Date().getTimezoneOffset() * 60 * 1e3;
}

export default getTimezoneOffset;
