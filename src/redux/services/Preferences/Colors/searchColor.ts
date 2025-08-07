import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import setColors from "../../../actions/Preferences/Colors/setColors";

export default function searchColor(query) {
	return async (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;
		const data = await createRPCQuery(() =>
			prpcow?.theirsModel.color.getAll({ query }),
		);

		if (!data) return null;
		return dispatch(setColors(data?.items));
	};
}
