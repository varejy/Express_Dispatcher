import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import carReducer from "../../../reducers/Preferences/cars.reducer";

export default function getBodyTypes() {
	return async (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		const data = await createRPCQuery(() =>
			prpcow?.theirsModel.car.getBodyTypes(),
		);

		if (!data) return null;
		return dispatch(carReducer.actions.setBodyTypes(data?.items));
	};
}
