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
import { CheckBox, Column, Table } from "uikit";
import { RowDataType, SortType } from "rsuite-table";
import { clone } from "lodash";
import { useTranslation } from "react-i18next";
import Map from "../../../../../../../../../../redux/services/Map";
import LightTable from "../../../../../../../../../../components/LightTable";
import TableSettings from "../../../../../../../../../../components/TableSettings";
import { ColumnID, COLUMNS, defaultColumnIds } from "./constants";
import TaxiService from "../../../../../../../../../../services/TaxiService";
import Language from "../../../../../../../../../../services/Language";
import useModelSubscribe from "../../../../../../../../../../hooks/useModelSubscribe";
import mapByKey from "../../../../../../../../../../utils/mapByKey";
import Role from "../../../../../../../../../../services/Role";

interface ColumnContext {
	language: Language;

	taxiServiceById: Record<number, TaxiService.Model>;
	roleById: Record<number, Role.Model>;
}

const columnProps: Record<ColumnID, Parameters<typeof LightTable.Column>[0]> = {
	id: {
		width: 50,
		sortable: true,
	},
	fullName: {
		flexGrow: 1,
		sortable: true,
	},
	phones: {
		width: 240,
		sortable: true,
	},
	birthday: {
		width: 150,
		sortable: true,
	},
	gender: {
		width: 100,
		sortable: true,
	},
	email: {
		width: 200,
		sortable: true,
	},
	clientGroup: {
		flexGrow: 1,
		sortable: true,
	},
	mainLoyaltyProgram: {
		flexGrow: 1,
		sortable: true,
	},
	additionalLoyaltyProgram: {
		flexGrow: 1,
		sortable: true,
	},
	bonusCard: {
		width: 120,
		sortable: true,
	},
	tariff: {
		width: 150,
		sortable: true,
	},
	defaultCarClass: {
		width: 250,
		sortable: true,
	},
	totalOrderCount: {
		width: 100,
		sortable: true,
	},
	completedOrderCount: {
		width: 100,
		sortable: true,
	},
	orderEstimationCount: {
		width: 100,
		sortable: true,
	},
	canceledOrderCount: {
		width: 100,
		sortable: true,
	},
	canceledOrderCountNoCarFound: {
		width: 100,
		sortable: true,
	},
	balance: {
		width: 100,
		sortable: true,
	},
	bonusBalance: {
		width: 100,
		sortable: true,
	},
	bonusRides: {
		width: 100,
		sortable: true,
	},
	status: {
		width: 140,
		sortable: true,
	},
	notes: {
		flexGrow: 1,
		sortable: true,
	},
};

const ModelTable: FC<ModelTable.Props> = ({
	selected,
	sort,

	loading,
	data,
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	language,

	onChangeSelected,
	onChangeSort,

	onEdit,
	onLoadMore,
}) => {
	const { t } = useTranslation();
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

	const columns = useMemo(
		() =>
			COLUMNS.map((column) => ({
				...column,
				label: t(column.label),
			})),
		[t],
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
											? data.map((item) =>
													Number(item.id),
											  )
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

					{columnIds.map((columnId) => (
						<LightTable.Column
							key={columnId}
							{...columnProps[columnId]}
						>
							<LightTable.HeaderCell verticalAlign="middle">
								{t(
									`tableColumns.customers.clients.${columnId}`,
								)}
							</LightTable.HeaderCell>

							<LightTable.Cell
								verticalAlign="middle"
								dataKey="fullName"
							>
								{(rowData) =>
									(rowData as ModelTable.Props["data"])[
										columnId
									]
								}
							</LightTable.Cell>
						</LightTable.Column>
					))}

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
				onChange={(newColumnIds) => {
					setColumnIds(newColumnIds as typeof columnIds);
				}}
			/>
		</Column>
	);
};

declare namespace ModelTable {
	interface Sort {
		column?: string;
		type?: SortType;
	}

	type TableData = Record<ColumnID, string>[];

	interface Props {
		selected: number[];
		sort: Sort;

		loading: boolean;
		data: TableData;
		language: Map.Language;

		onChangeSelected: Dispatch<number[]>;
		onChangeSort: Dispatch<Sort>;

		onEdit: Dispatch<number>;
		onLoadMore: () => void;
	}
}

export default ModelTable;
