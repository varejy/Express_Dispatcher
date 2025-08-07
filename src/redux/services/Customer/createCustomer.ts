import { getPRPC } from "../../../hooks/usePRPC";
import createRPCQuery from "../../../utils/createRPCQuery.util";

export default function createCustomer() {
	return (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		return createRPCQuery(() =>
			prpcow?.theirsModel.customer.create({
				name: "Test",
				surname: "Testov",
				phones: [
					{
						number: 48730072713,
						group: 0,
					},
				],
				emails: [
					{
						value: "bydenkovasia@gmail.com",
						group: 0,
					},
				],
			}),
		);
	};
}
