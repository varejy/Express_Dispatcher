/* eslint-disable no-shadow */
/* eslint-disable no-nested-ternary */

import React, { useEffect, useMemo, useState } from "react";
import "./styles.css";
import styled from "styled-components";
import { Button } from "semantic-ui-react";
import { toNumber, uniqueId } from "lodash";
import moment from "moment";
import { Column } from "uikit";
import { useDebouncedCallback, useThrottledCallback } from "use-debounce/lib";
import LocalObjectsTable, { useFormattedOrders } from "../../Table/Table";

import ColumnSetupBlock from "./ColumnSetupModal";
import { SVGgeneral } from "../../../utils/generalSprite";

import { Accessor, TableColumn, defaultColumns } from "../../Table/columns";
import { useTypedDispatch, useTypedSelector } from "../../../redux/store";
import {
	formatOrder,
	stringifyPoint,
} from "../../../redux/constants/OrdersPage/order";
import formatPhoneNumberUtil from "../../../utils/formatPhoneNumber.util";
import openOrderCard from "../../../redux/services/Order/card/openOrderCard";
import orderPage from "../../../redux/reducers/OrdersPage";
import trackOrders from "../../../redux/services/Order/trackOrders";
import { VISIBLE_ORDERS_COUNT } from "../../../redux/constants/OrdersPage";
import getTabOrders from "../../../redux/services/Order/getTabOrders";

const BottomTableBlock = styled.div`
	height: 27px;
	background-color: #ebebeb;
	display: flex;
	justify-content: space-between;
	align-items: center;
	border-radius: 0 0 5px 5px;

	.bottomBlock {
		display: flex;
		align-items: center;

		.button {
			margin-left: 15px;
		}
	}

	.totalRow {
		margin-right: 20px;
	}
`;

const TABLE_ROW_HEIGHT = 32;
const TABLE_HEADER_HEIGHT = 26;

let startTime;
let endTime;

// Функция для начала отсчета времени
function startTimer() {
	startTime = new Date(); // Записываем текущее время в переменную startTime
}

// Функция для остановки отсчета времени и вычисления общего времени
function stopTimer() {
	endTime = new Date(); // Записываем текущее время в переменную endTime

	const elapsedTime = endTime - startTime; // Вычисляем разницу во времени

	console.log(`Прошло ${elapsedTime} миллисекунд`); // Выводим результат в консоль или делаем с ним что-то еще
}

// eslint-disable-next-line import/prefer-default-export
export const OrderTable = () => {
	const dispatch = useTypedDispatch();

	const ordersType = useTypedSelector(
		(state) => state.ordersPageReducer.ordersType,
	);
	const orders = useTypedSelector((state) => state.ordersPageReducer.orders);

	const activeOrder = useTypedSelector(
		(state) => state.ordersPageReducer.activeOrder,
	);
	const focusableOrder = useTypedSelector(
		(state) => state.ordersPageReducer.focusableOrder,
	);
	const tableOrderBy = useTypedSelector(
		(state) => state.ordersPageReducer.tableOrderBy,
	);
	const columns = useTypedSelector(
		(state) => state.ordersPageReducer.columns,
	);
	const visibleTableColumnAccessors = useTypedSelector(
		(state) => state.ordersPageReducer.visibleTableColumnAccessors,
	);
	const language = useTypedSelector((state) => state.language.current);

	const tableRef = React.useRef<any>(null);

	const [styleReset] = React.useState(true);
	const [scrollOffset, setScrollOffset] = React.useState({ x: 0, y: 0 });
	const [loading, setLoading] = React.useState(false);
	const currentOrdersTab = React.useMemo(
		() => orders[ordersType],
		[orders, ordersType],
	);

	const tableData = useFormattedOrders(currentOrdersTab?.items || [], {
		language,
	});

	const columnLookup = useMemo(() => {
		const lookup = {};

		columns.forEach((column) => {
			lookup[column.accessor] = column;
		});

		return lookup as Record<Accessor, TableColumn>;
	}, [columns]);

	const visibleColumns = React.useMemo(
		() =>
			visibleTableColumnAccessors.map(
				(accessor) => columnLookup[accessor],
			),
		[columnLookup, visibleTableColumnAccessors],
	);

	const selectOrder = React.useCallback(
		(order) => {
			if (activeOrder?.id === order.id) return;
			const original = currentOrdersTab.items.find(
				(item) => item.id === order.id,
			);
			if (original) {
				dispatch(orderPage.actions.setFocusableOrder(null));
				dispatch(
					orderPage.actions.setActiveOrder({
						...original,
						hash: uniqueId("order"),
					}),
				);
				if (original.points.length === 1) {
					dispatch(orderPage.actions.setActivePoint(0));
				}
			}
		},
		[dispatch, activeOrder, currentOrdersTab],
	);

	const handleAction = React.useCallback(
		// eslint-disable-next-line @typescript-eslint/no-unused-vars
		({ rowData, defaultColumns, data, dataKey }) => {
			dispatch(orderPage.actions.setColumns(defaultColumns));
			return selectOrder(rowData);
		},
		[dispatch, selectOrder],
	);

	// useEffect(() => {
	// 	const updatedTableData = [...tableData].sort((a, b) => {
	// 		if (tableOrderBy.type === "desc") {
	// 			if (a[tableOrderBy.column] < b[tableOrderBy.column]) {
	// 				return 1;
	// 			}

	// 			if (a[tableOrderBy.column] > b[tableOrderBy.column]) {
	// 				return -1;
	// 			}

	// 			return 0;
	// 		}

	// 		if (a[tableOrderBy.column] > b[tableOrderBy.column]) {
	// 			return 1;
	// 		}

	// 		if (a[tableOrderBy.column] < b[tableOrderBy.column]) {
	// 			return -1;
	// 		}
	// 		return 0;
	// 	});

	// 	setTableData(updatedTableData);
	// 	// eslint-disable-next-line react-hooks/exhaustive-deps
	// }, [tableOrderBy]);

	useEffect(() => {
		dispatch(
			orderPage.actions.setRoute(
				activeOrder.points?.length > 1 ? activeOrder.route : [],
			),
		);
	}, [dispatch, activeOrder.points, activeOrder.route]);

	useEffect(() => {
		if (currentOrdersTab.items.length > 0) {
			let validActiveOrder = false;

			if (activeOrder?.id) {
				const tableOrder = currentOrdersTab.items.find(
					(item) => item.id === activeOrder.id,
				);

				if (tableOrder) {
					validActiveOrder = true;
					selectOrder(tableOrder);
				} else if (focusableOrder) {
					return;
				}
			}

			if (!validActiveOrder) {
				const [newActiveOrder] = currentOrdersTab.items;
				selectOrder(newActiveOrder);
			}
		} else if (activeOrder?.id) {
			// if the current tab is empty and we have activeOrder then reset activeOrder
			dispatch(
				orderPage.actions.setActiveOrder({
					points: [],
					distance: 0,
					route: [],
					hash: uniqueId("order"),
				}),
			);
			dispatch(orderPage.actions.setRoute([]));
		}
	}, [
		dispatch,
		currentOrdersTab.items,
		activeOrder,
		focusableOrder,
		selectOrder,
	]);

	const [tableHeight, setTableHeight] = useState<number>(200);

	const scrollOffsetY = scrollOffset.y;

	useEffect(() => {
		if (tableRef.current) {
			setTableHeight(
				tableRef.current.root.clientHeight -
					TABLE_ROW_HEIGHT -
					TABLE_HEADER_HEIGHT,
			);
		}
	}, [tableRef.current]);

	useEffect(() => {
		const handleKeyboardEvent = (event) => {
			const currentOrderTab = orders[ordersType];

			const isArrows = ["arrowup", "arrowdown"].includes(
				event.key.toLowerCase(),
			);

			if (currentOrderTab.items.length && isArrows) {
				let nextPosition = 0;

				if (event.key === "ArrowUp") {
					nextPosition = -1;
				} else if (event.key === "ArrowDown") {
					nextPosition = 1;
				}

				const currentActiveIndex = currentOrderTab.items.findIndex(
					(item) => item.id === activeOrder.id,
				);

				if (currentActiveIndex !== -1) {
					const lookahead = currentActiveIndex + nextPosition;

					if (
						lookahead < 0 ||
						lookahead >= currentOrderTab.items.length
					) {
						return;
					}

					if (currentOrderTab.items[lookahead]) {
						const activeOrderOffset =
							currentActiveIndex * TABLE_ROW_HEIGHT;

						if (activeOrderOffset < scrollOffsetY) {
							tableRef.current.scrollTop(activeOrderOffset);
						}

						if (activeOrderOffset > scrollOffsetY + tableHeight) {
							tableRef.current.scrollTop(
								activeOrderOffset - tableHeight / 2,
							);
						}

						selectOrder(
							formatOrder(currentOrderTab.items[lookahead]),
						);
					}
				}
			}
		};

		document.addEventListener("keydown", handleKeyboardEvent);

		return function cleanup() {
			document.removeEventListener("keydown", handleKeyboardEvent);
		};
	}, [activeOrder, selectOrder]);

	useEffect(() => {
		if (activeOrder) {
			const currentActiveIndex = currentOrdersTab.items.findIndex(
				(item) => item.id === activeOrder.id,
			);
			if (currentActiveIndex !== -1 && tableRef.current) {
				const activeOrderOffset = currentActiveIndex * TABLE_ROW_HEIGHT;

				if (activeOrderOffset < scrollOffsetY) {
					tableRef.current.scrollTop(activeOrderOffset);
				}

				if (activeOrderOffset > scrollOffsetY + tableHeight) {
					// tableRef.current.scrollTop(
					// 	activeOrderOffset - tableHeight / 2,
					// );
				}
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [currentOrdersTab, activeOrder, tableRef, tableData]);

	const loadMore = async (props) => {
		// setLoading(true);
		// const pages = Math.ceil(currentOrdersTab.count / notesOnPage);
		const bottomOffset =
			currentOrdersTab.pagination.offset + VISIBLE_ORDERS_COUNT >
			currentOrdersTab.pagination.count
				? currentOrdersTab.pagination.count
				: currentOrdersTab.pagination.offset + VISIBLE_ORDERS_COUNT;
		const topOffset =
			currentOrdersTab.pagination.offset -
				tableData.length -
				VISIBLE_ORDERS_COUNT >=
			0
				? currentOrdersTab.pagination.offset -
				  tableData.length -
				  VISIBLE_ORDERS_COUNT
				: 0;

		const offset = props === "bottom" ? bottomOffset : topOffset;

		if (offset === currentOrdersTab.pagination.offset) return;

		startTimer();

		await dispatch(
			getTabOrders(ordersType, props, {
				offset: offset === 0 ? undefined : offset,
				limit: VISIBLE_ORDERS_COUNT,
			}),
		);

		stopTimer();

		setLoading(false);
	};

	const debounceLoadData = useThrottledCallback(
		(props) => loadMore(props),
		800,
	);

	const handleScroll = (x, y) => {
		if (tableRef && tableRef.current) {
			const { height } = tableRef.current.root.getBoundingClientRect();
			const { height: contextHeight } =
				tableRef.current.body.getBoundingClientRect();
			const top = Math.abs(y);
			const bottom = contextHeight - top - height;
			if (bottom < TABLE_ROW_HEIGHT * 12) {
				debounceLoadData("bottom");
			} else if (top < TABLE_ROW_HEIGHT * 12) {
				debounceLoadData("top");
			}
		}
	};

	return (
		<Column sizes="1fr* auto" maxedWidth maxedHeight>
			<div>
				<LocalObjectsTable
					virtualized
					shouldUpdateScroll={false}
					tableRef={tableRef}
					headerHeight={TABLE_HEADER_HEIGHT}
					rowHeight={TABLE_ROW_HEIGHT}
					defaultColumns={visibleColumns}
					activeClass={styleReset}
					orderBy={tableOrderBy}
					data={tableData}
					tableLoading={!currentOrdersTab.loaded || loading}
					activeOrder={activeOrder}
					handleColumnSort={(column, type) => {
						dispatch(
							orderPage.actions.setTableOrderBy({
								column: column as Accessor,
								type: type || "desc",
							}),
						);
					}}
					handleScroll={handleScroll}
					handleDoubleClick={() => {
						if (activeOrder?.id) {
							dispatch(openOrderCard(activeOrder.id));
						}
					}}
					handleRowClick={handleAction}
					handleColumnResize={(width, columnKey) => {
						dispatch(
							orderPage.actions.modifyColumn({
								accessor: columnKey,
								data: { width },
							}),
						);
					}}
				/>
			</div>
			<BottomTableBlock>
				<div className="bottomBlock">
					<Button
						labelPosition="left"
						onClick={() =>
							dispatch(
								orderPage.actions.setColumns(defaultColumns),
							)
						}
						size="mini"
						className="button"
					>
						<SVGgeneral id="fluent" />
						Сброс
					</Button>

					<ColumnSetupBlock
						columns={defaultColumns}
						visibleColumns={visibleTableColumnAccessors}
						onChange={(newVisibleTableColumns) => {
							dispatch(
								orderPage.actions.setVisibleColumns(
									newVisibleTableColumns,
								),
							);
						}}
					/>
				</div>
				<span className="totalRow">{`Всего столбцов: ${visibleColumns.length}`}</span>
			</BottomTableBlock>
		</Column>
	);
};
