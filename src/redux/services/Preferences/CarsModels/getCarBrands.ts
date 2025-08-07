import { getPRPC } from "../../../../hooks/usePRPC";
import CarBrand from "../../../../services/CarBrand";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import carReducer from "../../../reducers/Preferences/cars.reducer";

export default function getCarBrands(options?: CarBrand.SubscribeOptions) {
	return async (dispatch) => {
		const prpcow = getPRPC();
		if (!prpcow) return;

		const brands = await createRPCQuery(() =>
			prpcow?.theirsModel.car.getBrands(options),
		).then(
			(data) =>
				(data?.items || []) as Omit<CarBrand.Model, "allCarsLoaded">[],
		);

		if (brands) {
			brands.sort((a, b) => a.name.localeCompare(b.name));

			dispatch(
				carReducer.actions.addBrands(
					brands.map((brand) => ({
						...brand,
						allCarsLoaded: false,
					})),
				),
			);
		}
	};
}
