import { RefObject } from "react";
import { react } from "uikit";
import PersonData from "./components/PersonalData";
import AdditionalData from "./components/AdditionalData";
import Other from "./components/Other";

interface Context {
	personDataRef: RefObject<PersonData.Ref | null>;
	additionalDataRef: RefObject<AdditionalData.Ref | null>;
	otherRef: RefObject<Other.Ref | null>;
}

export default class Controller extends react.ControllerBase<Context> {
	validate() {
		const isPersonDataValid =
			!!this.context?.personDataRef.current?.validate();
		const isAdditionalDataRefValid =
			!!this.context?.additionalDataRef.current?.validate();
		const isOtherValid = !!this.context?.otherRef.current?.validate();

		return isPersonDataValid && isOtherValid && isAdditionalDataRefValid;
	}
}
