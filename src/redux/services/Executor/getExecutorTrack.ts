import { getPRPC } from "../../../hooks/usePRPC";
import { DateRange, DateRangeLiteral } from "../../../types/DataRange";
import createRPCQuery from "../../../utils/createRPCQuery.util";
import archiveGPSLog from "../../reducers/Archives/GPSLog";

export interface GetExecutorLocationsHistoryFilters {
	carNumber?: string;
	executorCallSign?: string;
	taxiServiceIds?: number[];
	dateRange: DateRange;
}

export interface GetExecutorLocationsHistoryParams {
	limit?: number;
	offset?: number;
	filters: GetExecutorLocationsHistoryFilters;
}

export function getExecutorLocationsHistory(
	options: GetExecutorLocationsHistoryParams,
) {
	return async (dispatch) => {
		const prpcow = getPRPC();
		if (!prpcow) return;

		const dateRange: DateRangeLiteral = {
			from: options.filters.dateRange.from.getTime(),
			to: options.filters.dateRange.to?.getTime(),
		};

		const filters = { ...options.filters, dateRange };
		const params = { ...options, filters };

		console.log("getExecutorTrack requestParams:", params);

		const data = await createRPCQuery(() =>
			prpcow?.theirsModel.executorLocations.history(params),
		);

		console.log("getExecutorTrack data:", data);

		const route = data[0];
		if (route) dispatch(archiveGPSLog.actions.setRoute(route));
	};
}
