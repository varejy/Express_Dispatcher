import { ModelEvent } from "@node-elion/utils";
import { cloneDeep } from "lodash";
import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import archiveDriverShifts from "../../../reducers/Archives/DriverShifts";

const controllers: any[] = [];
let blocked = false;

interface Options {
	taxiServiceIds?: number[];
	limit?: number;
	offset?: number;
}

export default function subscribeDriverShifts(options: Options = {}) {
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
					"[subscribe]: subscribeDriverShifts(%s)",

					items,
					state,
				);

				dispatch(archiveDriverShifts.actions.setDriverShifts(cloneDeep(items)));
			},
		});

		const controller = await createRPCQuery(
			() =>
				prpcow.theirsModel.executorShiftJournal.subscribe({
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
			{ verbose: true, name: "subscribeDriverShifts" },
		);

		controllers.push(controller);

		return null;
	};
}
