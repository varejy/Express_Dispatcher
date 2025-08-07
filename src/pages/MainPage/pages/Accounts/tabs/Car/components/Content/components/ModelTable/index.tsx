/* eslint-disable no-shadow */

import moment from "moment";
import React, {
	Dispatch,
	FC,
	ReactElement,
	useCallback,
	useMemo,
	useRef,
	useState,
} from "react";
import { CheckBox, Column } from "uikit";
import { RowDataType, SortType } from "rsuite-table";
import { clone } from "lodash";
import Map from "../../../../../../../../../../redux/services/Map";
import LightTable from "../../../../../../../../../../components/LightTable";
import TableSettings from "../../../../../../../../../../components/TableSettings";
import { columns, defaultColumnIds } from "./constants";
import Language from "../../../../../../../../../../services/Language";
import Car from "../../../../../../../../../../services/Car";

interface ColumnContext {
	language: Language;
}

type CellContent = (rowData: RowDataType, rowIndex?: number) => React.ReactNode;

const Columns: Record<string, (context: ColumnContext) => ReactElement> = {
	parkNumber: () => (
		<LightTable.Column width={160} sortable fixed>
			<LightTable.HeaderCell>Парковый номер</LightTable.HeaderCell>
			<LightTable.Cell dataKey="parkNumber">
				{
					((item: Car.Model) =>
						item.parkNumber) as unknown as CellContent
				}
			</LightTable.Cell>
		</LightTable.Column>
	),

	brand: () => (
		<LightTable.Column width={100} sortable>
			<LightTable.HeaderCell>Марка</LightTable.HeaderCell>
			<LightTable.Cell dataKey="brand">
				{
					((item: Car.Model) =>
						item.model?.brand?.name ?? "") as unknown as CellContent
				}
			</LightTable.Cell>
		</LightTable.Column>
	),

	model: () => (
		<LightTable.Column width={100} sortable>
			<LightTable.HeaderCell>Модель</LightTable.HeaderCell>
			<LightTable.Cell dataKey="model">
				{
					((item: Car.Model) =>
						item.model?.name ?? "") as unknown as CellContent
				}
			</LightTable.Cell>
		</LightTable.Column>
	),

	class: () => (
		<LightTable.Column width={100} sortable>
			<LightTable.HeaderCell>Класс</LightTable.HeaderCell>
			<LightTable.Cell dataKey="class">
				{
					((item: Car.Model) =>
						item.class?.name ?? "") as unknown as CellContent
				}
			</LightTable.Cell>
		</LightTable.Column>
	),

	bodyType: () => (
		<LightTable.Column width={150} sortable>
			<LightTable.HeaderCell>Тип кузова</LightTable.HeaderCell>
			<LightTable.Cell dataKey="bodyType">
				{
					((item: Car.Model) =>
						item.model?.bodyType?.name ??
						"") as unknown as CellContent
				}
			</LightTable.Cell>
		</LightTable.Column>
	),

	registeredAt: () => (
		<LightTable.Column width={150} sortable>
			<LightTable.HeaderCell>Дата регистрации</LightTable.HeaderCell>
			<LightTable.Cell dataKey="registeredAt">
				{
					((item: Car.Model) =>
						moment(item.createdAt).format(
							"DD.MM.YYYY",
						)) as unknown as CellContent
				}
			</LightTable.Cell>
		</LightTable.Column>
	),

	responsibleDispatcher: () => (
		<LightTable.Column flexGrow={1} sortable>
			<LightTable.HeaderCell>
				Ответственный сотрудник
			</LightTable.HeaderCell>
			<LightTable.Cell dataKey="responsibleDispatcher">
				{
					((item: Car.Model) =>
						[
							item.responsibleDispatcher?.person?.lastName ?? "",
							item.responsibleDispatcher?.person?.firstName ?? "",
							item.responsibleDispatcher?.person?.fatherName ??
								"",
						]
							.join(" ")
							.trim()) as unknown as CellContent
				}
			</LightTable.Cell>
		</LightTable.Column>
	),

	company: ({ language }) => (
		<LightTable.Column width={120} sortable>
			<LightTable.HeaderCell>Компания</LightTable.HeaderCell>
			<LightTable.Cell dataKey="company">
				{
					((item: Car.Model) =>
						item.taxiService?.company.name[
							language
						]) as unknown as CellContent
				}
			</LightTable.Cell>
		</LightTable.Column>
	),

	taxiService: ({ language }) => (
		<LightTable.Column width={120} sortable>
			<LightTable.HeaderCell>Филиал</LightTable.HeaderCell>
			<LightTable.Cell dataKey="taxiService">
				{
					((item: Car.Model) =>
						item.taxiService?.settlement[
							language
						]) as unknown as CellContent
				}
			</LightTable.Cell>
		</LightTable.Column>
	),

	color: () => (
		<LightTable.Column width={100} sortable>
			<LightTable.HeaderCell>Цвет</LightTable.HeaderCell>
			<LightTable.Cell dataKey="color">
				{
					((item: Car.Model) =>
						item.color?.name ?? "") as unknown as CellContent
				}
			</LightTable.Cell>
		</LightTable.Column>
	),

	notes: () => (
		<LightTable.Column flexGrow={1}>
			<LightTable.HeaderCell>Заметки</LightTable.HeaderCell>
			<LightTable.Cell dataKey="notes">
				{((item: Car.Model) => item.notes) as unknown as CellContent}
			</LightTable.Cell>
		</LightTable.Column>
	),
};

const ModelTable: FC<ModelTable.Props> = ({
	selected,
	sort,

	loading,
	data,
	language,

	onChangeSelected,
	onChangeSort,

	onEdit,
	onLoadMore,
}) => {
	const canLoadMoreRef = useRef(true);
	const tableRef = useRef<LightTable.Ref | null>(null);

	const tableRowClassName = useCallback(
		(item: Car.Model) => {
			if (selected.includes(item?.id ?? "")) return "selected";

			if (!item?.active) return "not-active";

			return "";
		},
		[selected],
	);

	const tableOnScroll = useMemo(() => {
		canLoadMoreRef.current = true;

		return (x: number, y: number) => {
			if (!canLoadMoreRef.current) return;

			const contextHeight = data.length * 44;
			const top = Math.abs(y);
			const tableContainerHeight =
				tableRef.current?.root.getBoundingClientRect().height ?? 0;

			if (contextHeight - top - tableContainerHeight < 300) {
				onLoadMore();

				canLoadMoreRef.current = false;
			}
		};
	}, [data.length, onLoadMore]);

	const setItemSelection = useCallback(
		(id: number, value: boolean) => {
			if (value) {
				const newSelected = clone(selected);

				newSelected.push(id);

				onChangeSelected(newSelected);
			} else
				onChangeSelected(
					selected.filter((selectedId) => selectedId !== id),
				);
		},
		[onChangeSelected, selected],
	);

	const tableOnRowClick = useCallback(
		(rowData) =>
			setItemSelection(rowData.id, !selected.includes(rowData.id)),
		[selected, setItemSelection],
	);

	const [columnIds, setColumnIds] = useState(defaultColumnIds);

	const columnContext = useMemo<ColumnContext>(
		() => ({ language }),
		[language],
	);

	return (
		<Column sizes="1fr auto!" maxedWidth maxedHeight>
			<div>
				<LightTable
					ref={tableRef}
					fillHeight
					virtualized
					headerHeight={44}
					rowHeight={44}
					sortColumn={sort.column}
					sortType={sort.type}
					loading={loading}
					data={data}
					rowClassName={tableRowClassName}
					onScroll={tableOnScroll}
					onRowClick={tableOnRowClick}
					onRowDoubleClick={onEdit}
					onSortColumn={(column, type) =>
						onChangeSort({ column, type })
					}
				>
					<LightTable.Column width={8}>
						<LightTable.HeaderCell>
							<></>
						</LightTable.HeaderCell>
						<LightTable.Cell />
					</LightTable.Column>

					<LightTable.Column width={36}>
						<LightTable.HeaderCell verticalAlign="middle">
							<CheckBox
								value={
									selected.length === data.length &&
									data.length !== 0
								}
								onChange={(value) =>
									onChangeSelected(
										value
											? data.map((item) => item.id)
											: [],
									)
								}
							/>
						</LightTable.HeaderCell>
						<LightTable.Cell verticalAlign="middle">
							{(rowData) => (
								<CheckBox
									value={selected.includes(rowData.id)}
									onChange={(selected) =>
										setItemSelection(rowData.id, selected)
									}
								/>
							)}
						</LightTable.Cell>
					</LightTable.Column>

					{columnIds.map((columnId) =>
						Columns[columnId](columnContext),
					)}

					<LightTable.Column width={8}>
						<LightTable.HeaderCell>
							<></>
						</LightTable.HeaderCell>
						<LightTable.Cell />
					</LightTable.Column>
				</LightTable>
			</div>

			<TableSettings
				value={columnIds}
				defaultValue={defaultColumnIds}
				columns={columns}
				onChange={setColumnIds}
			/>
		</Column>
	);
};

declare namespace ModelTable {
	interface Sort {
		column?: string;
		type?: SortType;
	}

	interface Props {
		selected: number[];
		sort: Sort;

		loading: boolean;
		data: (unknown & { id: number })[];
		language: Map.Language;

		onChangeSelected: Dispatch<number[]>;
		onChangeSort: Dispatch<Sort>;

		onEdit: Dispatch<number>;
		onLoadMore: () => void;
	}
}

export default ModelTable;
