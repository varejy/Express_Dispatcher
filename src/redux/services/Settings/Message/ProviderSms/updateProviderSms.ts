import { getPRPC } from "../../../../../hooks/usePRPC";
import { defaultValidationsValue } from "../../../../../pages/Settings/pages/Message/Provider";
import { validResponse } from "../../../../../pages/Settings/pages/Message/Provider/providerHelper";
import createRPCQuery from "../../../../../utils/createRPCQuery.util";

export default function updateProviderSms(id, value, closeModal, setValidation) {
	return (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		console.log(id, "TEST ID");
		return createRPCQuery(() =>
			prpcow?.theirsModel.sms.provider.update(id, value),
		)
			.then(async (result) => {
				setValidation(defaultValidationsValue);
				closeModal();
			})
			.catch((error) => {
				const isValid = validResponse(error.message);
				setValidation(isValid);
			});
	};
}
