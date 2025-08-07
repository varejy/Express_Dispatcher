import React, { Dispatch, FC, useCallback, useMemo } from "react";
import { Button, Icon, Row, theme } from "uikit";
import { clamp, clone } from "lodash";
import useObjectEditor from "../../../../../../../../../../../../../../hooks/useObjectEditor";
import LabeledField from "../../../../../../../../../../../../../../components/LabeledField";
import Item from "./components/Item";

const IPAddresses: FC<IPAddresses.Props> = ({
	value,

	disabled,
	min = 1,
	max = Number.MAX_SAFE_INTEGER,

	onChange,
}) => {
	const internalValue = useMemo(
		() =>
			value.length < min
				? clone(value).concat(Array(min - value.length).fill(""))
				: clone(value).slice(0, max),
		[max, min, value],
	);

	const valueEditor = useObjectEditor(internalValue, onChange);

	const addPhone = useCallback(() => {
		valueEditor.push("");
	}, [valueEditor]);

	const renderField = useCallback(
		(index: number) => {
			const isFirstItem = index === 0;
			const isLastItem = index === valueEditor.value.length - 1;
			const isMaxedItem = index === (max ?? 0) - 1;
			const hasMoreThanOneItem = valueEditor.value.length > 1;

			const label = "IP-адрес";

			let sizes = "";

			if (isFirstItem && !hasMoreThanOneItem) sizes = "1fr 32px";
			else if (!isLastItem || (isLastItem && isMaxedItem)) sizes = "1fr";
			else if (isLastItem) sizes = "1ft 32px";

			return (
				<>
					<Row
						key={index}
						gaps="8px*"
						sizes={sizes}
						align="end"
						justify="stretch"
					>
						<LabeledField label={label}>
							{!isFirstItem ? (
								<Item
									value={valueEditor.get(index) ?? ""}
									disabled={disabled}
									deletable
									onChange={(newItemValue) =>
										valueEditor.set(index, newItemValue)
									}
									onDelete={() => valueEditor.remove(index)}
								/>
							) : (
								<Item
									value={valueEditor.get(index) ?? ""}
									disabled={disabled}
									onChange={(newItemValue) =>
										valueEditor.set(index, newItemValue)
									}
								/>
							)}
						</LabeledField>
					</Row>
					{isLastItem && !isMaxedItem && (
						<LabeledField key="add-button">
							<Button.Button
								disabled={disabled}
								style={{
									minHeight: 32,
								}}
								icon={
									<Icon
										id="plus"
										size={16}
										colors={[theme.colors.white]}
									/>
								}
								onClick={addPhone}
							/>
						</LabeledField>
					)}
				</>
			);
		},
		[valueEditor, max, disabled, addPhone],
	);

	return (
		<>
			{Array(clamp(valueEditor.value.length, min, max))
				.fill(null)
				.map((_, index) => renderField(index))}
		</>
	);
};

declare namespace IPAddresses {
	type Value = string[];

	interface Props {
		value: Value;

		disabled: boolean;
		min?: number;
		max?: number;

		onChange: Dispatch<Value>;
	}
}

export default IPAddresses;
