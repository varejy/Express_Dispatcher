import { react } from "uikit";

interface Context {
	statusIsValid: boolean;
}

export default class Controller extends react.ControllerBase<Context> {
	validate() {
		return this.context?.statusIsValid;
	}
}
