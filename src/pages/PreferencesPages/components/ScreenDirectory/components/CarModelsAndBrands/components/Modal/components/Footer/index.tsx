/* eslint-disable import/no-unresolved */

import React, { FC } from "react";
import { Button, CheckBoxWithContent, react, Row } from "uikit";
import { InputifiedComponentProps } from "uikit/dist/utils/react";
import Root from "./components/Root";

const Footer: FC<Footer.Props> = react.inputify<Footer.Props, Footer.Value>(
	({ value, onChange, onCancel, onSave }) => (
		<Root align="center" justify="space-between" gaps="10px">
			<Row gaps="24px*">
				<CheckBoxWithContent
					gap="10px"
					value={value}
					onChange={(status) => onChange(status)}
				>
					Активный
				</CheckBoxWithContent>
			</Row>
			<Row sizes="120px*" gaps="16px">
				<Button.Button
					variant="secondary"
					text="Отменить"
					onClick={onCancel}
				/>
				<Button.Button
					variant="primary"
					text="Сохранить"
					onClick={onSave}
				/>
			</Row>
		</Root>
	),
);

declare namespace Footer {
	type Value = boolean;

	export interface InternalProps {
		onCancel: () => void;
		onSave: () => void;
	}

	type Props = InternalProps & InputifiedComponentProps<Value>;
}

export default Footer;
