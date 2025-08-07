import { cloneDeep } from "lodash";
import constants from "../../../constants/Accounts/Executors";

const initialState = {
	executors: [],
};
export default function executors(state = initialState, action: any = {}) {
	switch (action.type) {
		case constants.setExecutors:
			return {
				...state,
				executors: cloneDeep(action.payload),
			};
		default:
			return state;
	}
}
