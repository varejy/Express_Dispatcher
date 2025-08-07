/* eslint-disable import/no-unresolved */

import React, { FC, ReactNode } from "react";
import { react, Row, TextBox } from "uikit";
import { InputifiedComponentProps } from "uikit/dist/utils/react";
import Title from "./components/Title";

const TitledTextBox: FC<TitledTextBox.Props> = react.inputify<
	TitledTextBox.Props,
	string
>(({ title, ...props }) => (
	<Row align="center" sizes="26px! 1fr" gaps="10px">
		<Title>{title}</Title>
		<TextBox.TextBox {...props} />
	</Row>
));

declare namespace TitledTextBox {
	// TODO: Fix TextBox props
	interface Props extends TextBox.Props, InputifiedComponentProps<string> {
		title: ReactNode;
	}
}

export default TitledTextBox;
