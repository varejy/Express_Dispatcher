import React, { Dispatch, FC, useCallback } from "react";
import { CheckBoxWithContent, Row } from "uikit";
import useObjectEditor from "../../../../../../../../../../hooks/useObjectEditor";
import Error from "./components/Error";

const Footer: FC<Footer.Props> = ({ value, error, onChange }) => {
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

	return (
		<Row
			align="center"
			justify="space-between"
			gaps="24px"
			sizes="1fr auto!"
		>
			<Row gaps="24px">
				<CheckBoxWithContent
					gap="10px"
					value={valueEditor.get("active")}
					onChange={activeOnChange}
				>
					Активная
				</CheckBoxWithContent>
				<CheckBoxWithContent
					gap="10px"
					value={valueEditor.get("default")}
					onChange={defaultOnChange}
				>
					Смена по умолчанию
				</CheckBoxWithContent>
			</Row>
			<Error>{error}</Error>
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

		error: string;

		onChange: Dispatch<Value>;
	}
}

export default Footer;
