import { getPRPC } from "../../../hooks/usePRPC";
import createRPCQuery from "../../../utils/createRPCQuery.util";
import orderPage from "../../reducers/OrdersPage";

export default function getCarsHistory() {
	return async (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		const data = await createRPCQuery(() =>
			prpcow?.theirsModel.carPosition.getHistory(),
		);
		if (!data) return null;

		return dispatch(orderPage.actions.setCarsPosition(data));
	};
}
