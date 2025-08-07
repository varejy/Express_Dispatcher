import { getPRPC } from "../../../hooks/usePRPC";
import createRPCQuery from "../../../utils/createRPCQuery.util";

interface Options {
	callSign?: string;
	query?: string;
}

// no params will return the first executor
export default function executorSearch(options: Options) {
	return async (dispatch) => {
		const prpcow = getPRPC();
		if (!prpcow) return null;

		const data = await createRPCQuery(() =>
			prpcow?.theirsModel.executor.search(options),
		);

		return data;
	};
}
