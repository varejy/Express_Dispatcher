/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable no-param-reassign */
/* eslint-disable no-shadow */

import React, {
	Dispatch,
	Key,
	ReactNode,
	RefAttributes,
	memo,
	useCallback,
	useMemo,
	useState,
} from "react";
import { Column, react } from "uikit";
import { RowDataType } from "rsuite-table";
import moment from "moment";
import InternalController from "./Controller";
import useObjectEditor from "../../hooks/useObjectEditor";
import useTaxiServiceIdsDecoder from "../../hooks/useTaxiServiceIdsDecoder";
import useModelSubscribe from "../../hooks/useModelSubscribe";
import Language from "../../services/Language";
import Header from "./components/Header";
import TableSelect from "../TableSelect";
import Root from "./components/Root";
import LightTable from "../LightTable";
import Car from "../../services/Car";

type CellContent = (rowData: RowDataType) => ReactNode;

const defaultColumnIds = [
	"parkNumber",
	"mark",
	"model",
	"class",
	"bodyType",
	"registeredAt",
	"responsibleDispatcher",
	"company",
	"taxiService",
	"color",
	"note",
];

const CarSelectTab = memo(
	react.withController<CarSelectTab.PropsBase, CarSelectTab.Controller>(
		({
			value,
			disabled,
			visible,
			language,
			allowedTaxiServiceIds,
			onChange,
		}) => {
			const valueEditor = useObjectEditor(value, onChange);

			const [filters, setFilters] = useState<Header.Filters.Value>({
				companyIds: ["all"],
				taxiServiceIds: ["all"],
				language,
				search: "",
			});

			const decodeTaxiServiceIds = useTaxiServiceIdsDecoder();

			const [sort, setSort] = useState<TableSelect.Sort>({});
			const [columIds, setColumnIds] =
				useState<string[]>(defaultColumnIds);

			const modelSubscriptionOptions =
				useMemo<Car.SubscribeOptions>(() => {
					const result: Car.SubscribeOptions = {
						taxiServiceIds: decodeTaxiServiceIds(
							filters.companyIds,
							filters.taxiServiceIds,
						),
						language: filters.language,
						query: filters.search,
					};

					if (sort.column && sort.type)
						result.order = {
							[sort.column as keyof Car.SubscribeOptions["order"]]:
								sort.type,
						};

					return result;
				}, [
					decodeTaxiServiceIds,
					filters.companyIds,
					filters.language,
					filters.search,
					filters.taxiServiceIds,
					sort.column,
					sort.type,
				]);

			const data = useModelSubscribe(modelSubscriptionOptions, Car);

			const items = useMemo(() => data?.cache ?? [], [data?.cache]);

			const tableSelectValue = valueEditor.useGetter("carIds");
			const tableSelectOnChange = valueEditor.useSetter("carIds");

			const tableSelectOptions = useMemo(
				() => items.map((item) => ({ key: item.id, ...item })),
				[items],
			);

			const tableSelectIsOptionActive = useCallback(
				(option: TableSelect.Option<Car.Model>) => option.active,
				[],
			);

			const tableSelectColumns = useMemo<TableSelect.Column[]>(
				() => [
					{
						id: "parkNumber",
						name: "Парковый номер",
						render: () => (
							<LightTable.Column width={120} sortable>
								<LightTable.HeaderCell verticalAlign="middle">
									Парковый номер
								</LightTable.HeaderCell>
								<LightTable.Cell
									verticalAlign="middle"
									dataKey="callSign"
								>
									{
										((item: Car.Model) =>
											item.parkNumber) as CellContent
									}
								</LightTable.Cell>
							</LightTable.Column>
						),
					},
					{
						id: "mark",
						name: "Марка",
						render: () => (
							<LightTable.Column width={80}>
								<LightTable.HeaderCell verticalAlign="middle">
									Марка
								</LightTable.HeaderCell>
								<LightTable.Cell verticalAlign="middle">
									{
										((item: Car.Model) =>
											item.model?.brand?.name ??
											"") as CellContent
									}
								</LightTable.Cell>
							</LightTable.Column>
						),
					},
					{
						id: "model",
						name: "Модель",
						render: () => (
							<LightTable.Column width={80}>
								<LightTable.HeaderCell verticalAlign="middle">
									Модель
								</LightTable.HeaderCell>
								<LightTable.Cell verticalAlign="middle">
									{
										((item: Car.Model) =>
											item.model?.name ??
											"") as CellContent
									}
								</LightTable.Cell>
							</LightTable.Column>
						),
					},
					{
						id: "class",
						name: "Класс",
						render: () => (
							<LightTable.Column width={80} sortable>
								<LightTable.HeaderCell verticalAlign="middle">
									Класс
								</LightTable.HeaderCell>
								<LightTable.Cell verticalAlign="middle">
									{
										((item: Car.Model) =>
											item.class?.name ??
											"") as CellContent
									}
								</LightTable.Cell>
							</LightTable.Column>
						),
					},
					{
						id: "bodyType",
						name: "Тип кузова",
						render: () => (
							<LightTable.Column width={100}>
								<LightTable.HeaderCell verticalAlign="middle">
									Тип кузова
								</LightTable.HeaderCell>
								<LightTable.Cell verticalAlign="middle">
									{
										((item: Car.Model) =>
											item.model?.bodyType.name ??
											"") as CellContent
									}
								</LightTable.Cell>
							</LightTable.Column>
						),
					},
					{
						id: "registeredAt",
						name: "Дата регистрации",
						render: () => (
							<LightTable.Column width={120}>
								<LightTable.HeaderCell verticalAlign="middle">
									Дата регистрации
								</LightTable.HeaderCell>
								<LightTable.Cell verticalAlign="middle">
									{
										((item: Car.Model) =>
											moment(item.createdAt).format(
												"DD-MM-yyyy",
											)) as CellContent
									}
								</LightTable.Cell>
							</LightTable.Column>
						),
					},
					{
						id: "responsibleDispatcher",
						name: "Ответственный сотрудник",
						render: () => (
							<LightTable.Column width={180}>
								<LightTable.HeaderCell verticalAlign="middle">
									Ответственный сотрудник
								</LightTable.HeaderCell>
								<LightTable.Cell verticalAlign="middle">
									{
										((item: Car.Model) =>
											`${
												item.responsibleDispatcher
													?.person?.lastName ?? ""
											} ${
												item.responsibleDispatcher
													?.person?.firstName ?? ""
											} ${
												item.responsibleDispatcher
													?.person?.fatherName ?? ""
											}`.trim()) as CellContent
									}
								</LightTable.Cell>
							</LightTable.Column>
						),
					},
					{
						id: "company",
						name: "Компания",
						render: () => (
							<LightTable.Column width={100} sortable>
								<LightTable.HeaderCell verticalAlign="middle">
									Компания
								</LightTable.HeaderCell>
								<LightTable.Cell
									verticalAlign="middle"
									dataKey="company"
								>
									{
										((item: Car.Model) =>
											item.taxiService?.company.name[
												filters.language
											] ?? "") as CellContent
									}
								</LightTable.Cell>
							</LightTable.Column>
						),
					},
					{
						id: "taxiService",
						name: "Филиал",
						render: () => (
							<LightTable.Column width={100} sortable>
								<LightTable.HeaderCell verticalAlign="middle">
									Филиал
								</LightTable.HeaderCell>
								<LightTable.Cell
									verticalAlign="middle"
									dataKey="taxiService"
								>
									{
										((item: Car.Model) =>
											item.taxiService?.settlement[
												filters.language
											] ?? "") as CellContent
									}
								</LightTable.Cell>
							</LightTable.Column>
						),
					},
					{
						id: "color",
						name: "Цвет",
						render: () => (
							<LightTable.Column width={80}>
								<LightTable.HeaderCell verticalAlign="middle">
									Цвет
								</LightTable.HeaderCell>
								<LightTable.Cell verticalAlign="middle">
									{
										((item: Car.Model) =>
											item.color?.name ??
											"") as CellContent
									}
								</LightTable.Cell>
							</LightTable.Column>
						),
					},
					{
						id: "note",
						name: "Заметки",
						render: () => (
							<LightTable.Column flexGrow={1}>
								<LightTable.HeaderCell verticalAlign="middle">
									Заметки
								</LightTable.HeaderCell>
								<LightTable.Cell verticalAlign="middle">
									{
										((item: Car.Model) =>
											item.notes) as CellContent
									}
								</LightTable.Cell>
							</LightTable.Column>
						),
					},
				],
				[filters.language],
			);

			return (
				<Root hasPaddings={false} visible={visible}>
					<Column sizes="auto! 1fr" maxedWidth maxedHeight>
						<Header
							filters={filters}
							allowedTaxiServiceIds={allowedTaxiServiceIds}
							onChangeFilters={setFilters}
						/>
						<TableSelect
							value={tableSelectValue}
							sort={sort}
							columnIds={columIds}
							disabled={disabled}
							options={tableSelectOptions}
							defaultColumnIds={defaultColumnIds}
							isOptionActive={tableSelectIsOptionActive}
							Columns={tableSelectColumns}
							onChange={
								tableSelectOnChange as (value: Key[]) => void
							}
							onChangeSort={setSort}
							onChangeColumnIds={setColumnIds}
						/>
					</Column>
				</Root>
			);
		},
		InternalController,
	),
);

declare namespace CarSelectTab {
	type Ref = InternalController | null;

	type Controller = InternalController;

	interface Value {
		carIds: number[];
	}

	interface PropsBase {
		value: Value;

		disabled: boolean;
		visible: boolean;
		language: Language;
		allowedTaxiServiceIds: number[];

		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default CarSelectTab;
