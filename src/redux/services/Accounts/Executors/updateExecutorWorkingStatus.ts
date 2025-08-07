import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import getExecutors from "./getExecutors";

interface data {
	until?: number;
	workingStatus: string | boolean;
	reason?: string;
}

export default function updateExecutorWorkingStatus(id, value: data) {
	return (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		return createRPCQuery(() =>
			prpcow?.theirsModel.executor.updateWorkingStatus(id, value),
		).then(async (result) => {
			dispatch(getExecutors());
			return result;
		});
	};
}
