import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import getExecutors from "./getExecutors";

export default function deleteExecutor(id) {
	return (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		return createRPCQuery(() =>
			prpcow?.theirsModel.executor.delete(id),
		).then(async (result) => {
			await dispatch(getExecutors());
			return result;
		});
	};
}
