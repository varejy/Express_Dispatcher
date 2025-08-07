import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import getColors from "./getColors";

export default function deleteColor(id) {
	return (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		return createRPCQuery(() => prpcow?.theirsModel.color.delete(id)).then(
			async (result) => {
				await dispatch(getColors());
				return result;
			},
		);
	};
}
