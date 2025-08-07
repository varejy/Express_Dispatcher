/* eslint-disable react/require-default-props */
import React, { useCallback, useMemo } from "react";

import { FieldPath } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Option, Select } from "uikit";
import { Schema } from "../../../../../../../../redux/constants/OrdersPage/order";
import GridItem, { GridItemProps } from "./GridItem";

interface Props<P extends FieldPath<Schema>>
	extends Omit<GridItemProps<P>, "render"> {
	options: readonly any[];
	disabled?: boolean;
}

function GridItemSelect<P extends FieldPath<Schema>>({
	area,
	tkey,
	options,
	control,
	name,
	disabled = false,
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
		// eslint-disable-next-line react-hooks/exhaustive-deps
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
				const value = options.find((item) => item.id === field.value);
				return (
					<Select
						disabled={Boolean(disabled)}
						value={
							field.value ? value && wrap(value).key : undefined
						}
						options={wrappedOptions}
						onSelect={(option) => {
							field.onChange({
								target: {
									value: option?.value,
								},
							} as unknown as React.ChangeEvent<Element>);
						}}
					/>
				);
			}}
		/>
	);
}

export default GridItemSelect;
