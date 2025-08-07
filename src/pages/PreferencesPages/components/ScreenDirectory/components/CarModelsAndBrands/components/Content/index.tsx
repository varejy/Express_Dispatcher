/* eslint-disable no-shadow */

import React, { Dispatch, FC, useCallback } from "react";
import { Column as TableColumn } from "rsuite-table";
import { CheckBox, Column, Flex, theme, ToggleButton } from "uikit";
import { clone } from "lodash";
import styled from "styled-components";
import Cell from "./components/Cell";
import Table from "./components/Table";
import HeaderCell from "./components/HeaderCell";
import { useTypedSelector } from "../../../../../../../../redux/store";
import CarModel from "../../../../../../../../services/CarModel";
import TableSortMethod from "../../../../../../../../types/SortMethod";
import useScrollLoader from "../../../../../../../../hooks/useScrollLoader";

interface StyledCellProps {
	active?: boolean;
}

const StyledCell = styled.div<StyledCellProps>`
	color: ${({ active }) =>
		active ? theme.colors.primary : "lightgray"} !important;
	${theme.longWord}
`;

const tableHeight = 700;

declare namespace Content {
	type SortMethod = TableSortMethod<
		keyof Pick<CarModel.Model, "name" | "bodyType">
	>;
	export interface Props {
		disabled: boolean;
		cars: CarModel.Model[];

		selected: number[];
		onChangeSelected: Dispatch<number[]>;

		sort: SortMethod;
		onSortChange: (value: SortMethod) => void;

		loading: boolean;
		loadMore: () => void;

		toggleModel: (id: number, active: boolean) => void;
		onEdit: (value) => void;
		// onDelete: (id) => void;
	}
}

const Content: FC<Content.Props> = ({
	disabled,
	cars,

	selected,
	onChangeSelected,

	sort,
	onSortChange,

	loading,
	loadMore,

	toggleModel,
	onEdit,
	// onDelete,
}) => {
	const lastRowRef = useScrollLoader(loadMore);

	const handleSelect = useCallback(
		(rowData) => {
			if (!rowData.native) {
				const newSelected = clone(selected);

				if (newSelected.includes(rowData.id)) {
					newSelected.splice(newSelected.indexOf(rowData.id), 1);
				} else {
					newSelected.push(rowData.id);
				}

				onChangeSelected(newSelected);
			}
		},
		[onChangeSelected, selected],
	);

	return (
		<div>
			<Table<CarModel.Model, any>
				data={cars}
				virtualized
				headerHeight={44}
				rowHeight={44}
				fillHeight
				// hea
				sortColumn={sort.column}
				sortType={sort.type}
				onSortColumn={(column, type) => {
					onSortChange({
						column: column as typeof sort.column,
						type,
					});
				}}
				loading={loading}
				shouldUpdateScroll={false}
				rowClassName={(rowData) =>
					rowData && selected.includes(rowData.id) ? "selected" : ""
				}
			>
				{cars.some((car) => !car.native) && (
					<TableColumn width={64}>
						<HeaderCell verticalAlign="middle">
							<CheckBox
								value={
									cars.length
										? selected.length ===
										  cars.filter((item) => !item.native)
												.length
										: false
								}
								onChange={(value) =>
									onChangeSelected(
										value
											? cars
													.filter(
														(item) => !item.native,
													)
													.map((item) => item.id)
											: [],
									)
								}
							/>
						</HeaderCell>
						<Cell
							handleEdit={(rowData) => {
								if (rowData.native) onEdit(rowData);
							}}
							handleClick={(value) => handleSelect(value)}
							style={{
								display: "flex",
								justifyContent: "center",
							}}
						>
							{(rowData) =>
								!rowData.native && (
									<CheckBox
										value={selected.includes(rowData.id)}
										onChange={() => {
											handleSelect(rowData);
										}}
									/>
								)
							}
						</Cell>
					</TableColumn>
				)}

				<TableColumn width={100}>
					<HeaderCell verticalAlign="middle" align="center">
						Активн.
					</HeaderCell>
					<Cell
						style={{ display: "flex", justifyContent: "center" }}
						handleEdit={(rowData) =>
							rowData.native ? {} : onEdit(rowData)
						}
					>
						{(rowData, index) => (
							<Column
								ref={
									index === cars.length - 1
										? lastRowRef
										: null
								}
								maxedHeight
								justify="center"
							>
								<ToggleButton.ToggleButton
									displayDisabled={disabled}
									key={rowData.id}
									value={rowData?.active}
									onChange={(value) => {
										console.log({ value });

										toggleModel(rowData.id, value);
									}}
								/>
							</Column>
						)}
					</Cell>
				</TableColumn>

				<TableColumn flexGrow={1} sortable>
					<HeaderCell verticalAlign="middle">Модель</HeaderCell>
					<Cell
						handleEdit={(rowData) => {
							if (rowData.native) onEdit(rowData);
						}}
						handleClick={(value) => handleSelect(value)}
						dataKey="name"
					>
						{(rowData) => (
							<StyledCell active={rowData.active && !disabled}>
								{rowData?.name}
							</StyledCell>
						)}
					</Cell>
				</TableColumn>

				<TableColumn flexGrow={1} sortable>
					<HeaderCell verticalAlign="middle">Тип кузова</HeaderCell>
					<Cell
						handleEdit={(rowData) => {
							if (rowData.native) onEdit(rowData);
						}}
						handleClick={(value) => handleSelect(value)}
						dataKey="bodyType"
					>
						{(rowData) => (
							<StyledCell active={rowData.active && !disabled}>
								{rowData?.bodyType?.name}
							</StyledCell>
						)}
					</Cell>
				</TableColumn>
			</Table>
		</div>
	);
};

export default Content;
