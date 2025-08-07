/* eslint-disable react/jsx-key */

import React, { Dispatch, FC, useCallback, useMemo } from "react";
import { Button, Icon, InputBorders, InputGroup, TextBox, theme } from "uikit";
import useObjectEditor from "../../../../../../../../../../../../../../../../hooks/useObjectEditor";

const Item: FC<Item.Props> = ({
	value,

	disabled,
	hasBorders,
	hasPaddings,
	nested,

	deletable,

	onChange,

	onDelete,
}) => {
	const internalValue = useMemo(
		() => value.split(".").map((byte) => byte.substring(0, 3)),
		[value],
	);

	const valueEditorOnChange = useCallback(
		(bytes: string[]) => onChange(bytes.join(".")),
		[onChange],
	);

	const valueEditor = useObjectEditor(internalValue, valueEditorOnChange);

	const firstByteOnChange = useCallback(
		(byte: string) => valueEditor.set(0, byte),
		[valueEditor],
	);

	const secondByteOnChange = useCallback(
		(byte: string) => valueEditor.set(1, byte),
		[valueEditor],
	);

	const thirdByteOnChange = useCallback(
		(byte: string) => valueEditor.set(2, byte),
		[valueEditor],
	);

	const fourthByteOnChange = useCallback(
		(byte: string) => valueEditor.set(3, byte),
		[valueEditor],
	);

	const content = useMemo(() => {
		const result = [
			<TextBox.TextBox
				value={valueEditor.get(0)}
				disabled={disabled}
				autoComplete="off"
				textAlign="center"
				maxLength={3}
				style={{
					minHeight: "32px",
					flex: "1 0 0",
				}}
				onChange={firstByteOnChange}
			/>,
			<InputBorders.InputBorders>.</InputBorders.InputBorders>,
			<TextBox.TextBox
				value={valueEditor.get(1)}
				disabled={disabled}
				autoComplete="off"
				textAlign="center"
				maxLength={3}
				style={{
					minHeight: "32px",
					flex: "1 0 0",
				}}
				onChange={secondByteOnChange}
			/>,
			<InputBorders.InputBorders>.</InputBorders.InputBorders>,
			<TextBox.TextBox
				value={valueEditor.get(2)}
				disabled={disabled}
				autoComplete="off"
				textAlign="center"
				maxLength={3}
				style={{
					minHeight: "32px",
					flex: "1 0 0",
				}}
				onChange={thirdByteOnChange}
			/>,
			<InputBorders.InputBorders>.</InputBorders.InputBorders>,
			<TextBox.TextBox
				value={valueEditor.get(3)}
				disabled={disabled}
				autoComplete="off"
				textAlign="center"
				maxLength={3}
				style={{
					minHeight: "32px",
					flex: "1 0 0",
				}}
				onChange={fourthByteOnChange}
			/>,
		];

		if (deletable)
			result.push(
				<Button.Button
					disabled={disabled}
					icon={
						<Icon
							id="minus"
							size={16}
							colors={[theme.colors.white]}
						/>
					}
					style={{
						borderTopLeftRadius: 0,
						borderBottomLeftRadius: 0,
					}}
					onClick={onDelete}
				/>,
			);

		return result;
	}, [
		deletable,
		disabled,
		firstByteOnChange,
		fourthByteOnChange,
		onDelete,
		secondByteOnChange,
		thirdByteOnChange,
		valueEditor,
	]);

	return (
		<InputGroup.InputGroup
			disabled={disabled}
			hasBorders={hasBorders}
			hasPaddings={hasPaddings}
			nested={nested}
		>
			{content}
		</InputGroup.InputGroup>
	);
};

declare namespace Item {
	type Value = string;

	interface Props extends InputBorders.ControlProps {
		value: Value;

		disabled: boolean;
		deletable?: boolean;

		onChange: Dispatch<Value>;

		onDelete?: () => void;
	}
}

export default Item;
