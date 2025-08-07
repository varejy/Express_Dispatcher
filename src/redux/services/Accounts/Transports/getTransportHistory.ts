import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";

async function getTransportHistory(id: number) {
	const prpc = getPRPC();

	if (!prpc) return [];

	const result = await createRPCQuery(() =>
		prpc.theirsModel.car.getHistory(id),
	);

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

export default getTransportHistory;
