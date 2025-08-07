/* eslint-disable no-shadow */

import React, { Dispatch, FC, useCallback } from "react";

import { Column } from "rsuite-table";
import { CheckBox, theme, ToggleButton } from "uikit";
import { clone, uniq } from "lodash";
import styled from "styled-components";
import Table from "./components/Table";
import HeaderCell from "./components/HeaderCell";
import Root from "./components/Root";
import Cell from "./components/Cell";
import {
	useTypedDispatch,
	useTypedSelector,
} from "../../../../../../../../redux/store";
import updateColor from "../../../../../../../../redux/services/Preferences/Colors/updateColor";
import setColors from "../../../../../../../../redux/actions/Preferences/Colors/setColors";
import returnColors from "../../../../../../../../redux/services/Preferences/Colors/returnColors";
import { VisibleTableColumns } from "../../../../../../../../redux/reducers/TableColumns";

const StyledCell = styled.div`
	color: ${(props: { active: boolean }) =>
		props.active ? theme.colors.primary : "lightgray"} !important;
	${theme.longWord}
`;

const StyledColor = styled.div`
	margin: 0 auto;
	width: 14px;
	height: 14px;
	border-radius: 5px;
	border: 2px solid rgba(100, 112, 121, 0.4);
	background-color: ${(props: { color: string }) => props.color};
`;
const StyledTaxiService = ({ rowData, companies, languageFilter }) => (
	<StyledCell active={rowData.active}>
		{uniq(
			rowData.colorToTaxiServices.map(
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
	languageFilter,
	onEdit,
}) => {
	const [sortColumn, setSortColumn] = React.useState();
	const [sortType, setSortType] = React.useState();
	const [loading, setLoading] = React.useState(false);

	const companies = useTypedSelector(
		(state) => state.ordersPageReducer.companies,
	);

	const dispatch = useTypedDispatch();

	const tableHeight = 700;

	const handleSortColumn = (sortColumn, sortType) => {
		const promise: any = dispatch(
			returnColors({ sortType, sortColumn, limit: data.length }),
		);

		promise.then((result) => {
			setLoading(false);
			dispatch(setColors(result));
		});

		setSortColumn(sortColumn);
		setSortType(sortType);
	};
	const loadMore = () => {
		setLoading(true);
		const promise: any = dispatch(
			returnColors({ offset: data.length, limit: 50 }),
		);

		promise.then((result) => {
			dispatch(setColors([...data, ...result]));
			setLoading(false);
		});
	};

	const handleScroll = (x, y) => {
		const contextHeight = data.length * 44;
		const top = Math.abs(y);
		if (contextHeight - top - tableHeight < 300) {
			loadMore();
		}
	};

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

	const renderColumn = useCallback(
		(column: VisibleTableColumns["colors"][number]) => {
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

				case "active":
					return (
						<Column flexGrow={0.4}>
							<HeaderCell verticalAlign="middle" align="center">
								Активн.
							</HeaderCell>
							<Cell
								handleEdit={(rowData) => onEdit(rowData)}
								style={{
									display: "flex",
									justifyContent: "center",
								}}
							>
								{(rowData) => (
									<ToggleButton.ToggleButton
										value={rowData?.active}
										onChange={(value) => {
											const promise: any = dispatch(
												updateColor({
													...rowData,
													active: value,
												}),
											);
											promise.then((result) => {
												dispatch(
													setColors(
														data.map((item) =>
															item.id ===
															result.id
																? result
																: item,
														),
													),
												);
											});
										}}
									/>
								)}
							</Cell>
						</Column>
					);

				case "colorName":
					return (
						<Column flexGrow={1} sortable>
							<HeaderCell verticalAlign="middle">Цвет</HeaderCell>
							<Cell
								handleEdit={(rowData) => onEdit(rowData)}
								handleClick={(value) => handleSelect(value)}
								dataKey="id"
							>
								{(rowData) => (
									<StyledCell active={rowData.active}>
										{rowData?.name[languageFilter]}
									</StyledCell>
								)}
							</Cell>
						</Column>
					);

				case "assignedColor":
					return (
						<Column flexGrow={1}>
							<HeaderCell verticalAlign="middle" align="center">
								Присвоенный цвет
							</HeaderCell>
							<Cell
								handleEdit={(rowData) => onEdit(rowData)}
								handleClick={(value) => handleSelect(value)}
							>
								{(rowData) => (
									<StyledCell active={rowData.active}>
										<StyledColor
											color={
												rowData?.value
													? `#${rowData?.value.toString(
															16,
													  )}`
													: "0"
											}
										/>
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
										{uniq(
											rowData.colorToTaxiServices.map(
												(service) =>
													companies.items.find(
														(item) =>
															item.id ===
															service.taxiService
																.company.id,
													)?.name[languageFilter],
											),
										).join(", ")}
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
									<StyledTaxiService
										rowData={rowData}
										companies={companies}
										languageFilter={languageFilter}
									/>
								)}
							</Cell>
						</Column>
					);

				default:
					return <></>;
			}
		},
		[
			companies,
			data,
			dispatch,
			handleSelect,
			languageFilter,
			onChangeSelected,
			onEdit,
			selected,
		],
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

				{/* <Column flexGrow={0.5} align="right">
					<HeaderCell verticalAlign="middle"> </HeaderCell>
					<Cell handleEdit={(rowData) => onEdit(rowData)}>
						{(rowData) =>
							!rowData.native ? (
								<Row
									gaps="21px"
									style={{ padding: "0 25px" }}
									justify="right"
								>
									<StyledButton
										onClick={() => {
											onDelete(rowData?.id);
										}}
									>
										<SVGgeneral id="delete" />
									</StyledButton>
									<StyledButton
										onClick={() => onEdit(rowData)}
									>
										<SVGgeneral id="pencil" />
									</StyledButton>
								</Row>
							) : (
								<Row
									gaps="21px"
									style={{ padding: "0 25px" }}
									justify="right"
								></Row>
							)
						}
					</Cell>
				</Column> */}
			</Table>
		</Root>
	);
};

declare namespace Content {
	interface Props {
		columns: VisibleTableColumns["colors"];
		data: any[];
		selected: number[];
		onDelete: (id) => void;
		onEdit: (value) => void;
		languageFilter: string;
		onChangeSelected: Dispatch<number[]>;
	}
}

export default Content;
