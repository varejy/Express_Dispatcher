import constants from "../../constants/Preferences/services";

const initialState = {
	services: [],
};
export default function services(state = initialState, action: any = {}) {
	switch (action.type) {
		case constants.setServices:
			return {
				...state,
				services: action.payload,
			};
		default:
			return state;
	}
}
