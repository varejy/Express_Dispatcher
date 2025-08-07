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

/**
Парковый номер (условный позывной)
• Тип транспорта (легковые, грузовые, спецтехника, прицеп…)
• Тип кузова (седан, универсал, минивэн, пикап, цистерна…)
• Марка транспорта (выбор из справочника + возможность добавить в справочник)
• Модель транспорта (выбор из справочника + возможность добавить в справочник)
• Год выпуска
• Цвет (выбор из справочника)
• Количество пассажирских мест
• Грузоподьемность (доработать)
• Гос. номер транспорта
• Класс транспорта (эконом, стандарт, комфорт, бизнес, премиум, кран манипулятор…)
• Техпаспорт (текстовое поле)
• Номер кузова (текстовое поле)
• Страховки (текстовое поле)
• Лицензии (текстовое поле)
• Рация (текстовое поле)
• Фото транспорта / другие файлы (4)
• Заметки (текстовое поле)
• Дата регистрации (добавили в базу)
• Статус (активный / не активный)
• Компания (Экспресс)
• Филиал (Киев)
• Бригада (Зарплата)
• Бригадир (Петрович)
• План по комиссионным (аренда, смена) – ?
• Закрепленные исполнители (создать / выбрать из списка / заменить) (3)
• Рейтинг транспорта + отзывы (5) - ?
• Опции (услуги + разрешения) (2)
 */

const TransportTable: FC<TransportTable.Props> = ({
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
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const prepareName = useCallback((data) => {
		const { name = "", surname = "", fatherName = "" } = data || {};

		const string = `${name || ""} ${surname || ""} ${fatherName || ""}`;
		return string.trim();
	}, []);

	const renderColumn = useCallback(
		(column: VisibleTableColumns["vehicles"][number]) => {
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

				case "parkingNumber":
					return (
						<Column flexGrow={0.6} sortable>
							<HeaderCell verticalAlign="middle">
								Парк. номер
							</HeaderCell>
							<Cell
								handleEdit={(rowData) =>
									rowData.native ? {} : onEdit(rowData)
								}
								handleClick={(value) => handleSelect(value)}
								dataKey="name"
							>
								{(rowData) => (
									<StyledCell active={rowData.model.active}>
										{rowData?.callSign}
									</StyledCell>
								)}
							</Cell>
						</Column>
					);

				case "brand":
					return (
						<Column flexGrow={1} sortable>
							<HeaderCell verticalAlign="middle">
								Марка
							</HeaderCell>
							<Cell
								handleEdit={(rowData) =>
									rowData.native ? {} : onEdit(rowData)
								}
								handleClick={(value) => handleSelect(value)}
								dataKey="brand"
							>
								{(rowData) => (
									<StyledCell active={rowData.model.active}>
										{rowData?.model?.brand?.name}
									</StyledCell>
								)}
							</Cell>
						</Column>
					);

				case "model":
					return (
						<Column flexGrow={0.8} sortable>
							<HeaderCell verticalAlign="middle">
								Модель
							</HeaderCell>
							<Cell
								handleEdit={(rowData) =>
									rowData.native ? {} : onEdit(rowData)
								}
								handleClick={(value) => handleSelect(value)}
								dataKey="name"
							>
								{(rowData) => (
									<StyledCell active={rowData.model.active}>
										{rowData?.model.name}
									</StyledCell>
								)}
							</Cell>
						</Column>
					);

				case "class":
					return (
						<Column flexGrow={0.8} sortable>
							<HeaderCell verticalAlign="middle">
								Класс
							</HeaderCell>
							<Cell
								handleEdit={(rowData) =>
									rowData.native ? {} : onEdit(rowData)
								}
								handleClick={(value) => handleSelect(value)}
								dataKey="manufacturer"
							>
								{(rowData) => (
									<StyledCell active={rowData.model.active}>
										{
											rowData?.carClass?.name[
												languageFilter
											]
										}
									</StyledCell>
								)}
							</Cell>
						</Column>
					);

				case "bodyType":
					return (
						<Column flexGrow={0.6}>
							<HeaderCell verticalAlign="middle">
								Тип кузова
							</HeaderCell>
							<Cell
								handleEdit={(rowData) =>
									rowData.native ? {} : onEdit(rowData)
								}
								handleClick={(value) => handleSelect(value)}
							>
								{(rowData) => (
									<StyledCell active={rowData.model.active}>
										{
											rowData?.model?.bodyType?.name[
												languageFilter
											]
										}
									</StyledCell>
								)}
							</Cell>
						</Column>
					);

				case "registrationDate":
					return (
						<Column flexGrow={0.8}>
							<HeaderCell verticalAlign="middle">
								Дата регистрации
							</HeaderCell>
							<Cell
								handleEdit={(rowData) =>
									rowData.native ? {} : onEdit(rowData)
								}
								handleClick={(value) => handleSelect(value)}
							>
								{(rowData) => (
									<StyledCell active={rowData.model.active}>
										{moment(rowData?.createdAt).format(
											"DD-MM-YYYY",
										)}
									</StyledCell>
								)}
							</Cell>
						</Column>
					);

				case "responsibleEmployee":
					return (
						<Column flexGrow={0.8}>
							<HeaderCell verticalAlign="middle">
								Ответственный сотрудник
							</HeaderCell>
							<Cell
								handleEdit={(rowData) =>
									rowData.native ? {} : onEdit(rowData)
								}
								handleClick={(value) => handleSelect(value)}
							>
								{(rowData) => (
									<StyledCell active={rowData.model.active}>
										{
											rowData?.responsibleDispatcher
												.person.name
										}
									</StyledCell>
								)}
							</Cell>
						</Column>
					);

				case "company":
					return (
						<Column flexGrow={0.8} sortable>
							<HeaderCell verticalAlign="middle">
								Компания
							</HeaderCell>
							<Cell
								handleEdit={(rowData) => onEdit(rowData)}
								handleClick={(value) => handleSelect(value)}
								dataKey="company"
							>
								{(rowData) => (
									<StyledCell active={rowData.status}>
										{
											rowData.taxiService?.company?.name[
												languageFilter
											]
										}
									</StyledCell>
								)}
							</Cell>
						</Column>
					);

				case "branch":
					return (
						<Column flexGrow={0.8} sortable>
							<HeaderCell verticalAlign="middle">
								Филиал
							</HeaderCell>
							<Cell
								handleEdit={(rowData) => onEdit(rowData)}
								handleClick={(value) => handleSelect(value)}
								dataKey="taxiService"
							>
								{(rowData) => (
									<StyledCell active={rowData.status}>
										{
											rowData.taxiService?.settlement[
												languageFilter
											]
										}
									</StyledCell>
								)}
							</Cell>
						</Column>
					);

				case "color":
					return (
						<Column flexGrow={1} sortable>
							<HeaderCell verticalAlign="middle">Цвет</HeaderCell>
							<Cell
								handleEdit={(rowData) =>
									rowData.native ? {} : onEdit(rowData)
								}
								handleClick={(value) => handleSelect(value)}
								dataKey="manufacturer"
							>
								{(rowData) => (
									<StyledCell active={rowData.model.active}>
										{rowData?.color?.name[languageFilter]}
									</StyledCell>
								)}
							</Cell>
						</Column>
					);

				case "notes":
					return (
						<Column flexGrow={1} sortable>
							<HeaderCell verticalAlign="middle">
								Заметки
							</HeaderCell>
							<Cell
								handleEdit={(rowData) =>
									rowData.native ? {} : onEdit(rowData)
								}
								handleClick={(value) => handleSelect(value)}
								dataKey="manufacturer"
							>
								{(rowData) => (
									<StyledCell active={rowData.model.active}>
										{rowData?.notes}
									</StyledCell>
								)}
							</Cell>
						</Column>
					);

				default:
					return <></>;
			}
		},
		[
			data,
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
			</Table>
		</Root>
	);
};

declare namespace TransportTable {
	interface Props {
		columns: VisibleTableColumns["vehicles"];
		data: any[];
		selected: number[];
		onEdit: (value) => void;
		languageFilter: string;
		onChangeSelected: Dispatch<number[]>;
	}
}

export default TransportTable;
