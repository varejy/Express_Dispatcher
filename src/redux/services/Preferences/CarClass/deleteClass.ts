import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import getClasses from "./getClasses";

export default function deleteClass(id) {
	return (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		return createRPCQuery(() =>
			prpcow?.theirsModel.car.deleteClass(id),
		).then(async (result) => {
			await dispatch(getClasses());
			return result;
		});
	};
}
