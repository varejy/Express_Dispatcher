import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import setColors from "../../../actions/Preferences/Colors/setColors";

interface Props {
	limit?: number;
	sortType?: string;
}

export default function getColors(props?: Props) {
	return async (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		const data = props
			? await createRPCQuery(() =>
					prpcow?.theirsModel.color.getAll({ limit: props?.limit }),
			  )
			: await createRPCQuery(() => prpcow?.theirsModel.color.getAll());

		if (!data) return null;

		return dispatch(setColors(data?.items));
	};
}
