import React, { FC, useCallback, useState } from "react";
import { Column } from "rsuite-table";
import Table from "./components/Table";
import HeaderCell from "./components/HeaderCell";
import Cell from "./components/Cell";
import TableSettings from "../../../../../../../../../../../../../../../../../components/TableSettings";

const Content: FC<Content.Props> = ({
	columns,
	defaultColumnsId,
	data,
	selected,
}) => {
	const [columnsId, setColumnsId] = useState(defaultColumnsId);

	const renderColumns = useCallback(
		({ id, label }) => {
			if (!columnsId.includes(id)) return null;

			switch (label) {
				case "Время с":
					return (
						<Column key={id}>
							<HeaderCell verticalAlign="middle">
								{label}
							</HeaderCell>
							<Cell
								handleEdit={() => {}}
								handleClick={() => {}}
							></Cell>
						</Column>
					);
				case "Время по":
					return (
						<Column key={id}>
							<HeaderCell verticalAlign="middle" width={100}>
								{label}
							</HeaderCell>
							<Cell
								handleEdit={() => {}}
								handleClick={() => {}}
							></Cell>
						</Column>
					);
				case "Радиус от, м.":
					return (
						<Column key={id} width={120}>
							<HeaderCell verticalAlign="middle">
								{label}
							</HeaderCell>
							<Cell
								handleEdit={() => {}}
								handleClick={() => {}}
							></Cell>
						</Column>
					);
				case "Радиус до, м.":
					return (
						<Column key={id} width={120}>
							<HeaderCell verticalAlign="middle">
								{label}
							</HeaderCell>
							<Cell
								handleEdit={() => {}}
								handleClick={() => {}}
							></Cell>
						</Column>
					);
				case "Настройки":
					return (
						<Column key={id} flexGrow={1}>
							<HeaderCell verticalAlign="middle">
								{label}
							</HeaderCell>
							<Cell
								handleEdit={() => {}}
								handleClick={() => {}}
							></Cell>
						</Column>
					);
				default:
					return <></>;
			}
		},
		[columnsId],
	);

	return (
		<>
			<Table
				data={data}
				virtualized
				fillHeight
				shouldUpdateScroll={false}
				rowClassName={(rowData) =>
					rowData && selected.includes(rowData.id) ? "selected" : ""
				}
			>
				{columns.map(renderColumns)}
			</Table>
			<TableSettings
				value={columnsId}
				defaultValue={defaultColumnsId}
				columns={columns}
				onChange={setColumnsId}
			/>
		</>
	);
};

declare namespace Content {
	interface Props {
		columns: { id: string; label: string }[];
		defaultColumnsId: string[];
		data: any[];
		selected: number[];
	}
}

export default Content;
