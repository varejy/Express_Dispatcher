import { react } from "uikit";
import { Dispatch, RefObject } from "react";
import MainTab from ".";
import Access from "./components/Access";

interface Context {
	value: MainTab.Value;

	accessRef: RefObject<Access.Ref>;

	setNameError: Dispatch<boolean>;
	setOpenAndCloseTypeError: Dispatch<boolean>;
}

export default class Controller extends react.ControllerBase<Context> {
	validate() {
		const isValidOpenAndCloseType = !!this.context?.value.openAndCloseType;
		const isValidAccess = !!this.context?.accessRef.current?.validate();
		const isValidName = !!this.context?.value.name;

		if (!isValidOpenAndCloseType)
			this.context?.setOpenAndCloseTypeError(true);

		if (!isValidName) this.context?.setNameError(true);

		return isValidOpenAndCloseType && isValidAccess && isValidName;
	}
}
