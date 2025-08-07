import { LatLngLiteral } from "leaflet";

export default function inBounds(
	point: LatLngLiteral,
	northWestBound: LatLngLiteral,
	southEastBound: LatLngLiteral,
) {
	if (point.lat > northWestBound.lat) return false;
	if (point.lat < southEastBound.lat) return false;

	if (point.lng > northWestBound.lng) return false;
	if (point.lng < southEastBound.lng) return false;

	return true;
}
