import { cloneDeep } from "lodash";
import { getPRPC } from "../../../hooks/usePRPC";
import createRPCQuery from "../../../utils/createRPCQuery.util";

import orderPage from "../../reducers/OrdersPage";

interface Props {
	limit?: number;
	sortType?: string;
	order?: any;
}

export default function getExecutors(props?: Props) {
	return async (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;
		const data = props
			? await createRPCQuery(() =>
					prpcow?.theirsModel.executor.getAll({
						limit: props?.limit,
						order: props?.order,
					}),
			  )
			: await createRPCQuery(() => prpcow?.theirsModel.executor.getAll());

		if (!data) return null;
		return dispatch(orderPage.actions.setExecutors(cloneDeep(data?.items)));
	};
}
