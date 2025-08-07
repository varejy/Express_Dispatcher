import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import setTransports from "../../../actions/Accounts/Transports/setTransports";

export default function searchTransport(query) {
	return async (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;
		const data = await createRPCQuery(() =>
			prpcow?.theirsModel.car.getAll({ query }),
		);

		if (!data) return null;
		return dispatch(setTransports(data?.items));
	};
}
