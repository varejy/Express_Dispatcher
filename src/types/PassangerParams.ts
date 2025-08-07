import { LatLngLiteral } from "leaflet";

interface IPassengerParams {
	id?: number;
	location: LatLngLiteral;
	customer: number;
	points: LatLngLiteral[];
}

export default IPassengerParams;
