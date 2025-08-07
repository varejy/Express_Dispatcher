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
import Map from "../../../../../../../../../redux/services/Map";
import LightTable from "../../../../../../../../../components/LightTable";
import TableSettings from "../../../../../../../../../components/TableSettings";
import { columns, defaultColumnIds, statusToName } from "./constants";
import TaxiService from "../../../../../../../../../services/TaxiService";
import Language from "../../../../../../../../../services/Language";
import useModelSubscribe from "../../../../../../../../../hooks/useModelSubscribe";
import useModelSubscribe2 from "../../../../../../../../../hooks/useModelSubscribe2";
import mapByKey from "../../../../../../../../../utils/mapByKey";
import Role from "../../../../../../../../../services/Role";

interface ColumnContext {
	language: Language;

	taxiServiceById: Record<number, TaxiService.Model>;
	roleById: Record<number, Role.Model>;
}

const Columns: Record<string, (context: ColumnContext) => ReactElement> = {
	name: () => (
		<LightTable.Column flexGrow={1} sortable fixed>
			<LightTable.HeaderCell>Название</LightTable.HeaderCell>
			<LightTable.Cell dataKey="name">
				{(rowData) =>
					`${rowData.person.lastName} ${rowData.person.firstName} ${rowData.person.fatherName}`.trim()
				}
			</LightTable.Cell>
		</LightTable.Column>
	),
	templateType: () => (
		<LightTable.Column width={300} sortable>
			<LightTable.HeaderCell>Тип шаблона</LightTable.HeaderCell>
			<LightTable.Cell dataKey="alphaName">
				{(rowData) =>
					rowData.additionalFields?.phones?.join(", ") ?? ""
				}
			</LightTable.Cell>
		</LightTable.Column>
	),
	alphaName: () => (
		<LightTable.Column width={300} sortable>
			<LightTable.HeaderCell>Альфа имя</LightTable.HeaderCell>
			<LightTable.Cell dataKey="alphaName">
				{(rowData) =>
					rowData.additionalFields?.phones?.join(", ") ?? ""
				}
			</LightTable.Cell>
		</LightTable.Column>
	),

	status: () => (
		<LightTable.Column width={300} sortable>
			<LightTable.HeaderCell>Статус</LightTable.HeaderCell>
			<LightTable.Cell dataKey="status">
				{(rowData) => rowData.alias}
			</LightTable.Cell>
		</LightTable.Column>
	),

	company: (context) => (
		<LightTable.Column width={300} sortable>
			<LightTable.HeaderCell>Компания / филиал</LightTable.HeaderCell>
			<LightTable.Cell dataKey="company">
				{(rowData) => context.roleById[rowData.roleId]?.name ?? ""}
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

	const roleData = useModelSubscribe2({}, Role);

	const roles = useMemo(() => roleData.models ?? [], [roleData.models]);

	const roleById = useMemo(() => mapByKey(roles, "id"), [roles]);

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
		() => ({ language, taxiServiceById, roleById }),
		[language, roleById, taxiServiceById],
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
