import { getPRPC } from "../../../hooks/usePRPC";
import { DateRange, DateRangeLiteral } from "../../../types/DataRange";
import MapLanguage from "../../../types/MapLanguage";
import { SortingOrder } from "../../../types/SortingOrder";
import createRPCQuery from "../../../utils/createRPCQuery.util";
import archiveOrders from "../../reducers/Archives/Orders";

export interface GetArchiveOrderOptions {
	query?: string;
	limit?: number;
	offset?: number;
	sortType?: SortingOrder;
	sortColumn?: string;
	taxiServiceIds?: number[];
	dateRange: DateRange | DateRangeLiteral;
	lang?: MapLanguage;
	// status?: OrderStatus;
}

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

export function getArchiveOrders(options: GetArchiveOrderOptions) {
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
			dateRange: {
				from: new Date(options.dateRange.from),
				to: new Date(options.dateRange.to),
			},
			lang: options?.lang || "ru",
			// status: options?.status,
		};

		if (options.offset) requestParams.offset = options.offset;

		dispatch(archiveOrders.actions.setLoading(true));

		const data = await createRPCQuery(() =>
			prpcow?.theirsModel.orders.getAllArchive(requestParams),
		);

		/// /////////////////////////////////////////////////////////////////////////////////////////
		console.log("getArchiveOrders requestParams:", requestParams);
		console.log("getArchiveOrders data:", data);
		/// /////////////////////////////////////////////////////////////////////////////////////////

		if (data) {
			dispatch(archiveOrders.actions.setLoading(false));
			dispatch(archiveOrders.actions.setPagination(data.pagination));
			dispatch(
				archiveOrders.actions.setOrders(
					data?.items.map((item, i) => ({ ...item, index: i })),
				),
			);
		}
	};
}
