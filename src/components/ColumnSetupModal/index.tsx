import React, { Dispatch, FC, useCallback, useMemo } from "react";
import { useInternal } from "uikit";
import InputModal from "../InputModal";
import Root from "./components/Root";
import OrderController from "./components/OrderController";
import Selector from "./components/Selector";

const ColumnSetupModal: FC<ColumnSetupModal.Props> = ({
	value,

	columns,

	onChange,

	onClose,
	onSubmit,
}) => {
	const defaultValue = useMemo(() => [], []);
	const defaultColumns = useMemo(() => [], []);

	const [internalValue, setInternalValue] = useInternal(
		value ?? defaultValue,
	);

	const internalColumns = useMemo(
		() => columns ?? defaultColumns,
		[columns, defaultColumns],
	);

	const internalOnChange = useMemo(
		() => onChange ?? setInternalValue,
		[onChange, setInternalValue],
	);

	const content = useMemo(
		() => (
			<Root sizes="1fr*" gaps="4px">
				<Selector
					value={internalValue}
					items={internalColumns}
					onChange={internalOnChange}
				></Selector>
				<OrderController
					value={internalValue}
					items={internalColumns}
					onChange={internalOnChange}
				></OrderController>
			</Root>
		),
		[internalColumns, internalOnChange, internalValue],
	);

	const inputModalOnClose = useCallback(() => onClose?.(), [onClose]);

	const inputModalOnSubmit = useCallback(
		() => internalValue && onSubmit?.(internalValue),
		[onSubmit, internalValue],
	);

	return (
		<InputModal
			title="Настроить столбцы"
			onClose={inputModalOnClose}
			onSubmit={inputModalOnSubmit}
		>
			{content}
		</InputModal>
	);
};

declare namespace ColumnSetupModal {
	interface Column {
		id: string;
		label: string;
	}

	type Value = string[];

	interface Props {
		value?: Value;

		columns?: Column[];

		onChange?: Dispatch<Value>;

		onClose?: () => void;
		onSubmit?: (value: Value) => void;
	}
}

export default ColumnSetupModal;
