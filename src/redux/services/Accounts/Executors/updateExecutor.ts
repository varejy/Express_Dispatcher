import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import getExecutors from "./getExecutors";

export default function updateExecutor(id, value) {
	return (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		console.log(id, "TEST ID");
		return createRPCQuery(() =>
			prpcow?.theirsModel.executor.update(id, value),
		).then(async (result) => {
			dispatch(getExecutors());
			return result;
		});
	};
}
