import constants from "../../constants/Preferences/class";

const initialState = {
	classes: [],
};
export default function classes(state = initialState, action: any = {}) {
	switch (action.type) {
		case constants.setClasses:
			return {
				...state,
				classes: action.payload,
			};
		default:
			return state;
	}
}
