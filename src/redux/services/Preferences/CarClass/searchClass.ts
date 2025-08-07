import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import setClasses from "../../../actions/Preferences/Classes/setClass";

export default function searchClass(query) {
	return async (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;
		const data = await createRPCQuery(() =>
			prpcow?.theirsModel.car.getClasses({ query }),
		);

		console.log({ query, data }, "TEST SEARCH REQUEST");

		if (!data) return null;
		return dispatch(setClasses(data?.items));
	};
}
