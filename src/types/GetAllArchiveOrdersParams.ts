import { DateRange } from "./DataRange";
import IGetAllParams from "./GetAllParams";
import MapLanguage from "./MapLanguage";
import { IDefaultSortingOrder } from "./SortingOrder";
import OrderStatus from "./OrderStatus";

interface IGetAllArchiveOrdersParams extends IGetAllParams {
	lang: MapLanguage;
	offset: number;
	limit: number;
	dateRange: DateRange;
	status: OrderStatus;
	order: IDefaultSortingOrder;
	taxiServiceIds?: number[];
}

export default IGetAllArchiveOrdersParams;
