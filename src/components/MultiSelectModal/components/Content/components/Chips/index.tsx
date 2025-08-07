import React, { Key, useMemo } from "react";
import { Icon, Option, theme } from "uikit";
import Root from "./components/Root";
import Item from "./components/Item";
import ClearButton from "./components/ClearButton";

// eslint-disable-next-line prettier/prettier
const Chips = <OptionValue, >({
	value,

	options,

	onChange,
}: Chips.Props<OptionValue>) => {
	const optionByKey = useMemo(
		() =>
			options.reduce((accumulator, option) => {
				accumulator[option.key] = option;

				return accumulator;
			}, {} as Record<Key, Option<unknown>>),
		[options],
	);

	return (
		<Root
			gaps="8px*"
			wrap="wrap"
			justify="start"
			style={{ width: "100%", height: "24px" }}
		>
			{value.map((currentKey) => (
				<Item key={currentKey}>
					{optionByKey[currentKey].label}
					<span
						style={{ cursor: "pointer" }}
						onClick={() =>
							onChange(value.filter((key) => key !== currentKey))
						}
					>
						<Icon
							id="close"
							size={8}
							colors={[theme.colors.disabled_text]}
						/>
					</span>
				</Item>
			))}
			{value.length !== 0 && (
				<ClearButton onClick={() => onChange([])}>
					<Icon
						id="close"
						size={8}
						colors={[theme.colors.negative]}
					/>
					Очистить
				</ClearButton>
			)}
		</Root>
	);
};

declare namespace Chips {
	type Value = Key[];

	interface Props<OptionValue> {
		value: Value;

		options: Option<OptionValue>[];

		onChange: (value: Value) => void;
	}
}

export default Chips;
