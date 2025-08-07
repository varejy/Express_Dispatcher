import { RefObject } from "react";
import { react } from "uikit";
import TaxiServiceForm from "../../../../../../../../../../components/TaxiServiceForm";
import NameForm from "../NameForm";
import PointForm from "../PointForm";

interface Context {
	taxiServiceFormRef: RefObject<TaxiServiceForm.Controller>;
	nameFormRef: RefObject<NameForm.Controller>;
	pointFormRef: RefObject<PointForm.Controller>;
}

export default class Controller extends react.ControllerBase<Context> {
	validate() {
		const isPointFormValid = this.context?.pointFormRef.current?.validate();
		const isNameFormValid = this.context?.nameFormRef.current?.validate();
		const isTaxiServiceFormValid =
			this.context?.taxiServiceFormRef.current?.validate();

		return isTaxiServiceFormValid && isNameFormValid && isPointFormValid;
	}
}
