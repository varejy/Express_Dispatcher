import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";

export default function updateColor(color) {
	return () => {
		const prpcow = getPRPC();

		if (!prpcow) return null;
		console.log(color, "TEST PROPS");

		return createRPCQuery(() =>
			prpcow?.theirsModel.color.update(color.id, color),
		).then(async (result) => result);
	};
}
