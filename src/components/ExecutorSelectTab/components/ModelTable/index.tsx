/* eslint-disable no-shadow */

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
import { SortType } from "rsuite-table";
import { UseTranslationResponse, useTranslation } from "react-i18next";
import { clone } from "lodash";
import { columns, defaultColumnIds } from "./constants";
import Header from "./components/Header";
import Language from "../../../../services/Language";
import Company from "../../../../services/Company";
import TaxiService from "../../../../services/TaxiService";
import LightTable from "../../../LightTable";
import useModelSubscribe from "../../../../hooks/useModelSubscribe";
import mapByKey from "../../../../utils/mapByKey";
import TableSettings from "../../../TableSettings";
import Executor from "../../../../services/Executor";

interface ColumnContext {
	language: Language;

	companyById: Record<number, Company.Model>;
	taxiServiceById: Record<number, TaxiService.Model>;

	t: UseTranslationResponse<"translation", undefined>[0];
}

const Columns: Record<string, (context: ColumnContext) => ReactElement> = {
	fullName: () => (
		<LightTable.Column flexGrow={1} sortable>
			<LightTable.HeaderCell verticalAlign="middle">
				ФИО
			</LightTable.HeaderCell>
			<LightTable.Cell verticalAlign="middle" dataKey="fullName">
				{(item) =>
					`${item.person.lastName ?? ""} ${
						item.person.firstName ?? ""
					} ${item.person.fatherName ?? ""}`.trim()
				}
			</LightTable.Cell>
		</LightTable.Column>
	),

	roles: () => (
		<LightTable.Column width={140} sortable>
			<LightTable.HeaderCell>Должности</LightTable.HeaderCell>
			<LightTable.Cell dataKey="roles">
				{(rowData) =>
					rowData.roles?.map((role) => role.name).join(", ") ?? ""
				}
			</LightTable.Cell>
		</LightTable.Column>
	),

	alias: () => (
		<LightTable.Column width={200} sortable>
			<LightTable.HeaderCell verticalAlign="middle">
				Позывной
			</LightTable.HeaderCell>
			<LightTable.Cell verticalAlign="middle" dataKey="alias">
				{(item) => item.alias}
			</LightTable.Cell>
		</LightTable.Column>
	),

	access: ({ language, companyById, taxiServiceById }) => (
		<LightTable.Column flexGrow={1} sortable>
			<LightTable.HeaderCell verticalAlign="middle">
				Филиал
			</LightTable.HeaderCell>
			<LightTable.Cell verticalAlign="middle" dataKey="taxiService">
				{(item) => {
					const { taxiServiceId } = item;
					const companyId =
						taxiServiceById[taxiServiceId]?.company.id;

					const companyName = companyId
						? companyById[companyId]?.name[language] ?? ""
						: "";
					const taxiServiceName =
						taxiServiceById[taxiServiceId]?.settlement[language] ??
						"";

					return (
						<div
							style={{
								textOverflow: "ellipsis",
								overflow: "hidden",
								whiteSpace: "nowrap",
							}}
						>
							{companyName && taxiServiceName
								? `${companyName}, ${taxiServiceName}`
								: ""}
						</div>
					);
				}}
			</LightTable.Cell>
		</LightTable.Column>
	),
};

const ModelTable: FC<ModelTable.Props> = ({
	filters,
	selected,
	sort,

	disabled,
	loading,
	data,
	language,
	allowedTaxiServiceIds,

	onChangeFilters,
	onChangeSelected,
	onChangeSort,

	onLoadMore,
}) => {
	const [t] = useTranslation();

	const canLoadMoreRef = useRef(true);
	const tableRef = useRef<Table.Ref | null>(null);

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

	const tableRowClassName = useCallback((item) => {
		if (!item?.active) return "not-active";

		return "";
	}, []);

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

	const [columnIds, setColumnIds] = useState(defaultColumnIds);

	const companyData = useModelSubscribe({}, Company);

	const companies = useMemo(
		() => companyData?.cache ?? [],
		[companyData?.cache],
	);

	const companyById = useMemo(() => mapByKey(companies, "id"), [companies]);

	const taxiServiceData = useModelSubscribe({}, TaxiService);

	const taxiServices = useMemo(
		() => taxiServiceData?.cache ?? [],
		[taxiServiceData?.cache],
	);

	const taxiServiceById = useMemo(
		() => mapByKey(taxiServices, "id"),
		[taxiServices],
	);

	const columnContext = useMemo<ColumnContext>(
		() => ({ language, companyById, taxiServiceById, t }),
		[companyById, language, t, taxiServiceById],
	);

	return (
		<Column sizes="auto! 1fr auto!" maxedWidth maxedHeight>
			<Header
				filters={filters}
				allowedTaxiServiceIds={allowedTaxiServiceIds}
				onChangeFilters={onChangeFilters}
			/>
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
									!!data.length &&
									data.every((item) =>
										selected.includes(item.id),
									)
								}
								disabled={disabled}
								onChange={(value) =>
									onChangeSelected(
										value
											? selected.concat(
													data
														.filter(
															(item) =>
																!selected.includes(
																	item.id,
																),
														)
														.map((item) => item.id),
											  )
											: selected.filter(
													(id) =>
														!data.find(
															(item) =>
																item.id === id,
														),
											  ),
									)
								}
							/>
						</LightTable.HeaderCell>
						<LightTable.Cell verticalAlign="middle">
							{(item) => (
								<CheckBox
									value={selected.includes(item.id)}
									disabled={disabled}
									onChange={(selected) =>
										setItemSelection(item.id, selected)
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
		filters: Header.Filters.Value;
		selected: number[];
		sort: Sort;

		disabled: boolean;
		loading: boolean;
		data: Executor.Model[];
		language: Language;
		allowedTaxiServiceIds: number[];

		onChangeFilters: Dispatch<Header.Filters.Value>;
		onChangeSelected: Dispatch<number[]>;
		onChangeSort: Dispatch<Sort>;

		onLoadMore: () => void;
	}
}

export default ModelTable;
