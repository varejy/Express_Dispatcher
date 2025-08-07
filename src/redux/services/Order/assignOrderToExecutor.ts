import { getPRPC } from "../../../hooks/usePRPC";
import createRPCQuery from "../../../utils/createRPCQuery.util";

export default function assignOrderToExecutor(
	id,
	params: { executorId: number },
) {
	return async () => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		console.log(id, params, "TEST PROPS");

		return createRPCQuery(() =>
			prpcow?.theirsModel.orders.offer.assign(id, params),
		)
			.then(async (result) => result)
			.catch((error) => console.error(error));
	};
}
