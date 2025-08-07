import { react } from "uikit";

interface Context {
	companyIdIsValid: boolean;
}

export default class Controller extends react.ControllerBase<Context> {
	validate() {
		return this.context?.companyIdIsValid;
	}
}
