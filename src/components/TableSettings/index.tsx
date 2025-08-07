import React, { Dispatch, FC, useCallback, useState } from "react";
import { clone } from "lodash";
import Button from "./components/Button";
import Root from "./components/Root";
import ColumnSetupModal from "../ColumnSetupModal";

const TableSettings: FC<TableSettings.Props> = ({
	value,

	defaultValue,
	columns,

	onChange,
}) => {
	const [showColumnModal, setShowColumnModal] = useState(false);

	const resetButtonOnClick = useCallback(
		() => defaultValue && onChange?.(clone(defaultValue)),
		[defaultValue, onChange],
	);
	const editButtonOnClick = useCallback(() => setShowColumnModal(true), []);

	const columnSetupModalOnClose = useCallback(
		() => setShowColumnModal(false),
		[],
	);

	const columnSetupModalOnSubmit = useCallback(
		(columnSetupModalValue: ColumnSetupModal.Value) => {
			console.log("submit", columnSetupModalValue);

			onChange?.(columnSetupModalValue);

			setShowColumnModal(false);
		},
		[onChange],
	);

	return (
		<>
			<Root align="center" gaps="16px">
				<Button
					icon="reset"
					label="Сброс"
					onClick={resetButtonOnClick}
				/>
				<Button
					icon="table-edit"
					label="Столбцы"
					onClick={editButtonOnClick}
				/>
			</Root>
			{showColumnModal && (
				<ColumnSetupModal
					columns={columns}
					value={value}
					onClose={columnSetupModalOnClose}
					onSubmit={columnSetupModalOnSubmit}
				/>
			)}
		</>
	);
};

declare namespace TableSettings {
	type Column = ColumnSetupModal.Column;
	type Value = ColumnSetupModal.Value;

	interface Props {
		value?: Value;

		defaultValue?: Value;
		columns?: Column[];

		onChange?: Dispatch<Value>;
	}
}

export default TableSettings;
