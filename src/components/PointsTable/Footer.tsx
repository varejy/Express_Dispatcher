/* eslint-disable no-shadow */
import React, { FC, useEffect, useMemo } from "react";

import { useTranslation } from "react-i18next";
import styled from "styled-components";
import { Column, Row, HR, useDebounce, theme } from "uikit";
import { WatchObserver } from "react-hook-form";
import moment from "moment";
import _ from "lodash";
import { StyledLabel } from "../../pages/MainPage/pages/Orders/components/OrderModal/components/TextMods";
import Summary from "./components/Summary";
import createEmptyOrder, {
	Schema,
	useOrderForm,
} from "../../redux/constants/OrdersPage/order";
import editOrder from "../../redux/services/Order/editOrder";
import { useTypedDispatch, useTypedSelector } from "../../redux/store";

const Wrappable = styled.div`
	overflow: hidden;
	overflow-wrap: break-word;
`;

const StyledInfoGrid = styled.div`
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	grid-template-rows: repeat(4, 1fr);
	grid-template-areas:
		"area1 area2 area3"
		"area4 area4 area5"
		"area6 area6 area7"
		"area8 area8 area8";
	gap: 4px;
	padding-inline: 12px;
`;

interface GridArea {
	area: string;
}
const StyledGridArea = styled.div<GridArea>`
	grid-area: ${(props) => props.area};
`;

type DataRow = [string | null | undefined, React.ReactNode];

interface Props {
	vertical: boolean;
}

// eslint-disable-next-line import/prefer-default-export
export const Footer: FC<Props> = ({ vertical }) => {
	const { t } = useTranslation();
	const dispatch = useTypedDispatch();
	const activeOrder = useTypedSelector(
		(state) => state.ordersPageReducer.activeOrder,
	);

	const form = useOrderForm(
		activeOrder.id ? activeOrder : createEmptyOrder(),
	);

	const dispatchForm = useDebounce<WatchObserver<Schema>>((form) => {
		if (!activeOrder?.id) return;

		const { points } = activeOrder;
		const data = {
			additionalParams: {
				...form,
				points,
			},
			passengers: [
				{
					customer: activeOrder?.passengers[0]?.customer,
					location: points[0]?.coordinates,
					points: points.map((item) => item?.coordinates),
				},
			],
		};

		dispatch(editOrder(activeOrder.id, data));
	}, 500);

	useEffect(() => {
		const subscription = form.watch(dispatchForm);

		return () => {
			subscription.unsubscribe();
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [form.watch]);

	const infoRows = useMemo<DataRow[]>(
		() => [
			[
				t([`creation`, "Создание"]),
				moment(activeOrder.createdAt)
					.local(true)
					.format("HH:mm DD/MM/yyyy"),
			],
			[t([`undefined`, "Подача"]), `26.11.2021 10:51:27 (09:59)`],
			[t([`execution`, "Выполнение"]), `01:45:56`],
			[
				t([`client`, "Клиент"]),
				[
					activeOrder.additionalParameters?.fullName,
					activeOrder.additionalParameters?.phone,
				]
					.filter((v) => !!v)
					.join(", "),
			],
			[t([`status`, "Статус"]), `С пассажирами`],
			[t([`params`, "Параметры"]), `минивен, курьерская доставка`],
			[t([`notes`, "Заметки"]), activeOrder.orderNote],
			[
				t([`driver`, "Водитель"]),
				`942, +38 097 456-66-66, Hyunday sonata (AA-0000-XX), зеленая`,
			],
		],
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[t],
	);

	return (
		<Column
			gaps="8px"
			style={{
				color: theme.colors.secondary,
				width: "100%",
				overflow: "hidden",
				paddingBlock: "8px",
				borderTop: `1px solid ${theme.colors.color_border_basic}`,
				boxShadow: `0px -3px 8px rgba(33, 51, 63, 0.1)`,
				zIndex: 1,
			}}
		>
			{vertical ? (
				<Column
					justify="space-between"
					gaps="4px*"
					wrap="wrap"
					style={{
						paddingInline: "12px",
						fontSize: "12px",
						lineHeight: "14px",
					}}
				>
					{infoRows.map(([key, value]) => (
						<Row key={key} gaps="4px*" style={{ flexGrow: 1 }}>
							<StyledLabel>{`${key}:`}</StyledLabel>
							<Wrappable>{value}</Wrappable>
						</Row>
					))}
				</Column>
			) : (
				<StyledInfoGrid>
					{infoRows.map(([key, value], i) => (
						<StyledGridArea key={key} area={`area${i + 1}`}>
							<Row gaps="4px*" style={{ gridArea: `${i + 1}` }}>
								<StyledLabel>{`${key}:`}</StyledLabel>
								<Wrappable>{value}</Wrappable>
							</Row>
						</StyledGridArea>
					))}
				</StyledInfoGrid>
			)}

			<HR />

			<Summary form={_.cloneDeep(form)} vertical={vertical} />
		</Column>
	);
};
