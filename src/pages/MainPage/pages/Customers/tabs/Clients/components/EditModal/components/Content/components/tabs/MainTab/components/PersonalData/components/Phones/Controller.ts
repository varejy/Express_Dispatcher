import { react } from "uikit";

interface Context {
	arePhonesValid: boolean;
}

export default class Controller extends react.ControllerBase<Context> {
	validate() {
		return !!this.context?.arePhonesValid;
	}
}
