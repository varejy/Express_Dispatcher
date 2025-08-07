import React, { Dispatch, FC } from "react";
import { Button, CheckBoxWithContent, Row } from "uikit";
import Root from "./components/Root";

const Footer: FC<Footer.Props> = ({ value, onChange, onCancel, onSave }) => (
	<Root gaps="10px" align="center" justify="space-between">
		<Row gaps="24px*">
			<CheckBoxWithContent
				gap="10px"
				value={value.active}
				onChange={(active) => onChange({ ...value, active })}
			>
				Активный
			</CheckBoxWithContent>
		</Row>
		<Row gaps="16px">
			<Button.Button
				style={{ padding: "9px 25px", height: "36px" }}
				variant="secondary"
				text="Отменить"
				onClick={onCancel}
			/>
			<Button.Button
				style={{ padding: "9px 25px", height: "36px" }}
				text="Сохранить"
				onClick={onSave}
			/>
		</Row>
	</Root>
);

declare namespace Footer {
	interface Value {
		active: boolean;
	}

	interface Props {
		value: Value;

		onChange: Dispatch<Value>;

		onCancel: () => void;
		onSave: () => void;
	}
}

export default Footer;
