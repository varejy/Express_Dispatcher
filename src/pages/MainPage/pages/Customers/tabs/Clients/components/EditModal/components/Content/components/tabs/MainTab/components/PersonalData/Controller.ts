import { RefObject } from "react";
import { react } from "uikit";
import FullName from "./components/FullName";
import Phones from "./components/Phones";

interface Context {
	phonesRef: RefObject<Phones.Ref | null>;

	emailIsValid: boolean;
}

export default class Controller extends react.ControllerBase<Context> {
	validate() {
		const arePhonesValid = !!this.context?.phonesRef.current?.validate();

		return arePhonesValid && this.context?.emailIsValid;
	}
}
