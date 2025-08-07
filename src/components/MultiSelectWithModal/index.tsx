/* eslint-disable no-shadow */

import React, { Dispatch, Key, useCallback, useMemo, useState } from "react";
import { InputBorders, Option, useInternal } from "uikit";
import PropsOf from "uikit/src/types/PropsOf";
import MultiSelectModal from "../MultiSelectModal";
import Root from "./components/Root";
import Text from "./components/Text";

// eslint-disable-next-line prettier/prettier
const MultiSelectWithModal = <OptionValue, >({
	value,

	disabled,

	title,
	options,

	onChange,

	...props
}: MultiSelectWithModal.Props<OptionValue>) => {
	// eslint-disable-next-line react-hooks/exhaustive-deps
	const defaultValue = useMemo(() => [], [value]);

	const [internalValue, setInternalValue] = useInternal(
		value ?? defaultValue,
	);

	const [showModal, setShowModal] = useState(false);

	const optionByKey = useMemo(
		() =>
			options?.reduce((accumulator, option) => {
				accumulator[option.key] = option;

				return accumulator;
			}, {} as Record<Key, Option<unknown>>) ?? {},
		[options],
	);

	const valueText = useMemo(
		() =>
			internalValue
				.map((key) => optionByKey[key]?.label)
				.filter((label) => !!label)
				.join(", "),
		[internalValue, optionByKey],
	);

	const hasPlaceholder = useMemo(
		() => valueText.length === 0,
		[valueText.length],
	);

	const text = useMemo(() => valueText || (title ?? ""), [title, valueText]);

	const rootOnClick = useCallback(
		() => !disabled && setShowModal(true),
		[disabled],
	);

	const modalOnSubmit = useCallback(
		(value: MultiSelectModal.Value) => {
			onChange?.(value);
			setInternalValue(value);
			setShowModal(false);
		},
		[onChange, setInternalValue],
	);

	const modalOnClose = useCallback(() => setShowModal(false), []);

	return (
		<Root disabled={!!disabled} onClick={rootOnClick}>
			<InputBorders.InputBorders {...props} disabled={disabled}>
				<Text isPlaceholder={hasPlaceholder}>{text}</Text>
			</InputBorders.InputBorders>
			{showModal && (
				<MultiSelectModal
					value={internalValue}
					title={title}
					options={options}
					onSubmit={modalOnSubmit}
					onClose={modalOnClose}
				/>
			)}
		</Root>
	);
};

declare namespace MultiSelectWithModal {
	type Value = Key[];

	export interface PropsBase<OptionValue> {
		value?: Value;

		title?: string;
		options?: Option<OptionValue>[];

		onChange?: Dispatch<Value>;
	}

	type Props<OptionValue> = Omit<
		PropsOf<typeof InputBorders.InputBorders>,
		keyof PropsBase<OptionValue>
	> &
		PropsBase<OptionValue>;
}

export default MultiSelectWithModal;
