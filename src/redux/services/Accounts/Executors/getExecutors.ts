import { cloneDeep } from "lodash";
import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import setExecutors from "../../../actions/Accounts/Executors/setExecutors";

interface Props {
	limit?: number;
	sortType?: string;
}

export default function getExecutors(props?: Props) {
	return async (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		const data = props
			? await createRPCQuery(() =>
					prpcow?.theirsModel.executor.getAll({
						limit: props?.limit,
					}),
			  )
			: await createRPCQuery(() => prpcow?.theirsModel.executor.getAll());

		if (!data) return null;
		return dispatch(setExecutors(cloneDeep(data?.items)));
	};
}
