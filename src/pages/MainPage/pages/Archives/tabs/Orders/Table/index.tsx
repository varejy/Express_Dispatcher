/* eslint-disable no-nested-ternary */
import React, {
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import styled from "styled-components";
import { Button } from "semantic-ui-react";
import { Column, HR, Row } from "uikit";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { toNumber } from "lodash";
import { useDebouncedCallback } from "use-debounce/lib";
import Table, {
	useFormattedOrders,
} from "../../../../../../../components/Table/Table";
import "../../../../../../../components/OrderPageWidgets/Table/styles.css";
import ColumnSetupBlock from "../../../../../../../components/OrderPageWidgets/Table/ColumnSetupModal";
import { SVGgeneral } from "../../../../../../../utils/generalSprite";
import {
	Accessor,
	TableColumn,
	defaultColumns,
} from "../../../../../../../components/Table/columns";
import {
	useTypedDispatch,
	useTypedSelector,
} from "../../../../../../../redux/store";
import archiveOrders from "../../../../../../../redux/reducers/Archives/Orders";
import InfoModal from "./InfoModal";
import { getArchiveChunkOrders } from "../../../../../../../redux/services/Order/getArchiveChunkOrders";
import tableColumns, {
	VisibleTableColumns,
	defaultTableColumns,
	defaultVisibleTableColumns,
} from "../../../../../../../redux/reducers/TableColumns";
import TableSettings from "../../../../../../../components/TableSettings";
import { decompressRoute } from "../../../../../../../utils/decompressRoute.util";

const StyledFooter = styled(Column)`
	background-color: #ebebeb;
	border-radius: 0 0 5px 5px;

	gap: 0px;
	padding-inline: 10px;

	overflow: hidden;
`;

const ArchiveTable = ({
	appliedDateRange,
	tableRef,
	visibleOrders,
	tableRowHeight,
	tableHeaderHeight,
}) => {
	const { t } = useTranslation();
	const dispatch = useTypedDispatch();
	const language = useTypedSelector((state) => state.language.current);
	const {
		visible: { archiveOrders: visibleTableColumnIds },
		sort: { archiveOrders: sort },
		widths: { archiveOrders: widths },
	} = useTypedSelector((state) => state.tableColumns);

	const { activeOrderId, loading, orders, pagination } = useTypedSelector(
		(state) => state.archiveOrders,
	);

	const [openedOrderId, setOpenedOrderId] = useState<number | null>(null);

	const activeOrder = useMemo(
		() => orders.find((o) => o.id === activeOrderId),
		[activeOrderId, orders],
	);

	const openedOrder = useMemo(() => {
		let order = orders.find((o) => o.id === openedOrderId);

		if (order?.route && typeof order.route.points === "string") {
			order = {
				...order,
				route: decompressRoute(order.route),
			};
		}

		return order;
	}, [openedOrderId, orders]);

	const data = useFormattedOrders(orders, {
		language,
		sort,
	});

	const translatedDefaultColumns = useMemo(
		() =>
			defaultTableColumns.archiveOrders.map((column) => ({
				...column,
				label: t(column.label),
				key: column.id,
				resizable: true,
				width: widths[column.id],
			})),
		[t, widths],
	);

	const columnsLookup = useMemo(() => {
		const lookup = {};

		translatedDefaultColumns.forEach((column) => {
			lookup[column.id] = {
				...column,
			};
		});

		return lookup as Record<
			VisibleTableColumns["archiveOrders"][number],
			TableColumn
		>;
	}, [translatedDefaultColumns]);

	const visibleTableColumns = useMemo(
		() => visibleTableColumnIds.map((accessor) => columnsLookup[accessor]),
		[columnsLookup, visibleTableColumnIds],
	);

	const tableFooter = useMemo(
		() => (
			<>
				<Column
					style={{
						paddingInline: "8px",
						paddingBlock: "4px",
					}}
				>
					<span className="totalRow">{`${t(`table.totalOrders`)}: ${
						pagination.count
					}`}</span>
				</Column>
			</>
		),
		[pagination.count, t],
	);

	const [loadingScroll, setLoading] = React.useState(false);

	const loadMore = useCallback(
		async (props) => {
			const bottomOffset =
				pagination.offset + visibleOrders > pagination.count
					? pagination.count
					: pagination.offset + visibleOrders;
			const topOffset =
				pagination.offset - data.length - visibleOrders >= 0
					? pagination.offset - data.length - visibleOrders
					: 0;

			const offset = props === "bottom" ? bottomOffset : topOffset;

			if (offset === pagination.offset) return;

			await dispatch(
				getArchiveChunkOrders(props, {
					offset: offset === 0 ? undefined : offset,
					limit: visibleOrders,
					dateRange: {
						from: new Date(appliedDateRange.from),
						to: new Date(appliedDateRange.to),
					},
				}),
			);

			setLoading(false);
		},
		[
			appliedDateRange.from,
			appliedDateRange.to,
			data.length,
			dispatch,
			pagination.count,
			pagination.offset,
			visibleOrders,
		],
	);

	const debounceLoadData = useDebouncedCallback(
		(props) => loadMore(props),
		500,
	);

	const handleScroll = useCallback(
		(x, y) => {
			if (tableRef && tableRef.current) {
				const { height } =
					tableRef.current.root.getBoundingClientRect();
				const { height: contextHeight } =
					tableRef.current.body.getBoundingClientRect();
				const top = Math.abs(y);
				const bottom = contextHeight - top - height;

				if (bottom < tableRowHeight * 20) {
					debounceLoadData("bottom");
				} else if (top < tableRowHeight * 20) {
					debounceLoadData("top");
				}
			}
		},
		[debounceLoadData, tableRef, tableRowHeight],
	);

	return (
		<Column sizes="1fr auto" maxedWidth maxedHeight>
			{openedOrder && (
				<InfoModal
					order={openedOrder}
					onClose={() => {
						setOpenedOrderId(null);
					}}
				/>
			)}

			<div>
				<Table
					tableRef={tableRef}
					tableLoading={loading}
					data={data}
					virtualized
					shouldUpdateScroll={false}
					defaultColumns={visibleTableColumns}
					orderBy={sort}
					headerHeight={tableHeaderHeight}
					rowHeight={tableRowHeight}
					activeClass
					activeOrder={activeOrder}
					handleScroll={handleScroll}
					handleDoubleClick={({ rowData }) => {
						setOpenedOrderId(rowData.id);
					}}
					handleRowClick={({
						rowData,
						// defaultColumns,
						// data,
						// dataKey,
					}) => {
						dispatch(
							archiveOrders.actions.setActiveOrder(rowData.id),
						);
					}}
					handleColumnSort={(column, type) => {
						dispatch(
							tableColumns.actions.modifySortMethod({
								table: "archiveOrders",
								method: {
									column: column as typeof sort.column,
									type,
								},
							}),
						);
					}}
					handleColumnResize={(width, columnKey) => {
						dispatch(
							tableColumns.actions.setColumnWidth({
								table: "archiveOrders",
								column: columnKey,
								width,
							}),
						);
					}}
					footer={tableFooter}
				/>
			</div>

			<TableSettings
				value={visibleTableColumnIds}
				onChange={(newColumnIds) => {
					dispatch(
						tableColumns.actions.setVisibleColumns({
							table: "archiveOrders",
							columns:
								newColumnIds as typeof visibleTableColumnIds,
						}),
					);
				}}
				columns={translatedDefaultColumns}
				defaultValue={defaultVisibleTableColumns.archiveOrders}
			/>
		</Column>
	);
};

export default ArchiveTable;
