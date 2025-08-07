import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import getTransports from "./getTransports";

export default function createTransport(value) {
	return (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		return createRPCQuery(() => prpcow?.theirsModel.car.create(value)).then(
			async (result) => {
				await dispatch(getTransports());
				return result;
			},
		);
	};
}
