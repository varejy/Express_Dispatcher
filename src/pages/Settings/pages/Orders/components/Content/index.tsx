import React, { Dispatch, FC, useState } from "react";
import { Column } from "rsuite-table";
import TableSettings from "../../../../../../components/TableSettings";
import Cell from "./components/Cell";
import HeaderCell from "./components/HeaderCell";
import Root from "./components/Root";
import Table from "./components/Table";
import { columns, defaultColumnsId } from "./constants";

const Content: FC<Content.Props> = ({ data, selected }) => {
	const [columnsId, setColumnsId] = useState(defaultColumnsId);

	const renderColumns = columnsId.map((columnId) => {
		const column = columns.find((col) => col.id === columnId);
		if (!column) return null;

		return (
			<Column
				key={columnId}
				flexGrow={columnId === "companyOrBranch" ? 1 : 0}
				width={150}
			>
				<HeaderCell verticalAlign="middle">{column.label}</HeaderCell>
				<Cell handleEdit={() => {}} handleClick={() => {}}></Cell>
			</Column>
		);
	});

	return (
		<Root sizes="1fr auto!">
			<Table
				data={data}
				virtualized
				headerHeight={44}
				rowHeight={44}
				fillHeight
				shouldUpdateScroll={false}
				rowClassName={(rowData) =>
					rowData && selected.includes(rowData.id) ? "selected" : ""
				}
			>
				{renderColumns}
			</Table>
			<TableSettings
				value={columnsId}
				defaultValue={defaultColumnsId}
				columns={columns}
				onChange={setColumnsId}
			/>
		</Root>
	);
};

declare namespace Content {
	type ColumnType = { id: string; label: string };
	interface Props {
		data: any[];
		selected: number[];
		onDelete: () => void;
		onChangeSelected: Dispatch<number[]>;
	}
}

export default Content;
