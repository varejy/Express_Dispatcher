import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";

async function getExecutorHistory(id: number) {
	const prpc = getPRPC();

	if (!prpc) return [];

	const result = await createRPCQuery(() =>
		prpc.theirsModel.executor.getHistory(id),
	);

	console.log(result, "TEST RESULT");

	return result.map((version) => ({
		...version,

		user: version.user
			? {
					id: version.user.id,

					firstName: version.user.name || version.user.type,
					lastName: version.user.surname,
					fatherName: version.user.fatherName,
			  }
			: null,
	}));
}

export default getExecutorHistory;
