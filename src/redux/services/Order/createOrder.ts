import { getPRPC } from "../../../hooks/usePRPC";
import createRPCQuery from "../../../utils/createRPCQuery.util";

export default function createOrder(order) {
	return (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		return createRPCQuery(() => prpcow?.theirsModel.orders.create(order), {
			verbose: true,
			name: "order.create",
		});
	};
}
