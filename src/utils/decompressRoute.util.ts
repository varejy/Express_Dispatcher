/* eslint-disable no-bitwise */

type LatLngTuple = [number, number];
const ENCODE_PRECISION = 5;

/**
 * Decodes an encoded path string into a sequence of LatLngs.
 *
 */
const decode = function decodeEncodedPath(
	encodedPath: string,
	precision = ENCODE_PRECISION,
): LatLngTuple[] {
	const factor = 10 ** precision;

	const len = encodedPath.length;

	const path = new Array(Math.floor(encodedPath.length / 2));
	let index = 0;
	let lat = 0;
	let lng = 0;
	let pointIndex = 0;

	for (; index < len; ++pointIndex) {
		let result = 1;
		let shift = 0;
		let b: number;
		do {
			b = encodedPath.charCodeAt(index++) - 63 - 1;
			result += b << shift;
			shift += 5;
		} while (b >= 0x1f);
		lat += result & 1 ? ~(result >> 1) : result >> 1;

		result = 1;
		shift = 0;
		do {
			b = encodedPath.charCodeAt(index++) - 63 - 1;
			result += b << shift;
			shift += 5;
		} while (b >= 0x1f);
		lng += result & 1 ? ~(result >> 1) : result >> 1;

		path[pointIndex] = [lat / factor, lng / factor];
	}
	// truncate array
	path.length = pointIndex;

	return path;
};

const decodeToPoint = (encodedPath: string) => {
	const points = decode(encodedPath, ENCODE_PRECISION);
	return points.map((point) => ({ lat: point[0], lng: point[1] }));
};

export const isCompressed = (route: any) => {
	if (!route) return false;
	return typeof route?.points === "string";
};

export const decompressRoute = (route: any) => ({
	distance: route?.distance,
	points: decodeToPoint(route?.points),
	segments: route?.segments?.map(decodeToPoint),
	sectors: route?.sectors,
});
