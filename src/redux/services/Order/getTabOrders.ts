import { ModelEvent } from "@node-elion/utils";
import { uniqBy } from "lodash";
import { getPRPC } from "../../../hooks/usePRPC";
import createRPCQuery from "../../../utils/createRPCQuery.util";
import { formatOrder } from "../../constants/OrdersPage/order";
import orderPage from "../../reducers/OrdersPage";
import { store } from "../../store";
import Order from "../../../types/Order";

const controllers: any[] = [];
let blocked = false;

interface Options {
	taxiServiceIds?: number[];
	limit?: number;
	offset?: number;
}

export default function getTabOrders(
	propTab,
	scrollType,
	options: Options = {},
) {
	return async (dispatch) => {
		if (blocked) return null;

		const prpcow = getPRPC();

		if (!prpcow) return null;

		blocked = true;

		if (controllers.length) {
			await Promise.all(
				controllers.map((controller) => controller.unsubscribe()),
			);
			controllers.splice(0, controllers.length);
		}

		const promises = [propTab].map(async (tab) => {
			const constructor = new ModelEvent.ModelEventConstructor({
				onUpdate(state) {
					const items = state.models.map((item) => formatOrder(item));
					console.log(
						"[order.subscribe]: trackOrders(%s)",
						tab,
						items,
						state,
					);

					const { activeOrder, orders } =
						store.getState().ordersPageReducer;

					if (activeOrder.id && activeOrder.orderNumber) {
						const activeOrderIndex = items.findIndex(
							(item) =>
								item.id === activeOrder.id &&
								item.orderNumber === activeOrder.orderNumber,
						);

						if (activeOrderIndex !== -1) {
							dispatch(
								orderPage.actions.setActiveOrder(
									items[activeOrderIndex],
								),
							);
						}
					}
					const oldOrders = orders[propTab].items;
					const newOrders = items || [];
					const concatItems =
						scrollType === "bottom"
							? oldOrders.concat(newOrders)
							: newOrders.concat(oldOrders);
					const result = uniqBy<Order>(concatItems, "id");
					const pagination = state.metadataState.pagination as any;

					dispatch(
						orderPage.actions.setOrdersByTab({
							tab,
							data: {
								items: result,
								count: pagination.count as number,
								pagination,
								loaded: true,
							},
						}),
					);
				},
			});

			const controller = await createRPCQuery(
				() =>
					prpcow.theirsModel.orders.subscribe({
						params: {
							tab,
							...options,
						},
						ping: () => true,
						onEvent: (event) => {
							constructor.onEvent(event);
						},
					}),
				{ verbose: true, name: "trackOrders" },
			);

			controllers.push(controller);
		});

		await Promise.all(promises);

		blocked = false;

		return null;
	};
}
