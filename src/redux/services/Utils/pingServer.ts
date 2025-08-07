import { getPRPC } from "../../../hooks/usePRPC";
import createRPCQuery from "../../../utils/createRPCQuery.util";

export default function pingServer() {
	return async () => {
		const prpcow = getPRPC();

		if (!prpcow) return;

		const data = await createRPCQuery(
			() => prpcow.theirsModel.utils.ping(),
			{ verbose: true, name: "utils.ping" },
		);

		console.log("[utils.ping]:", data);
	};
}
