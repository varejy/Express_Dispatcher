import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import getExecutors from "./getExecutors";

export default function createExecutor(value) {
	return (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		return createRPCQuery(() =>
			prpcow?.theirsModel.executor.create(value),
		).then(async (result) => {
			dispatch(getExecutors());
			return result;
		});
	};
}
