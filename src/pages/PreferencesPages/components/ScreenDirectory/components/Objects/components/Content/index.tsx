/* eslint-disable no-shadow */
/* eslint-disable no-param-reassign */
/* eslint-disable no-bitwise */
import React, { Dispatch, FC, useMemo, useRef } from "react";

import { SortType } from "rsuite-table";
import { clone } from "lodash";
import { useTranslation } from "react-i18next";
import Root from "./components/Root";
import Map from "../../../../../../../../redux/services/Map";
import "rsuite/dist/rsuite.min.css";
import { Language } from "../../../../../../../../assets/languages/langs";
import useModelSubscribe from "../../../../../../../../hooks/useModelSubscribe";
import TaxiService from "../../../../../../../../services/TaxiService";
import ObjectTable from "./components/ObjectTable";
import ObjectGroupTable from "./components/ObjectGroupTable";
import Company from "../../../../../../../../services/Company";
import {
	useTypedDispatch,
	useTypedSelector,
} from "../../../../../../../../redux/store";
import TableSettings from "../../../../../../../../components/TableSettings";
import tableColumns, {
	defaultTableColumns,
	defaultVisibleTableColumns,
} from "../../../../../../../../redux/reducers/TableColumns";

const Content: FC<Content.Props> = ({
	type,

	loading,
	language,
	data,
	selected,
	sort,

	onChangeSelected,
	onChangeSort,

	onEdit,
	onLoadMore,
}) => {
	const { t } = useTranslation();

	const companies = useModelSubscribe({}, Company)?.cache;
	const taxiServices = useModelSubscribe({}, TaxiService)?.cache;

	const dispatch = useTypedDispatch();
	const objectColumns = useTypedSelector(
		(state) => state.tableColumns.visible.objects,
	);
	const objectGroupColumns = useTypedSelector(
		(state) => state.tableColumns.visible.objectGroups,
	);

	const canLoadMoreRef = useRef(true);
	const tableContainerRef = useRef<HTMLDivElement | null>(null);

	const tableOnScroll = useMemo(() => {
		canLoadMoreRef.current = true;

		return (x: number, y: number) => {
			if (!canLoadMoreRef.current) return;

			const contextHeight = data.length * 44;
			const top = Math.abs(y);
			const tableContainerHeight =
				tableContainerRef.current?.getBoundingClientRect().height ?? 0;

			if (contextHeight - top - tableContainerHeight < 300) {
				onLoadMore();

				canLoadMoreRef.current = false;
			}
		};
	}, [data.length, onLoadMore]);

	const tableModeProps = useMemo(
		() => ({
			selected,
			language,
			taxiServices,
			companies,
			onChangeSelected,
		}),
		[companies, language, onChangeSelected, selected, taxiServices],
	);

	const tableProps = useMemo(
		() => ({
			loading,
			data,
			headerHeight: 44,
			rowHeight: 44,
			fillHeight: true,
			virtualized: true,
			sortColumn: sort.column,
			sortType: sort.type,
			onSortColumn: (column, type) => onChangeSort({ column, type }),
			onRowClick: (rowData) => {
				const newSelected = clone(selected);

				if (!newSelected.includes(rowData.id))
					newSelected.push(rowData.id);
				else if (newSelected.includes(rowData.id))
					newSelected.splice(newSelected.indexOf(rowData.id), 1);

				onChangeSelected(newSelected);
			},
			onRowDoubleClick: (rowData) => {
				onEdit(rowData.id);
			},
			onScroll: tableOnScroll,
			rowClassName: (rowData) =>
				[
					rowData && selected.includes(rowData.id) ? "selected" : "",
					rowData && rowData.status ? "" : "not-active",
				].join(" "),
			shouldUpdateScroll: false,
		}),
		[
			data,
			loading,
			onChangeSelected,
			onChangeSort,
			onEdit,
			selected,
			sort.column,
			sort.type,
			tableOnScroll,
		],
	);

	return (
		<Root sizes="1fr auto!">
			<div ref={tableContainerRef}>
				{type === "objects" ? (
					<ObjectTable
						columns={objectColumns}
						{...tableProps}
						{...tableModeProps}
						data={data}
					/>
				) : (
					<ObjectGroupTable
						columns={objectGroupColumns}
						{...tableProps}
						{...tableModeProps}
						data={data}
					/>
				)}
			</div>

			<TableSettings
				value={type === "objects" ? objectColumns : objectGroupColumns}
				columns={useMemo(
					() =>
						type === "objects"
							? defaultTableColumns.objects.map((column) => ({
									...column,
									label: t(column.label),
							  }))
							: defaultTableColumns.objectGroups.map(
									(column) => ({
										...column,
										label: t(column.label),
									}),
							  ),
					[type, t],
				)}
				defaultValue={
					type === "objects"
						? defaultVisibleTableColumns.objects
						: defaultVisibleTableColumns.objectGroups
				}
				onChange={(newColumns) => {
					dispatch(
						tableColumns.actions.setVisibleColumns({
							table:
								type === "objects" ? "objects" : "objectGroups",
							columns:
								type === "objects"
									? (newColumns as typeof objectColumns)
									: (newColumns as typeof objectGroupColumns),
						}),
					);
				}}
			/>
		</Root>
	);
};

declare namespace Content {
	interface Sort {
		column?: string;
		type?: SortType;
	}

	interface PropsBase {
		loading: boolean;
		language: Language;
		selected: number[];
		sort: Sort;

		onChangeSelected: Dispatch<number[]>;
		onChangeSort: Dispatch<Sort>;

		onEdit: Dispatch<number>;
		onLoadMore: () => void;
	}

	interface ObjectProps extends PropsBase {
		type: "objects";

		data: Map.LocalObject[];
	}

	interface ObjectGroupProps extends PropsBase {
		type: "object-groups";

		data: Map.LocalObjectGroup[];
	}

	type Props = ObjectProps | ObjectGroupProps;
}

export default Content;
