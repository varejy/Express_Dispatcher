import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import getTransports from "./getTransports";

export default function deleteTransport(id) {
	return (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		return createRPCQuery(() => prpcow?.theirsModel.car.delete(id)).then(
			async (result) => {
				await dispatch(getTransports());
				return result;
			},
		);
	};
}
