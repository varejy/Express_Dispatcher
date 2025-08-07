import React, { useMemo } from "react";
import { Option, react } from "uikit";
import HorizontalMenu from "../../../../../../../../../../components/HorizontalMenu";

declare namespace NativeFilter {
	type Value = "all" | "native" | "custom";

	export interface Props {}
}

const NativeFilter = react.inputify<NativeFilter.Props, NativeFilter.Value>(
	({ value, onChange }) => {
		const options = useMemo<Option<NativeFilter.Value>[]>(
			() => [
				{
					key: "all",
					label: "Все",
					value: "all",
				},
				{
					key: "native",
					label: "Базовые",
					value: "native",
				},
				{
					key: "custom",
					label: "Созданные",
					value: "custom",
				},
			],
			[],
		);

		return (
			<HorizontalMenu<NativeFilter.Value>
				value={value}
				onChange={onChange}
				options={options}
			/>
		);
	},
);

export default NativeFilter;
