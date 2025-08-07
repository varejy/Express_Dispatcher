import React, { PropsWithChildren, memo } from "react";
import Label from "./components/Label";
import Root from "./components/Root";

const LabeledField = memo<LabeledField.Props>(({ children, label }) => (
	<Root gaps="8px" sizes="auto! 1fr" maxedWidth>
		<Label>{label}</Label>
		{children}
	</Root>
));

declare namespace LabeledField {
	interface Props extends PropsWithChildren {
		label?: string;
	}
}

export default LabeledField;
