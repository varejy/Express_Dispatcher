import { getPRPC } from "../../../hooks/usePRPC";
import createRPCQuery from "../../../utils/createRPCQuery.util";
import { formatOrder } from "../../constants/OrdersPage/order";
import orderPage from "../../reducers/OrdersPage";

interface Props {
	taxiServiceIds?: Array<number>;
}

export default function getOrders(taxiServiceIds?: Props) {
	return async (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		const data = taxiServiceIds
			? await createRPCQuery(() =>
					prpcow?.theirsModel.orders.getAll({ taxiServiceIds }),
			  )
			: await createRPCQuery(() => prpcow?.theirsModel.orders.getAll());
		if (!data) return null;

		const orders = { ...data };
		const tabs = Object.keys(data);

		tabs.forEach((tab) => {
			orders[tab].loaded = true;
			orders[tab].items = orders[tab].items.map((order) =>
				formatOrder(order),
			);
		});

		return dispatch(orderPage.actions.setActivePoint(orders));
	};
}
