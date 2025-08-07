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
import { CheckBox, Column, Table, ToggleButton } from "uikit";
import { SortType } from "rsuite-table";
import { clone } from "lodash";
import LightTable from "../../../../../../../../../../components/LightTable";
import TableSettings from "../../../../../../../../../../components/TableSettings";
import { columns, defaultColumnIds } from "./constants";
import TaxiService from "../../../../../../../../../../services/TaxiService";
import Language from "../../../../../../../../../../services/Language";
import useModelSubscribe from "../../../../../../../../../../hooks/useModelSubscribe";
import mapByKey from "../../../../../../../../../../utils/mapByKey";
import Role from "../../../../../../../../../../services/Role";

interface ColumnContext {
	language: Language;

	taxiServiceById: Record<number, TaxiService.Model>;
}

const Columns: Record<string, (context: ColumnContext) => ReactElement> = {
	active: () => (
		<LightTable.Column width={90}>
			<LightTable.HeaderCell verticalAlign="middle">
				Активность
			</LightTable.HeaderCell>
			<LightTable.Cell verticalAlign="middle">
				{(item) => (
					<div onClick={(event) => event.stopPropagation()}>
						<ToggleButton.ToggleButton
							value={item.active}
							onChange={(value) => {
								Role.update({
									...(item as Role.Model),

									active: value,
								});
							}}
						/>
					</div>
				)}
			</LightTable.Cell>
		</LightTable.Column>
	),

	name: () => (
		<LightTable.Column flexGrow={1} sortable>
			<LightTable.HeaderCell verticalAlign="middle">
				Название
			</LightTable.HeaderCell>
			<LightTable.Cell verticalAlign="middle" dataKey="name">
				{(item) => item.name}
			</LightTable.Cell>
		</LightTable.Column>
	),

	assigns: () => (
		<LightTable.Column width={120} sortable>
			<LightTable.HeaderCell verticalAlign="middle">
				Назначение
			</LightTable.HeaderCell>
			<LightTable.Cell verticalAlign="middle" dataKey="fullName">
				{(item) =>
					item.assignableTo === "dispatcher"
						? "Пользователь"
						: "Исполнитель"
				}
			</LightTable.Cell>
		</LightTable.Column>
	),

	taxiServices: ({ language, taxiServiceById }) => (
		<LightTable.Column flexGrow={0.5} sortable>
			<LightTable.HeaderCell verticalAlign="middle">
				Филиалы
			</LightTable.HeaderCell>
			<LightTable.Cell verticalAlign="middle" dataKey="fullName">
				{(item) => (
					<div
						style={{
							textOverflow: "ellipsis",
							overflow: "hidden",
							whiteSpace: "nowrap",
						}}
					>
						{(item.taxiServiceIds as number[])
							.map(
								(taxiServiceId) =>
									taxiServiceById[taxiServiceId]?.settlement[
										language
									] ?? "",
							)
							.filter((taxiServiceName) => taxiServiceName)
							.join(", ")}
					</div>
				)}
			</LightTable.Cell>
		</LightTable.Column>
	),

	createdAt: () => (
		<LightTable.Column width={150} sortable>
			<LightTable.HeaderCell verticalAlign="middle">
				Дата создания
			</LightTable.HeaderCell>
			<LightTable.Cell verticalAlign="middle" dataKey="registeredAt">
				{(rowData) => moment(rowData.createdAt).format("DD.MM.YYYY")}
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
	const taxiServiceData = useModelSubscribe({}, TaxiService);

	const taxiServices = useMemo(
		() => taxiServiceData?.cache ?? [],
		[taxiServiceData?.cache],
	);

	const taxiServiceById = useMemo(
		() => mapByKey(taxiServices, "id"),
		[taxiServices],
	);

	const canLoadMoreRef = useRef(true);
	const tableRef = useRef<Table.Ref | null>(null);

	const tableRowClassName = useCallback(
		(rowData) => {
			if (selected.includes(rowData?.id ?? "")) return "selected";

			if (!rowData?.active) return "not-active";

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
		() => ({ language, taxiServiceById }),
		[language, taxiServiceById],
	);

	return (
		<Column sizes="1fr auto!" maxedWidth maxedHeight>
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
				onSortColumn={(column, type) => onChangeSort({ column, type })}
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
									value ? data.map((item) => item.id) : [],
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

				{columnIds.map((columnId) => Columns[columnId](columnContext))}

				<LightTable.Column width={8}>
					<LightTable.HeaderCell>
						<></>
					</LightTable.HeaderCell>
					<LightTable.Cell />
				</LightTable.Column>
			</LightTable>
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
		language: Language;

		onChangeSelected: Dispatch<number[]>;
		onChangeSort: Dispatch<Sort>;

		onEdit: Dispatch<number>;
		onLoadMore: () => void;
	}
}

export default ModelTable;
