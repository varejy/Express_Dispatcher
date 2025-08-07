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
import { SortType } from "rsuite-table";
import { clone } from "lodash";
import Map from "../../../../../../../../../../redux/services/Map";
import LightTable from "../../../../../../../../../../components/LightTable";
import TableSettings from "../../../../../../../../../../components/TableSettings";
import { columns, defaultColumnIds, statusToName } from "./constants";
import TaxiService from "../../../../../../../../../../services/TaxiService";
import Language from "../../../../../../../../../../services/Language";
import useModelSubscribe from "../../../../../../../../../../hooks/useModelSubscribe";
import mapByKey from "../../../../../../../../../../utils/mapByKey";

interface ColumnContext {
	language: Language;

	taxiServiceById: Record<number, TaxiService.Model>;
}

const Columns: Record<string, (context: ColumnContext) => ReactElement> = {
	fullName: () => (
		<LightTable.Column flexGrow={1} sortable fixed>
			<LightTable.HeaderCell>ФИО</LightTable.HeaderCell>
			<LightTable.Cell dataKey="fullName">
				{(rowData) =>
					`${rowData.person.lastName} ${rowData.person.firstName} ${rowData.person.fatherName}`.trim()
				}
			</LightTable.Cell>
		</LightTable.Column>
	),

	phone: () => (
		<LightTable.Column width={240} sortable>
			<LightTable.HeaderCell>Телефон</LightTable.HeaderCell>
			<LightTable.Cell dataKey="phone">
				{(rowData) =>
					rowData.additionalFields?.phones?.join(", ") ?? ""
				}
			</LightTable.Cell>
		</LightTable.Column>
	),

	alias: () => (
		<LightTable.Column width={200} sortable>
			<LightTable.HeaderCell>Позывной</LightTable.HeaderCell>
			<LightTable.Cell dataKey="alias">
				{(rowData) => rowData.alias}
			</LightTable.Cell>
		</LightTable.Column>
	),

	role: () => (
		<LightTable.Column width={140} sortable>
			<LightTable.HeaderCell>Должность</LightTable.HeaderCell>
			<LightTable.Cell dataKey="role">
				{(rowData) =>
					rowData.roles?.map((role) => role.name).join(", ") ?? ""
				}
			</LightTable.Cell>
		</LightTable.Column>
	),

	status: () => (
		<LightTable.Column width={140} sortable>
			<LightTable.HeaderCell>Статус</LightTable.HeaderCell>
			<LightTable.Cell dataKey="status">
				{(rowData) => statusToName[rowData.status]}
			</LightTable.Cell>
		</LightTable.Column>
	),

	registeredAt: () => (
		<LightTable.Column width={150} sortable>
			<LightTable.HeaderCell>Дата регистрации</LightTable.HeaderCell>
			<LightTable.Cell dataKey="registeredAt">
				{(rowData) => moment(rowData.createdAt).format("DD.MM.YYYY")}
			</LightTable.Cell>
		</LightTable.Column>
	),

	access: (context) => (
		<LightTable.Column flexGrow={1} sortable>
			<LightTable.HeaderCell>Доступ</LightTable.HeaderCell>
			<LightTable.Cell dataKey="taxiService">
				{(rowData) =>
					(rowData.taxiServiceIds as number[])
						.map(
							(taxiServiceId) =>
								context.taxiServiceById[taxiServiceId]
									?.settlement[context.language] ?? "",
						)
						.filter((taxiServiceName) => taxiServiceName)
						.join(", ")
				}
			</LightTable.Cell>
		</LightTable.Column>
	),

	birthAt: () => (
		<LightTable.Column width={150} sortable>
			<LightTable.HeaderCell>Дата рождения</LightTable.HeaderCell>
			<LightTable.Cell dataKey="birthAt">
				{(rowData) => moment(rowData.birthAt).format("DD.MM.YYYY")}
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
	const tableRef = useRef<LightTable.Ref | null>(null);

	const tableRowClassName = useCallback(
		(rowData) => {
			if (selected.includes(rowData?.id ?? "")) return "selected";

			if (rowData?.status !== "active") return "not-active";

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
