import { getPRPC } from "../../../hooks/usePRPC";
import createRPCQuery from "../../../utils/createRPCQuery.util";

interface ICopyParams {
	readonly copies: number;
	readonly options: {
		readonly points: number;
	};
}

export default function copyOrder(id: number, params: ICopyParams) {
	return () => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		return createRPCQuery(
			() => prpcow?.theirsModel.orders.copy(id, params),
			{
				silent: true,
				verbose: true,
				name: "order.copy",
			},
		);
	};
}
