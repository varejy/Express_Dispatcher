import React, { Dispatch, FC, useCallback, useMemo } from "react";
import { Row, Stepper, useInternal } from "uikit";
import Root from "./components/Root";
import OptionLabel from "./components/OptionLabel";

const Footer: FC<Footer.Props> = ({ value, onChange }) => {
	const defaultValue = useMemo<Footer.Value>(
		() => ({
			outerMaxSpeed: 0,
		}),
		[],
	);

	const [internalValue] = useInternal(value ?? defaultValue);

	const outerSpeedLimitOnChange = useCallback(
		(outerSpeedLimit: number) => {
			onChange({ ...internalValue, outerMaxSpeed: outerSpeedLimit });
		},
		[internalValue, onChange],
	);

	return (
		<Root>
			<Row align="center" gaps="10px">
				<OptionLabel>Ограничение скорости вне зон (км/ч)</OptionLabel>
				<Stepper
					value={internalValue.outerMaxSpeed}
					min={0}
					onChange={outerSpeedLimitOnChange}
				/>
			</Row>
		</Root>
	);
};

declare namespace Footer {
	interface Value {
		outerMaxSpeed: number;
	}

	interface Props {
		value: Value;

		onChange: Dispatch<Value>;
	}
}

export default Footer;
