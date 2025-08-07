/* eslint-disable react/require-default-props */

import React, { FC, memo, useCallback, useMemo } from "react";
import { Table as RTable, Tooltip, Whisper } from "rsuite";
import { SortType } from "rsuite-table";

import styled from "styled-components";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Column, HR } from "uikit";
import Order from "../../types/Order";
import { stringifyPoint } from "../../redux/constants/OrdersPage/order";
import formatPhoneNumberUtil from "../../utils/formatPhoneNumber.util";
import { Accessor } from "./columns";
import Language from "../../services/Language";

const { Column: RTableColumn, HeaderCell, Cell } = RTable;

const StyledRow2 = styled.button`
	width: 100%;
	height: 100%;
	font-family: Lato;
	font-size: 12px;
	font-weight: 400;
	line-height: 14px;
	letter-spacing: 0em;
	text-align: left;
	color: #21333f !important;
`;

const StyledRoot = styled(Column)`
	border: 1px solid #d9d9d9;
	border-radius: 5px;

	overflow: hidden;
`;

const StyledTable = styled(RTable)`
	.active {
		background-color: #fff7cb !important;
		border-color: #d9d9d9;
	}

	.basic {
		background-color: white;
		border-color: #d9d9d9;
	}

	&.test {
		background-color: #ffd8d8;
		border-color: #d9d9d9;
	}

	.Test2 {
		background-color: rgb(235, 235, 235);
		color: rgb(33, 51, 63);
	}

	.Test2:hover::after {
		content: attr(data-title);
		position: absolute;
		left: 20%;
		top: 30%;
		z-index: 1;
		background: rgba(255, 255, 230, 0.9);
		font-family: Arial, sans-serif;
		font-size: 11px;
		padding: 5px 10px;
		border: 1px solid #333;
	}

	.rs-table-cell {
		border-right: 1px solid #d9d9d9;
	}

	.rs-table-cell-content {
		font-family: Lato;
		font-size: 11px;
		font-weight: 700;
		line-height: 18px;
		letter-spacing: 0em;
		text-align: left;
		color: #21333f !important;
	}
` as typeof RTable;

const StyledCell = styled(Cell)<{ [x: string]: any }>`
	background: ${(props) => props.background} !important;

	:hover {
		background-color: #ffd8d8;
	}

	.rs-input {
		height: 100%;
		width: 100%;
	}
`;

const StyledRow = styled.button<{ [x: string]: any }>`
	width: 100%;
	height: 100%;
	font-family: "Lato";

	font-size: 12px;
	font-weight: 400;
	line-height: 14px;
	letter-spacing: 0em;
	text-align: left;
	color: #21333f !important;
`;

const CompactCell = memo<any>(
	({
		rowData,
		dataKey,
		activeClass,
		activeOrder,
		defaultColumns,
		handleRowClick,
		handleDoubleClick,
		...props
	}) => {
		const data = {
			rowData,
			defaultColumns,
			data: props,
			dataKey,
		};
		const getBackground = () => {
			if (dataKey === "executorCallSign") {
				return rowData.executorCallSignStatus;
			}
			return false;
		};

		return (
			<StyledCell
				{...props}
				background={getBackground()}
				onDoubleClick={() => handleDoubleClick(data)}
				style={{ padding: 0 }}
				className={
					activeClass &&
					activeOrder?.id === rowData.id &&
					typeof getBackground() !== "string"
						? "active"
						: "basic"
				}
			>
				<StyledRow onClick={() => handleRowClick(data)}>
					{rowData[dataKey]}
				</StyledRow>
			</StyledCell>
		);
	},
);

const CompactHeaderCell = memo<any>((props) => {
	const length = props.children?.length ?? 0;

	return props.width / length <= 9 || (length > 10 && props.width < 100) ? (
		<Whisper
			followCursor
			placement="bottom"
			speaker={<Tooltip>{props.children}</Tooltip>}
		>
			<HeaderCell
				{...props}
				style={{
					padding: 3,
					paddingTop: 3.5,
					paddingLeft: 6,
					backgroundColor: "#EBEBEB",
					color: "#21333F",
				}}
			/>
		</Whisper>
	) : (
		<HeaderCell
			{...props}
			style={{
				padding: 3,
				paddingTop: 3.5,
				paddingLeft: 6,
				backgroundColor: "#EBEBEB",
				color: "#21333F",
			}}
		/>
	);
});

const formatDateOrder = "DD-MM-YYYY";
const formatTimeOrder = "HH:mm:ss";

type FormattedOrder = Record<string, number | string | boolean | undefined>;
interface FormatOptions {
	language?: Language;
	sort?: {
		column: Accessor;
		type: SortType;
	};
}

const executorOfferStatus = {
	offer: "#03a9f4b0",
	order: "rgb(76, 175, 80)",
	notActive: "#ebebeb",
};

export function useFormattedOrders(orders: Order[], options: FormatOptions) {
	const { t } = useTranslation();
	const { language = "ru", sort } = options;

	const formatOrderTableRow = useCallback(
		(order: Order) => {
			const {
				additionalParameters,
				points = additionalParameters.points || [],
				id,
				orderNumber,
				createdAt,
				orderDate,
				index,
				status,
				passengers,
				executorToOrder,
				...rest
			} = order;
			const createdAtDate = new Date(createdAt);
			const createDateOrder =
				moment(createdAtDate).format(formatDateOrder);
			const createTimeOrder =
				moment(createdAtDate).format(formatTimeOrder);

			let firstAddress = "";
			let lastAddress = "";
			let firstSector = "";
			let lastSector = "";
			let firstCity = "";
			let lastCity = "";

			if (points.length) {
				const formattedPoints = points.map((point) =>
					stringifyPoint(point),
				);

				[firstAddress] = formattedPoints;
				firstCity = points[0].settlement;
				firstSector = points[0].sector?.name?.[language] || "";

				if (points.length > 1) {
					lastAddress = formattedPoints?.at(-1) || "";
					lastCity = points.at(-1)?.settlement || "";
					lastSector = points.at(-1)?.sector?.name?.[language] || "";
				}
			}

			const parsePhoneResult = additionalParameters.phone
				? formatPhoneNumberUtil(additionalParameters.phone).formatted
				: "-";

			const firstPassenger = passengers[0];
			const executorCallSignStatus = () => {
				if (executorToOrder.length !== 0 && !rest?.offer)
					return executorOfferStatus.order;
				if (executorToOrder.length !== 0) {
					return executorOfferStatus.notActive;
				}

				if (rest?.offer) return executorOfferStatus.offer;

				return false;
			};

			const {
				clientNote,
				discount,
				fullName,
				phoneTopUpAmount,
				company,
				services,
				paymentMethod,
				tariff,
				transportationType,
				driverNote,
				params,
				idleTime,
				taxiClass,
			} = additionalParameters;

			const formattedOrder: FormattedOrder = {
				index,
				id,
				orderNumber,
				transportationType,
				driverNote,
				idleTime,
				clientNote,
				executorCallSign:
					executorToOrder[0]?.executor?.callSign ||
					rest?.offer?.executor?.callSign ||
					"",
				executorCallSignStatus: executorCallSignStatus(),
				discount,
				fullName,
				createTimeOrder,
				createDateOrder,
				firstAddress,
				lastAddress,
				firstCity,
				lastCity,
				firstSector,
				lastSector,
				tariff: tariff?.name,
				params: params?.name,
				paymentMethod: paymentMethod?.name,
				services: services?.map((s) => s?.name).join(", "),
				taxiClass: taxiClass?.map((o) => o.name).join(", "),

				phoneTopUpAmount: phoneTopUpAmount || 0,
				contragent: company,

				status: t(`order_status.${status}`) || status,
				rideNumber: firstPassenger.rideNumber,
				totalRideCount: firstPassenger.customer.ordersCount,
				phone: parsePhoneResult,
				orderDate: orderDate
					? moment(orderDate).format(formatDateOrder)
					: "",
				orderTime: orderDate
					? moment(orderDate).format(formatTimeOrder)
					: "",
				company: rest.taxiService.company.name.ru,
				service: rest.taxiService.settlement.ru,
			};

			return formattedOrder;
		},
		[language, t],
	);

	return useMemo(() => {
		const formattedOrders = orders.map(formatOrderTableRow);

		if (sort) {
			const order = sort.type === "asc" ? 1 : -1;

			formattedOrders.sort((a, b) => {
				const column1 = a[sort.column];
				const column2 = b[sort.column];

				const comparison =
					typeof column1 === "number" && typeof column2 === "number"
						? column1 - column2
						: String(column1).localeCompare(String(column2));

				return comparison * order;
			});
		}

		return formattedOrders;
	}, [formatOrderTableRow, orders, sort]);
}

export interface Props {
	tableRef?: any;
	activeOrder?: any;
	data?: FormattedOrder[];
	defaultColumns?: any;
	orderBy?: {
		column: string;
		type: SortType;
	};
	headerHeight?: number;
	rowHeight?: number;
	activeClass?: boolean;
	tableLoading?: boolean;
	shouldUpdateScroll?: boolean;
	virtualized?: boolean;
	onKeyDown?: React.KeyboardEventHandler<HTMLElement>;
	handleRowClick?: (data) => void;
	handleDoubleClick?: (data) => void;
	handleScroll?: (x: number, y: number) => void;
	handleColumnResize?: (width, columnKey) => void;
	handleColumnSort?: (
		dataKey: string,
		sortType?: SortType | undefined,
	) => void;

	footer?: React.ReactNode;
}

const Table: FC<Props> = memo<any>(
	({
		tableRef,
		activeOrder,
		data,
		defaultColumns,
		orderBy,
		headerHeight,
		rowHeight,
		activeClass = true,
		tableLoading,
		virtualized,
		onKeyDown,
		shouldUpdateScroll = false,
		handleScroll = () => {},
		handleDoubleClick = () => {},
		handleRowClick = () => {},
		handleColumnResize = () => {},
		handleColumnSort = () => {},

		footer,
	}) => (
		<StyledRoot maxedHeight sizes="1fr auto">
			<div>
				<StyledTable
					ref={tableRef}
					fillHeight
					autoFocus
					virtualized={virtualized}
					loading={tableLoading}
					hover
					showHeader
					data={data}
					bordered
					cellBordered
					headerHeight={headerHeight}
					rowHeight={rowHeight}
					onKeyDown={onKeyDown}
					shouldUpdateScroll={shouldUpdateScroll}
					sortColumn={orderBy?.column || "id"}
					sortType={orderBy?.type || "desc"}
					onSortColumn={handleColumnSort}
					onScroll={handleScroll}
				>
					{defaultColumns.map((column) => {
						const { key, label, width, ...rest } = column;

						return (
							<RTableColumn
								{...rest}
								key={key}
								width={width}
								sortable
								onResize={handleColumnResize}
							>
								<CompactHeaderCell>{label}</CompactHeaderCell>
								<CompactCell
									handleDoubleClick={handleDoubleClick}
									handleRowClick={handleRowClick}
									dataKey={key}
									rowData={data}
									activeClass={activeClass}
									activeOrder={activeOrder}
									defaultColumns={defaultColumns}
									fullText
								/>
							</RTableColumn>
						);
					})}
				</StyledTable>
			</div>

			{footer && (
				<>
					<HR style={{ backgroundColor: "#d9d9d9", opacity: 1 }} />
					{footer}
				</>
			)}
		</StyledRoot>
	),
);

export default Table;
