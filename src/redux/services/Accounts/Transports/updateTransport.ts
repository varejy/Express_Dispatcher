import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import getTransports from "./getTransports";

export default function updateTransport(id, value) {
	return (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		return createRPCQuery(() =>
			prpcow?.theirsModel.car.update(id, value),
		).then(async (result) => {
			dispatch(getTransports());
			return result;
		});
	};
}
