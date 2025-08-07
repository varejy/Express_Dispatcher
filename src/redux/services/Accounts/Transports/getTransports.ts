import { cloneDeep } from "lodash";
import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import setTransports from "../../../actions/Accounts/Transports/setTransports";

interface Props {
	limit?: number;
	sortType?: string;
}

export default function getTransports(props?: Props) {
	return async (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		const data = props
			? await createRPCQuery(() =>
					prpcow?.theirsModel.car.getAll({
						limit: props?.limit,
					}),
			  )
			: await createRPCQuery(() => prpcow?.theirsModel.car.getAll());

		if (!data) return null;
		return dispatch(setTransports(cloneDeep(data?.items)));
	};
}
