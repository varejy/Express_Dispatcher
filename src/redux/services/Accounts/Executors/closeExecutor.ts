import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import getExecutors from "./getExecutors";

interface Value {
	until?: number;
	reason?: string;
}

export default function closeExecutor(id, value: Value) {
	return (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		return createRPCQuery(() =>
			prpcow?.theirsModel.executor.close(id, value),
		)
			.then(async (result) => {
				dispatch(getExecutors());
				return result;
			})
			.catch((error) => console.log(error));
	};
}
