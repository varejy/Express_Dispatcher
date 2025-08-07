import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import getCars from "./getCarModels";

export default function deleteCarModel(id) {
	return (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		return createRPCQuery(() =>
			prpcow?.theirsModel.car.deleteModel(id),
		).then(async (result) => {
			await dispatch(getCars());
			return result;
		});
	};
}
