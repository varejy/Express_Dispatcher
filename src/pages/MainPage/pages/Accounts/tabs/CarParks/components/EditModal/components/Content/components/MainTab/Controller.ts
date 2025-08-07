import { react } from "uikit";
import { Dispatch, RefObject } from "react";
import MainTab from ".";
import Access from "./components/Access";

interface Context {
	value: MainTab.Value;

	accessRef: RefObject<Access.Ref>;

	setNameError: Dispatch<boolean>;
}

export default class Controller extends react.ControllerBase<Context> {
	validate() {
		const isValidAccess = !!this.context?.accessRef.current?.validate();
		const isValidName = !!this.context?.value.name;

		if (!isValidName) this.context?.setNameError(true);

		return isValidAccess && isValidName;
	}
}
