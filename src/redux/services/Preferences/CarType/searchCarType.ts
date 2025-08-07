import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import setCarTypes from "../../../actions/Preferences/CarTypes/setCarTypes";

export default function searchCarTypes(query) {
	return async (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;
		const data = await createRPCQuery(() =>
			prpcow?.theirsModel.car.getBaseTypes({ query }),
		);

		console.log({ query, data }, "TEST SEARCH REQUEST");

		if (!data) return null;
		return dispatch(setCarTypes(data?.items));
	};
}
