/* eslint-disable prefer-rest-params */
/* eslint-disable no-return-assign */
export default (func, limit) => {
	let inThrottle;
	return function () {
		if (!inThrottle) {
			func;
			inThrottle = true;
			setTimeout(() => (inThrottle = false), limit);
		}
	};
};
