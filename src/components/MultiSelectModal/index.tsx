/* eslint-disable no-shadow */

import React, { Key, useCallback, useMemo } from "react";
import { Option, useInternal } from "uikit";
import Draggable from "react-draggable";
import Header from "./components/Header";
import Root from "./components/Root";
import Content from "./components/Content";
import Footer from "./components/Footer";
import Modal from "../Modal";

// eslint-disable-next-line prettier/prettier
const MultiSelectWithModal = <OptionValue, >({
	value,

	title,
	options,

	onChange,

	onClose,
	onSubmit,
}: MultiSelectWithModal.Props<OptionValue>) => {
	// eslint-disable-next-line react-hooks/exhaustive-deps
	const defaultValue = useMemo(() => [], [value]);

	const [internalValue, setInternalValue] = useInternal(
		value ?? defaultValue,
	);

	const headerOnClose = useCallback(() => {
		onClose?.();
	}, [onClose]);

	const contentOnChange = useCallback(
		(contentValue: MultiSelectWithModal.Value) => {
			if (options)
				contentValue.sort(
					(selected1, selected2) =>
						options.findIndex(
							(option) => option.key === selected1,
						) -
						options.findIndex((option) => option.key === selected2),
				);

			setInternalValue(contentValue);
			onChange?.(contentValue);
		},
		[onChange, options, setInternalValue],
	);

	const footerOnCancel = useCallback(() => {
		onClose?.();
	}, [onClose]);

	const footerOnSave = useCallback(() => {
		onSubmit?.(internalValue);
	}, [internalValue, onSubmit]);

	const content = useMemo(
		() => (
			<Root sizes="auto! 1fr auto!">
				<Header title={title} onClose={headerOnClose} />
				<Content
					value={internalValue}
					options={options ?? []}
					onChange={contentOnChange}
				/>
				<Footer onCancel={footerOnCancel} onSave={footerOnSave} />
			</Root>
		),
		[
			contentOnChange,
			footerOnCancel,
			footerOnSave,
			headerOnClose,
			internalValue,
			options,
			title,
		],
	);

	return (
		<Modal dimmed>
			<Draggable handle=".draggable-area">{content}</Draggable>
		</Modal>
	);
};

declare namespace MultiSelectWithModal {
	type Value = Key[];

	interface Props<OptionValue> {
		value?: Value;

		title?: string;
		options?: Option<OptionValue>[];

		onChange?: (value: Value) => void;

		onClose?: () => void;
		onSubmit?: (value: Value) => void;
	}
}

export default MultiSelectWithModal;
