import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import getCarTypes from "./getCarTypes";

export default function deleteCarType(id) {
	return (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		return createRPCQuery(() =>
			prpcow?.theirsModel.car.deleteBaseType(id),
		).then(async (result) => {
			await dispatch(getCarTypes());
			return result;
		});
	};
}
