import { getPRPC } from "../../../../hooks/usePRPC";
import CarBrand from "../../../../services/CarBrand";
import createRPCQuery from "../../../../utils/createRPCQuery.util";

export default function updateCarBrand(
	brand: Pick<CarBrand.Model, "id"> & Partial<CarBrand.Model>,
) {
	return () => {
		const prpcow = getPRPC();
		if (!prpcow) return null;

		const { id, ...rest } = brand;

		return createRPCQuery(() =>
			prpcow?.theirsModel.car.updateBrand(id, rest),
		);
	};
}
