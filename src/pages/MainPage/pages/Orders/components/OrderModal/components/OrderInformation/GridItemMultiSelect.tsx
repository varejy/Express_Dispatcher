import React, { FC, useCallback, useMemo } from "react";

import { FieldPath } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Option, MultiSelect } from "uikit";
import { Schema } from "../../../../../../../../redux/constants/OrdersPage/order";
import GridItem, { GridItemProps } from "./GridItem";

interface Props<P extends FieldPath<Schema>>
	extends Omit<GridItemProps<P>, "render"> {
	options: readonly any[];
}

function GridItemMultiSelect<P extends FieldPath<Schema>>({
	area,
	tkey,
	options,
	control,
	name,
}: Props<P>) {
	const { t } = useTranslation();

	// eslint-disable-next-line prettier/prettier
	const wrap = useCallback<(option: { name: string; id: number }) => Option<number>
	>(
		(option) => ({
			key: option.id,
			value: option.id,
			label: option.name,
		}),
		[t],
	);

	const wrappedOptions = useMemo(() => options.map(wrap), [options, wrap]);

	return (
		<GridItem
			area={area}
			tkey={tkey}
			name={name}
			control={control}
			render={({ field }) => {
				const value = (
					typeof field.value === "number"
						? [field.value]
						: field.value
				) as number[];
				return (
					<MultiSelect
						value={value || []}
						options={wrappedOptions}
						onSelect={(option) => {
							field.onChange({
								target: {
									value: value
										? [...value, option?.value]
										: [option?.value],
								},
							} as unknown as React.ChangeEvent<Element>);
						}}
						onUnselect={(option) => {
							field.onChange({
								target: {
									value: (value || []).filter(
										(v) => v !== option.key,
									),
								},
							} as unknown as React.ChangeEvent<Element>);
						}}
					/>
				);
			}}
		/>
	);
}

export default GridItemMultiSelect;
