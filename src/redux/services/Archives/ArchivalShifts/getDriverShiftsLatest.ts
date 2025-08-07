import { cloneDeep } from "lodash";
import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import setTransports from "../../../actions/Accounts/Transports/setTransports";

interface Props {
	executorId?: number;
	isLatest?: boolean;
}

export default function getDriverShiftsLatest(props?: Props) {
	return async (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		const data = props
			? await createRPCQuery(() =>
					prpcow?.theirsModel.executorShiftJournal.getLatest({
						executorId: props?.executorId,
					}),
			  )
			: await createRPCQuery(() =>
					prpcow?.theirsModel.executorShiftJournal.getLatest(),
			  );

		if (!data) return null;
		console.log("Latest shifts", data);

		return data;
	};
}
