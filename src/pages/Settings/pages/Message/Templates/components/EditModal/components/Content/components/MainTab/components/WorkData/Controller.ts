import { RefObject } from "react";
import { react } from "uikit";
import Access from "./components/Access";
import DefaultTaxiServiceId from "./components/DefaultTaxiServiceId";
import RoleId from "./components/RoleId";

interface Context {
	accessRef: RefObject<Access.Ref | null>;
	defaultTaxiServiceIdRef: RefObject<DefaultTaxiServiceId.Ref | null>;
	roleIdRef: RefObject<RoleId.Ref | null>;
}

export default class Controller extends react.ControllerBase<Context> {
	validate() {
		const isRoleIdValid = !!this.context?.roleIdRef.current?.validate();
		const isDefaultTaxiServiceIdRefValid =
			!!this.context?.defaultTaxiServiceIdRef.current?.validate();
		const isAccessValid = !!this.context?.accessRef.current?.validate();

		return isRoleIdValid && isDefaultTaxiServiceIdRefValid && isAccessValid;
	}
}
