import { cloneDeep } from "lodash";
import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import setServices from "../../../actions/Preferences/Services/setServices";

interface Props {
	limit?: number;
	sortType?: string;
}

export default function getServices(props?: Props) {
	return async (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		console.log(prpcow?.theirsModel, "models DATA");

		const data = props
			? await createRPCQuery(() =>
					prpcow?.theirsModel.service.getAll({ limit: props?.limit }),
			  )
			: await createRPCQuery(() =>
					prpcow?.theirsModel.service.getAll({}),
			  );

		if (!data) return null;

		return dispatch(setServices(cloneDeep(data?.items)));
	};
}
