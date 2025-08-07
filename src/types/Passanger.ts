import { LatLngTuple } from "leaflet";
import Customer from "./Customer";

interface Passanger {
	id: number;
	rideNumber: number;

	createdAt: string;
	updatedAt: string;
	closedAt: string | null;

	closedType: string;
	paymentType: any;
	passengerPoints: any[];

	customer: Customer;

	location: {
		type: "Point";
		coordinates: LatLngTuple;
	};
}

export default Passanger;
