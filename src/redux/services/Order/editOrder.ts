import { getPRPC } from "../../../hooks/usePRPC";
import createRPCQuery from "../../../utils/createRPCQuery.util";

/*
interface OrderFunctions {
    edit(params: {
        orderNote: "",
        additionalParams: {
          points: [
            {
              address: "Героев Сталинграда просп.",
            }
          ]
        },
        passengers: [{
            location: IPoint;
            points: IPoint[];
        }]
    })
}
*/

export default function editOrder(id, order) {
	return () => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		return createRPCQuery(
			() => prpcow?.theirsModel.orders.update(id, order),
			{ verbose: true, name: "order.update" },
		).then(async (result) => result);
	};
}
