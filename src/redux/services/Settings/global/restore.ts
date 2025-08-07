import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";

export default function getGlobalSettings() {
	return async (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow || !prpcow.theirsModel?.settings?.get) return null;

		await createRPCQuery(() => prpcow.theirsModel.settings.restore());

		return null;
	};
}
