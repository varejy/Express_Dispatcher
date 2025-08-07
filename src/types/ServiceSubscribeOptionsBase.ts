import { SortingOrder } from "./SortingOrder";

interface ServiceSubscribeOptionsBase<Model> {
	limit?: number;
	offset?: number;
	order?: Partial<Record<keyof Model, SortingOrder>>;
	query?: string;
}

export default ServiceSubscribeOptionsBase;
