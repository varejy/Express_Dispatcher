import { getPRPC } from "../../../../hooks/usePRPC";
import CarModel from "../../../../services/CarModel";
import createRPCQuery from "../../../../utils/createRPCQuery.util";

export default function updateCarModel(
	car: Pick<CarModel.Model, "id"> & Partial<CarModel.Model>,
) {
	return () => {
		const prpcow = getPRPC();
		if (!prpcow) return null;

		const { id, ...rest } = car;

		return createRPCQuery(() =>
			prpcow?.theirsModel.car.updateModel(id, rest),
		);
	};
}
