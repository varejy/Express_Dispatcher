import { ModelEvent } from "@node-elion/utils";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useDebounce } from "uikit";
import { LatLngLiteral } from "leaflet";
import { getPRPC } from "../../../../../../../../../../../../../hooks/usePRPC";
import createRPCQuery from "../../../../../../../../../../../../../utils/createRPCQuery.util";

declare namespace usePopularAddresses {
	interface Options {
		customerId?: number;
		query?: string;
		limit?: number;
		offset?: number;
	}

	interface PartialController {
		unsubscribe: () => void;
	}

	interface Address {
		key: string;
		rideNumber: number;
		taxiService: object;
		timestamp: number;

		address: {
			coordinates: LatLngLiteral;

			flat: string;
			name: string;
			type: string;
			house: string;
			region: string;
			sector: string;
			street: string;
			country: string;
			district: string;
			entrance: string;
			settlement: string;
			streetType: string;
			countryCode: string;
			settlementType: string;
		};
	}
}

function usePopularAddresses(options: usePopularAddresses.Options = {}) {
	const [items, setItems] = useState<usePopularAddresses.Address[]>([]);
	const [, setController] =
		useState<usePopularAddresses.PartialController | null>(null);

	const constructor = useMemo(
		() =>
			new ModelEvent.ModelEventConstructor({
				onUpdate(state) {
					const items =
						state.models as unknown as usePopularAddresses.Address[];

					console.log(
						"[subscribe]: subscribePopularAddresses(%s)",

						items,
						state,
					);

					setItems(items);
				},
			}),
		[],
	);

	const updateController = useCallback(async () => {
		const prpcow = getPRPC();
		if (!prpcow) return;

		console.log(prpcow.theirsModel.customer);

		const newController = (await createRPCQuery(
			() =>
				prpcow.theirsModel.customer.subscribeFavoriteAddresses({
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
			{ verbose: true, name: "subscribePopularAddresses" },
		)) as usePopularAddresses.PartialController;

		setController((prev) => {
			prev?.unsubscribe();
			return newController;
		});
	}, [constructor, options]);

	const debouncedUpdateController = useDebounce(updateController, 300);

	useEffect(() => {
		debouncedUpdateController();

		return () => {
			setController((prev) => {
				prev?.unsubscribe();
				return null;
			});
		};
	}, [debouncedUpdateController]);

	return items;
}

export default usePopularAddresses;
