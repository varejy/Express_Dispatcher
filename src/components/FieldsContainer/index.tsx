import React, { FC, PropsWithChildren } from "react";
import Root from "./components/Root";
import Label from "./components/Label";

const FieldsContainer: FC<FieldsContainer.Props> = ({ children, label }) => (
	<Root>
		<Label>{label ?? ""}</Label>
		{children}
	</Root>
);

declare namespace FieldsContainer {
	interface Props extends PropsWithChildren {
		label?: string;
	}
}

export default FieldsContainer;
