import React, { Dispatch, FC, useCallback, useState } from "react";
import { Column } from "rsuite-table";
import { CheckBox } from "uikit";
import TableSettings from "../../../../../../../../../../../../../components/TableSettings";
import HeaderCell from "./components/HeaderCell";
import MyCell from "./components/Cell";
import Root from "./components/Root";
import Table from "./components/Table";

const Content: FC<Content.Props> = ({
	columns,
	data,
	selected,
	defaultColumnsId,
}) => {
	const [columnsId, setColumnsId] = useState(defaultColumnsId);

	const renderColumns = useCallback(
		({ id, label }) => {
			if (!columnsId.includes(id)) return null;

			switch (label) {
				case "checkBox":
					return (
						<Column key={id} width={45}>
							<HeaderCell verticalAlign="middle">
								<CheckBox onChange={() => {}} />
							</HeaderCell>
							<MyCell
								handleEdit={() => {}}
								handleClick={() => {}}
							></MyCell>
						</Column>
					);
				case "Номер":
					return (
						<Column key={id}>
							<HeaderCell verticalAlign="middle">
								{label}
							</HeaderCell>
							<MyCell
								handleEdit={() => {}}
								handleClick={() => {}}
							></MyCell>
						</Column>
					);
				case "Название":
					return (
						<Column key={id}>
							<HeaderCell verticalAlign="middle">
								{label}
							</HeaderCell>
							<MyCell
								handleEdit={() => {}}
								handleClick={() => {}}
							></MyCell>
						</Column>
					);
				case "Сектора":
					return (
						<Column key={id}>
							<HeaderCell verticalAlign="middle">
								{label}
							</HeaderCell>
							<MyCell
								handleEdit={() => {}}
								handleClick={() => {}}
							></MyCell>
						</Column>
					);
				case "Правила":
					return (
						<Column key={id} flexGrow={1}>
							<HeaderCell verticalAlign="middle">
								{label}
							</HeaderCell>
							<MyCell
								handleEdit={() => {}}
								handleClick={() => {}}
							></MyCell>
						</Column>
					);
				default:
					return <></>;
			}
		},
		[columnsId],
	);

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
				{columns.map(renderColumns)}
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
	interface Props {
		columns: { id: string; label: string }[];
		defaultColumnsId: string[];
		data: any[];
		selected: number[];
		onDelete: () => void;
		onChangeSelected: Dispatch<number[]>;
	}
}

export default Content;
