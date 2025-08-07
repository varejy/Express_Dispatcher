import { react } from "uikit";
import { RefObject } from "react";
import CompanySelect from "./components/CompanySelect";
import StatusSelect from "./components/StatusSelect";

interface Context {
	companySelectRef: RefObject<CompanySelect.Ref | null>;
	statusSelectRef: RefObject<StatusSelect.Ref | null>;
}

export default class Controller extends react.ControllerBase<Context> {
	validate() {
		const isCompanySelectValid =
			this.context?.companySelectRef.current?.validate();
		const isStatusSelectValid =
			this.context?.statusSelectRef.current?.validate();

		return isCompanySelectValid && isStatusSelectValid;
	}
}
