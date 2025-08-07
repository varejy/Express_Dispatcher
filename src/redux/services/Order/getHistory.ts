import { LatLngLiteral } from "leaflet";
import { Language } from "../../../assets/languages/langs";
import { getPRPC } from "../../../hooks/usePRPC";
import OrderStatus from "../../../types/OrderStatus";
import createRPCQuery from "../../../utils/createRPCQuery.util";
import { IOrderPoint } from "../../constants/OrdersPage/order";

interface HistoryBase {
	id: number;
	type: "default";
	status: OrderStatus;

	action: "create" | "update" | "delete" | "close" | "revert";
	changes: History.Change[];
	comment: string; // comment used to describe changes (can be set manually or automatically by server)

	timestamp: number;
	version: number;
}

interface HistoryFromBackend extends HistoryBase {
	user?: {
		id: number;
		name: string;
		surname: string;
		fatherName: string;
		type: "dispatcher";
	};
}

export interface History extends HistoryBase {
	user?: Required<HistoryFromBackend["user"]> & {
		firstName: string;
		lastName: string;
	};
}

export namespace History {
	export namespace Field {
		/// type ///

		export interface TypeChange {
			field: "type";
			previous: "default";
			actual: "default";
		}

		/// status ///

		export interface StatusChange {
			field: "status";
			previous: OrderStatus;
			actual: OrderStatus;
		}

		/// orderNote ///

		export interface OrderNoteChange {
			field: "orderNote";
			previous: string;
			actual: string;
		}

		/// orderNumber ///

		export interface OrderNumberChange {
			field: "orderNumber";
			previous: number;
			actual: number;
		}

		/// orderDate ///

		export interface OrderDateChange {
			field: "orderDate";
			previous: number | string;
			actual: number | string;
		}

		/// taxiService ///

		export interface TaxiServiceChange {
			field: "taxiService";
			previous: Record<Language, string>;
			actual: Record<Language, string>;
		}

		/// services ///

		export interface ServiceChange {
			field: "services";
			previous: string[];
			actual: string[];
		}

		/// passenger.customer ///

		export interface PassengerCustomer {
			id: number;
			customer: {
				id: number;
				name: string;
				surname: string;
				fatherName: string;
			};
		}
		export interface PassengerCustomerChange {
			field: "passenger.customers";
			previous: PassengerCustomer[];
			actual: PassengerCustomer[];
		}

		/// points ///

		export interface Point {
			id: number;
			passengerPoints: LatLngLiteral[];
		}
		export interface PointChange {
			field: "points";
			previous: IOrderPoint[];
			actual: IOrderPoint[];
		}

		/// passenger.points ///

		export interface PassengerPoint {
			id: number;
			passengerPoints: LatLngLiteral[];
		}
		export interface PassengerPointChange {
			field: "passenger.points";
			previous: PassengerPoint[];
			actual: PassengerPoint[];
		}

		/// closedOrdersComments ///

		export interface ClosedOrdersCommentChange {
			field: "closedOrdersComments";
			previous: string;
			actual: string;
		}
	}

	// Combined field
	export type Field =
		| Field.TypeChange
		| Field.StatusChange
		| Field.OrderNoteChange
		| Field.OrderNumberChange
		| Field.OrderDateChange
		| Field.TaxiServiceChange
		| Field.ServiceChange
		| Field.PassengerCustomerChange
		| Field.PointChange
		| Field.PassengerPointChange
		| Field.ClosedOrdersCommentChange;

	export interface FieldBase {
		type:
			| "default"
			| "update"
			| "array_item_add"
			| "array_item_remove"
			| "array_item_update";
	}

	export type Change = FieldBase & Field;
}

export default function getOrderHistory(
	orderId: number,
	callback: (history: History[]) => void,
) {
	return async (dispatch) => {
		const prpcow = getPRPC();
		if (!prpcow) return;

		const data = (await createRPCQuery(() =>
			prpcow?.theirsModel.orders.getHistory(orderId),
		)) as HistoryFromBackend[];

		data.reverse().sort((a, b) => a.timestamp - b.timestamp);

		console.log(data);

		callback(
			data.map((historyEntry) => ({
				...historyEntry,
				user: historyEntry.user && {
					...historyEntry.user,
					firstName: historyEntry.user.name,
					lastName: historyEntry.user.surname,
				},
			})),
		);
	};
}
