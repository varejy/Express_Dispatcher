import React, { Dispatch, FC, useCallback } from "react";

import { Row, Button, CheckBoxWithContent } from "uikit";
import Root from "./components/Root";

const Footer: FC<Footer.Props> = ({
	value,
	canCancel,
	canSave,
	onChange,
	onCancel,
	onSave,
}) => {
	const showAllCheckBoxOnChange = useCallback(
		(showOnlySelectedTaxiServices: boolean) => {
			onChange({
				...value,

				showOnlySelectedTaxiServices,
			});
		},
		[onChange, value],
	);

	return (
		<Root align="center" justify="space-between">
			<CheckBoxWithContent
				gap="10px"
				value={value.showOnlySelectedTaxiServices}
				onChange={showAllCheckBoxOnChange}
			>
				Показывать ценовые зоны только выбранных филиалов
			</CheckBoxWithContent>
			<Row gaps="16px">
				<Button.Button
					style={{ padding: "9px 25px", height: "36px" }}
					disabled={!canCancel}
					variant="secondary"
					text="Отменить"
					onClick={onCancel}
				/>
				<Button.Button
					style={{ padding: "9px 25px", height: "36px" }}
					disabled={!canSave}
					text="Сохранить"
					onClick={onSave}
				/>
			</Row>
		</Root>
	);
};

declare namespace Footer {
	interface Value {
		showOnlySelectedTaxiServices: boolean;
	}

	interface Props {
		value: Value;

		canCancel: boolean;
		canSave: boolean;

		onChange: Dispatch<Value>;

		onCancel: () => void;
		onSave: () => void;
	}
}

export default Footer;
