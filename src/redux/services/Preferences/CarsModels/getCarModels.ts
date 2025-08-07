import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import carReducer from "../../../reducers/Preferences/cars.reducer";
import { Language } from "../../../../assets/languages/langs";
import { IDefaultSortingOrder } from "../../../../types/SortingOrder";
import CarModel from "../../../../services/CarModel";

interface IModelsOrder {
	id: "ASC" | "DESC";
	name: "ASC" | "DESC";
	brand: "ASC" | "DESC";
	position: "ASC" | "DESC";
	bodyTypes: "ASC" | "DESC";
}

// вынести куда-то надо
interface BaseParams {
	offset?: number;
	limit?: number;
	order?: IDefaultSortingOrder;
	brandIds?: number[];
}

interface Options extends BaseParams {
	active?: boolean;
	native?: boolean;
	brandIds?: number[];
	lang?: Language;
	order?: Partial<IModelsOrder>;
}

export default function getCarModels(
	options?: Options,
	callback?: (cars: CarModel.Model[]) => void,
) {
	return async (dispatch) => {
		const prpcow = getPRPC();
		if (!prpcow) return;

		console.log("request params:", options);

		const cars = await createRPCQuery(() =>
			prpcow?.theirsModel.car.getModels(options),
		).then((data) => data.items as CarModel.Model[]);

		console.log("response data:", cars);

		if (!cars) return;

		dispatch(carReducer.actions.updateCars(cars));
		callback?.(cars);
	};
}
