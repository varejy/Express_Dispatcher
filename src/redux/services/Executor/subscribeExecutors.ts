import { ModelEvent } from "@node-elion/utils";
import { cloneDeep } from "lodash";
import { getPRPC } from "../../../hooks/usePRPC";
import createRPCQuery from "../../../utils/createRPCQuery.util";
import setExecutors from "../../actions/Accounts/Executors/setExecutors";
import orderPage from "../../reducers/OrdersPage";

const controllers: any[] = [];
let blocked = false;

interface Options {
	taxiServiceIds?: number[];
	limit?: number;
	offset?: number;
}

export default function subscribeExecutors(options: Options = {}) {
	return async (dispatch) => {
		if (blocked) return null;

		const prpcow = getPRPC();

		if (!prpcow) return null;

		blocked = true;

		console.log("INSIDE SUBSCRIBE");

		if (controllers.length) {
			await Promise.all(
				controllers.map((controller) => controller.unsubscribe()),
			);
			controllers.splice(0, controllers.length);
		}
		const constructor = new ModelEvent.ModelEventConstructor({
			onUpdate(state) {
				const items = state.models;
				console.log(
					"[subscribe]: subscribeExecutors(%s)",

					items,
					state,
				);

				dispatch(setExecutors(cloneDeep(items)));
				dispatch(orderPage.actions.setExecutors(cloneDeep(items)));
			},
		});

		const controller = await createRPCQuery(
			() =>
				prpcow.theirsModel.executor.subscribe({
					params: {
						...options,
					},
					ping: () => true,
					onEvent: (event) => {
						constructor.onEvent(event);
					},
					onError: (error) => {
						console.log(error);
					},
				}),
			{ verbose: true, name: "subscribeExecutors" },
		);

		controllers.push(controller);

		return null;
	};
}
