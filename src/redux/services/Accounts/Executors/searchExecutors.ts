import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";

export default async function searchExecutor(query) {
	const prpcow = getPRPC();

	if (!prpcow) return null;
	const data = await createRPCQuery(() =>
		prpcow?.theirsModel.executor.getAll({ query }),
	);

	if (!data) return null;

	return data;
}
