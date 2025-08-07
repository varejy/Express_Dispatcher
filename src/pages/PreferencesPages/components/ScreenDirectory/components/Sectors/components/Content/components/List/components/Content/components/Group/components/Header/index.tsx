import React, { Dispatch, FC, useCallback, useMemo } from "react";
import { CheckBoxWithContent, Row, Stepper, useInternal } from "uikit";
import Root from "./components/Root";

const Header: FC<Header.Props> = ({ value, onChange }) => {
	const defaultValue = useMemo<Header.Value>(
		() => ({
			isMaxSpeedEnabled: false,
			maxSpeed: 0,
		}),
		[],
	);

	const [internalValue] = useInternal(value ?? defaultValue);

	const maxSpeedOnChange = useCallback(
		(maxSpeed: number) => {
			onChange({ ...internalValue, maxSpeed });
		},
		[internalValue, onChange],
	);

	return (
		<Root>
			<Row align="center" sizes="1fr 57px" gaps="10px">
				<CheckBoxWithContent
					gap="10px"
					value={internalValue.isMaxSpeedEnabled}
					onChange={(isMaxSpeedEnabled) =>
						onChange({
							...internalValue,
							isMaxSpeedEnabled,
						})
					}
				>
					Ограничение скорости вне секторов (км/ч)
				</CheckBoxWithContent>
				<Stepper
					disabled={!value.isMaxSpeedEnabled}
					value={internalValue.maxSpeed}
					min={0}
					onChange={maxSpeedOnChange}
				/>
			</Row>
		</Root>
	);
};

declare namespace Header {
	interface Value {
		isMaxSpeedEnabled: boolean;
		maxSpeed: number;
	}

	interface Props {
		value: Value;

		onChange: Dispatch<Value>;
	}
}

export default Header;
