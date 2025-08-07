import React, { Dispatch, FC, useCallback, useMemo } from "react";
import { CheckBoxWithContent, Row } from "uikit";
import useObjectEditor from "../../../../../../../../../../hooks/useObjectEditor";

const Footer: FC<Footer.Props> = ({
	value,
	disabled,
	assignableTo,
	onChange,
}) => {
	const valueEditor = useObjectEditor(value, onChange);

	const activeOnChange = useCallback(
		(active: boolean) => {
			valueEditor.set("active", active);
		},
		[valueEditor],
	);

	const defaultOnChange = useCallback(
		(defaultValue: boolean) => {
			valueEditor.set("default", defaultValue);
		},
		[valueEditor],
	);

	const defaultLabelText = useMemo(() => {
		let result = "Должность по умолчанию";

		if (assignableTo === "dispatcher") result += " для пользователя";
		else if (assignableTo === "executor") result += " для исполнителя";

		return result;
	}, [assignableTo]);

	return (
		<Row gaps="24px">
			<CheckBoxWithContent
				gap="10px"
				disabled={disabled}
				value={valueEditor.get("active")}
				onChange={activeOnChange}
			>
				Активная
			</CheckBoxWithContent>
			<CheckBoxWithContent
				gap="10px"
				disabled={disabled}
				value={valueEditor.get("default")}
				onChange={defaultOnChange}
			>
				{defaultLabelText}
			</CheckBoxWithContent>
		</Row>
	);
};

declare namespace Footer {
	interface Value {
		active: boolean;
		default: boolean;
	}

	interface Props {
		value: Value;

		disabled: boolean;
		assignableTo?: "dispatcher" | "executor";

		onChange: Dispatch<Value>;
	}
}

export default Footer;
