import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import setCarTypes from "../../../actions/Preferences/CarTypes/setCarTypes";

interface Props {
	limit?: number;
	sortType?: string;
}

export default function getCarTypes(props?: Props) {
	return async (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		const data = props
			? await createRPCQuery(() =>
					prpcow?.theirsModel.car.getBaseTypes({
						limit: props?.limit,
					}),
			  )
			: await createRPCQuery(() =>
					prpcow?.theirsModel.car.getBaseTypes({}),
			  );

		if (!data) return null;
		return dispatch(setCarTypes(data?.items));
	};
}
