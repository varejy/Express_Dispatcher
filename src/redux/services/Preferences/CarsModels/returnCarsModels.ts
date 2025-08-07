import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";

interface Props {
	limit?: number;
	offset?: number;
	sortType?: string;
}

export default function returnCarModels(props?: Props) {
	return () => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		return createRPCQuery(() =>
			prpcow?.theirsModel.car.getModels({
				offset: props?.offset || 0,
				limit: props?.limit || 100,
				order: { id: props?.sortType?.toUpperCase() },
			}),
		).then((data) => data?.items);
	};
}
