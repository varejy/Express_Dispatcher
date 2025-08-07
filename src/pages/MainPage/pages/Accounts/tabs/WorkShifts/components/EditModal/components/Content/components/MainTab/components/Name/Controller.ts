import { react } from "uikit";
import { Dispatch } from "react";
import Name from ".";

interface Context {
	value: Name.Value;

	setNameError: Dispatch<boolean>;
}

export default class Controller extends react.ControllerBase<Context> {
	validate() {
		const isNameValid =
			!!this.context?.value.ru ||
			!!this.context?.value.uk ||
			!!this.context?.value.uk;

		if (!isNameValid) this.context?.setNameError(true);

		return isNameValid;
	}
}
