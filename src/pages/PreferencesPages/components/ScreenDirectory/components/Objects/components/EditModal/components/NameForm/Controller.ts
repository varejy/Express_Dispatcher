import { Dispatch, RefObject } from "react";
import { react } from "uikit";
import NameForm from ".";

interface Context {
	rootRef: RefObject<HTMLDivElement | null>;

	value?: NameForm.Value;

	setEmptyFiledError: Dispatch<boolean>;
}

export default class Controller extends react.ControllerBase<Context> {
	validate() {
		if (
			!this.context?.value?.en &&
			!this.context?.value?.ru &&
			!this.context?.value?.uk
		) {
			this.context?.setEmptyFiledError(true);

			this.context?.rootRef.current?.scrollIntoView({
				behavior: "smooth",
				block: "center",
				inline: "center",
			});

			return false;
		}

		return true;
	}

	scrollIntoView(argument?: boolean | ScrollIntoViewOptions) {
		this.context?.rootRef.current?.scrollIntoView(argument);
	}
}
