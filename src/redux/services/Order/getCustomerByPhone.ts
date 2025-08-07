import { getPRPC } from "../../../hooks/usePRPC";
import createRPCQuery from "../../../utils/createRPCQuery.util";

interface Props {
	phone?: number;
}

export default function getCustomerByPhone(phone?: Props) {
	return async () => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		const data = await createRPCQuery(() =>
			prpcow?.theirsModel.customer.getByPhone(phone),
		);

		if (!data) return null;

		return data;
	};
}
