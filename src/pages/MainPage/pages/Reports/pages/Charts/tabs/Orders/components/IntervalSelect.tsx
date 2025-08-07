import React, { FC, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Option, Select } from "uikit";
import { IntervalLabel } from "./Chart";

interface Props {
	value: IntervalLabel;
	onChange: (value: IntervalLabel) => void;
}

const OPTIONS: Option<IntervalLabel>[] = [
	{
		key: "hour",
		label: "mainPage.reports.charts.interval.hour",
		value: "hour",
	},
	{
		key: "day",
		label: "mainPage.reports.charts.interval.day",
		value: "day",
	},
	{
		key: "month",
		label: "mainPage.reports.charts.interval.month",
		value: "month",
	},
	{
		key: "year",
		label: "mainPage.reports.charts.interval.year",
		value: "year",
	},
];

const IntervalSelect: FC<Props> = ({ value, onChange }) => {
	const { t } = useTranslation();

	const options = useMemo<Option<IntervalLabel>[]>(
		() =>
			OPTIONS.map((option) => ({
				...option,
				label: t(option.label) || option.label,
			})),
		[t],
	);

	return (
		<Select<IntervalLabel>
			value={value}
			onChange={(key) => {
				onChange(key as IntervalLabel);
			}}
			options={options}
		/>
	);
};

export default IntervalSelect;
