import React, { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Column, Option, Select, react } from "uikit";

const Content = react.inputify<Content.PropsBase, Content.Value>(
	({ value = {}, onChange }) => {
		const { t } = useTranslation();

		const options = useMemo<Option<Content.Display>[]>(
			() => [
				{
					key: "all",
					label: t("filter.options.all", { context: "capitalized" }),
					value: "all",
				},
				{
					key: "active",
					label: t("filter.options.active", {
						context: "capitalized",
					}),
					value: "active",
				},
				{
					key: "inactive",
					label: t("filter.options.inactive", {
						context: "capitalized",
					}),
					value: "inactive",
				},
			],
			[t],
		);

		return (
			<Column gaps="12px*">
				<Select
					value={value.activity}
					onSelect={(option) => {
						onChange({
							...value,
							activity: option.value,
						});
					}}
					options={options}
				/>
			</Column>
		);
	},
);

declare namespace Content {
	export type Display = "all" | "active" | "inactive";

	interface Value {
		activity: Display;
	}

	export interface PropsBase {}
}

export default Content;
