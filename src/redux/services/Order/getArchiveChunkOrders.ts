import { uniqBy } from "lodash";
import { getPRPC } from "../../../hooks/usePRPC";
import { DateRange } from "../../../types/DataRange";
import MapLanguage from "../../../types/MapLanguage";
import { SortingOrder } from "../../../types/SortingOrder";
import createRPCQuery from "../../../utils/createRPCQuery.util";
import archiveOrders from "../../reducers/Archives/Orders";
import { store } from "../../store";
import Order from "../../../types/Order";

export interface GetArchiveOrderOptions {
	query?: string;
	limit?: number;
	offset?: number;
	sortType?: SortingOrder;
	sortColumn?: string;
	taxiServiceIds?: number[];
	dateRange: DateRange;
	lang?: MapLanguage;
	// status?: OrderStatus;
}

type IScrollType = "bottom" | "top";

interface RequestParams {
	query?: string;
	limit: number;
	offset?: number;
	order: {
		[key: string]: SortingOrder;
	};
	taxiServiceIds: number[];
	dateRange: DateRange;
	lang: MapLanguage;
	// status?: OrderStatus;
}

export function getArchiveChunkOrders(
	scrollType: IScrollType,
	options: GetArchiveOrderOptions,
) {
	return async (dispatch) => {
		const prpcow = getPRPC();
		if (!prpcow) return;

		const requestParams: RequestParams = {
			query: options.query,
			limit: options?.limit || 25,
			order: {
				[options?.sortColumn || "id"]: options?.sortType || "DESC",
			},
			taxiServiceIds: options?.taxiServiceIds || [],
			dateRange: options.dateRange,
			lang: options?.lang || "ru",
			// status: options?.status,
		};

		if (options.offset) requestParams.offset = options.offset;

		// dispatch(archiveOrders.actions.setLoading(true));

		const data = await createRPCQuery(() =>
			prpcow?.theirsModel.orders.getAllArchive(requestParams),
		);
		if (data) {
			const oldOrders = [...store.getState().archiveOrders.orders];
			const newOrders = data?.items || [];
			const concatItems =
				scrollType === "bottom"
					? oldOrders.concat(newOrders)
					: newOrders.concat(oldOrders);
			const result = uniqBy<Order>(concatItems, "id");

			const pagination = data.pagination as any;
			// dispatch(archiveOrders.actions.setLoading(false));
			dispatch(archiveOrders.actions.setPagination(pagination));
			dispatch(archiveOrders.actions.setOrders(result));
		}
	};
}
