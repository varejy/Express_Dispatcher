import { LatLngLiteral } from "leaflet";
import { IOrderPoint, Schema } from "../redux/constants/OrdersPage/order";
import OrderStatus from "./OrderStatus";
import Passanger from "./Passanger";

interface Order {
	index: number;
	id: number;
	v: number;
	type: string;
	executorToOrder: any;
	status: OrderStatus;
	orderNote: string;
	orderNumber: number;
	additionalParameters: Schema;
	orderDate: string;
	offer?: any;
	closedAt: string;
	createdAt: string;
	updatedAt: string;
	passengers: Passanger[];
	route?: {
		distance: number;
		points: LatLngLiteral[];
		sectors: any[];
		segments: LatLngLiteral[][];
	};
	taxiService: any;
	executorComments: string[];
	dispatcherComments: string[];
	points: IOrderPoint[];
}

export default Order;
