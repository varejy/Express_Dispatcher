/* eslint-disable no-shadow */
import React, { Dispatch, FC, useCallback } from "react";

import { Column } from "rsuite-table";
import { CheckBox, theme } from "uikit";
import { clone, uniq } from "lodash";
import styled from "styled-components";
import moment from "moment";
import Cell from "./components/Cell";
import Table from "./components/Table";
import HeaderCell from "./components/HeaderCell";
import Root from "./components/Root";
import { useTypedDispatch } from "../../../../../../redux/store";
import setServices from "../../../../../../redux/actions/Preferences/Services/setServices";
import returnServices from "../../../../../../redux/services/Preferences/Services/returnServices";
import { VisibleTableColumns } from "../../../../../../redux/reducers/TableColumns";

const StyledCell = styled.div`
	color: ${(props: { active: boolean }) =>
		props.active ? theme.colors.primary : "lightgray"} !important;
	${theme.longWord}
`;

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const StyledTaxiService = ({ rowData, companies, languageFilter }) => (
	<StyledCell active={rowData.active}>
		{uniq(
			rowData.serviceToTaxiServices.map(
				(service) =>
					companies.items
						.find(
							(item) =>
								item.id === service.taxiService.company.id,
						)
						?.taxiServices?.find(
							(item) => item.id === service.taxiService.id,
						)?.settlement[languageFilter],
			),
		).join(", ")}
	</StyledCell>
);

const Content: FC<Content.Props> = ({
	columns,
	data,
	selected,
	onChangeSelected,
	onEdit,
}) => {
	const [sortColumn, setSortColumn] = React.useState();
	const [sortType, setSortType] = React.useState();
	const [loading, setLoading] = React.useState(false);
	const dispatch = useTypedDispatch();

	const tableHeight = 700;

	const handleSortColumn = useCallback(
		(sortColumn, sortType) => {
			const promise: any = dispatch(
				returnServices({ sortType, sortColumn, limit: data.length }),
			);

			promise.then((result) => {
				setLoading(false);
				dispatch(setServices(result));
			});

			setSortColumn(sortColumn);
			setSortType(sortType);
		},
		[data.length, dispatch],
	);
	const loadMore = useCallback(() => {
		setLoading(true);
		const promise: any = dispatch(
			returnServices({ offset: data.length, limit: 50 }),
		);

		promise.then((result) => {
			dispatch(setServices([...data, ...result]));
			setLoading(false);
		});
	}, [data, dispatch]);

	const handleScroll = useCallback(
		(x, y) => {
			const contextHeight = data.length * 44;
			const top = Math.abs(y);
			if (contextHeight - top - tableHeight < 300) {
				loadMore();
			}
		},
		[data.length, loadMore],
	);

	const handleSelect = useCallback(
		(rowData) => {
			const newSelected = clone(selected);

			if (!newSelected.includes(rowData.id)) newSelected.push(rowData.id);
			else if (newSelected.includes(rowData.id))
				newSelected.splice(newSelected.indexOf(rowData.id), 1);

			onChangeSelected(newSelected);
		},
		[onChangeSelected, selected],
	);
	const prepareName = useCallback((data) => {
		const { name = "", surname = "", fatherName = "" } = data || {};

		const string = `${surname || ""} ${name || ""} ${fatherName || ""}`;
		return string.trim();
	}, []);

	const renderColumn = useCallback(
		(column: VisibleTableColumns["executors"][number]) => {
			switch (column) {
				case "checkbox":
					return (
						<Column width={64}>
							<HeaderCell verticalAlign="middle">
								<CheckBox
									value={
										data.length
											? selected.length === data.length
											: false
									}
									onChange={(value) =>
										onChangeSelected(
											value
												? data.map((item) => item.id)
												: [],
										)
									}
								/>
							</HeaderCell>
							<Cell
								handleEdit={(rowData) => onEdit(rowData)}
								handleClick={(value) => handleSelect(value)}
								style={{
									display: "flex",
									justifyContent: "center",
								}}
							>
								{(rowData) => (
									<CheckBox
										value={selected.includes(rowData.id)}
										onChange={() => {
											handleSelect(rowData);
										}}
									/>
								)}
							</Cell>
						</Column>
					);

				case "fullName":
					return (
						<Column flexGrow={1} sortable>
							<HeaderCell verticalAlign="middle">ФИО</HeaderCell>
							<Cell
								handleEdit={(rowData) => onEdit(rowData)}
								handleClick={(value) => handleSelect(value)}
								dataKey="id"
							>
								{(rowData) => (
									<StyledCell active={rowData.active}>
										{prepareName(rowData?.person)}
									</StyledCell>
								)}
							</Cell>
						</Column>
					);

				case "callSign":
					return (
						<Column flexGrow={0.6} sortable>
							<HeaderCell verticalAlign="middle">
								Позывной
							</HeaderCell>
							<Cell
								handleEdit={(rowData) =>
									rowData.native ? {} : onEdit(rowData)
								}
								handleClick={(value) => handleSelect(value)}
								dataKey="name"
							>
								{(rowData) => (
									<StyledCell active={rowData.active}>
										{rowData?.callSign}
									</StyledCell>
								)}
							</Cell>
						</Column>
					);

				case "phone":
					return (
						<Column flexGrow={0.5} sortable>
							<HeaderCell verticalAlign="middle">
								Телефоны
							</HeaderCell>
							<Cell
								handleEdit={(rowData) => onEdit(rowData)}
								handleClick={(value) => handleSelect(value)}
								dataKey="id"
							>
								{(rowData) => (
									<StyledCell active={rowData.active}>
										{rowData?.person?.phones
											? rowData?.person?.phones.find(
													(item) => item.group === 0,
											  )?.number
											: ""}
									</StyledCell>
								)}
							</Cell>
						</Column>
					);

				case "company":
					return (
						<Column flexGrow={1} sortable>
							<HeaderCell verticalAlign="middle">
								Компания
							</HeaderCell>
							<Cell
								handleEdit={(rowData) => onEdit(rowData)}
								handleClick={(value) => handleSelect(value)}
								dataKey="company"
							>
								{(rowData) => (
									<StyledCell active={rowData.active}>
										{rowData.taxiService?.company?.name?.ru}
									</StyledCell>
								)}
							</Cell>
						</Column>
					);

				case "branch":
					return (
						<Column flexGrow={1} sortable>
							<HeaderCell verticalAlign="middle">
								Филиал
							</HeaderCell>
							<Cell
								handleEdit={(rowData) => onEdit(rowData)}
								handleClick={(value) => handleSelect(value)}
								dataKey="taxiService"
							>
								{(rowData) => (
									<StyledCell active={rowData.active}>
										{rowData.taxiService?.settlement?.ru}
									</StyledCell>
								)}
							</Cell>
						</Column>
					);

				case "receiptDate":
					return (
						<Column flexGrow={0.5} sortable>
							<HeaderCell verticalAlign="middle">
								Дата приема
							</HeaderCell>
							<Cell
								handleEdit={(rowData) => onEdit(rowData)}
								handleClick={(value) => handleSelect(value)}
								dataKey="id"
							>
								{(rowData) => (
									<StyledCell active={rowData.active}>
										{moment(rowData?.createdAt).format(
											"DD/MM/YYYY",
										)}
									</StyledCell>
								)}
							</Cell>
						</Column>
					);

				case "responsibleEmployee":
					return (
						<Column flexGrow={0.8} sortable>
							<HeaderCell verticalAlign="middle">
								Ответственный сотрудник
							</HeaderCell>
							<Cell
								handleEdit={(rowData) => onEdit(rowData)}
								handleClick={(value) => handleSelect(value)}
								dataKey="id"
							>
								{(rowData) => (
									<StyledCell active={rowData.active}>
										{
											rowData.responsibleDispatcher
												?.person?.name
										}
									</StyledCell>
								)}
							</Cell>
						</Column>
					);

				case "notes":
					return (
						<Column flexGrow={1.5} sortable>
							<HeaderCell verticalAlign="middle">
								Заметки
							</HeaderCell>
							<Cell
								handleEdit={(rowData) => onEdit(rowData)}
								handleClick={(value) => handleSelect(value)}
								dataKey="id"
							>
								{(rowData) => (
									<StyledCell active={rowData.active}>
										{rowData.notes}
									</StyledCell>
								)}
							</Cell>
						</Column>
					);

				default:
					return <></>;
			}
		},
		[data, handleSelect, onChangeSelected, onEdit, prepareName, selected],
	);

	return (
		<Root sizes="1fr auto!">
			<Table
				data={data}
				virtualized
				headerHeight={44}
				rowHeight={44}
				fillHeight
				// hea
				sortColumn={sortColumn}
				sortType={sortType}
				onSortColumn={handleSortColumn}
				loading={loading}
				onScroll={handleScroll}
				shouldUpdateScroll={false}
				rowClassName={(rowData) =>
					rowData && selected.includes(rowData.id) ? "selected" : ""
				}
			>
				{columns.map((column) => renderColumn(column))}
			</Table>
		</Root>
	);
};

declare namespace Content {
	interface Props {
		columns: VisibleTableColumns["executors"];
		data: any[];
		selected: number[];
		onEdit: (value) => void;
		languageFilter: string;
		onChangeSelected: Dispatch<number[]>;
	}
}

export default Content;
