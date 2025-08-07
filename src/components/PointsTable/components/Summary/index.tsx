/* eslint-disable react/require-default-props */
/* eslint-disable no-restricted-syntax */

import React, { FC, useCallback, useEffect, useMemo, useState } from "react";
import styled from "styled-components";
import { useTranslation } from "react-i18next";
import { Column, Row } from "uikit";
import {
	Primary,
	Gray,
} from "../../../../pages/MainPage/pages/Orders/components/OrderModal/components/TextMods";
import OutOfTown from "../../../../pages/MainPage/pages/Orders/components/OrderModal/components/Summary/components/OutOfTown";
import IdleTime from "../../../../pages/MainPage/pages/Orders/components/OrderModal/components/Summary/components/IdleTime";
import Price from "../../../../pages/MainPage/pages/Orders/components/OrderModal/components/Summary/components/Price";
import AdditionalCost from "../../../../pages/MainPage/pages/Orders/components/OrderModal/components/Summary/components/AdditionalCost";
import Hourly from "../../../../pages/MainPage/pages/Orders/components/OrderModal/components/Summary/components/Hourly";
import { useTypedSelector } from "../../../../redux/store";
import { UseCreateFormReturn } from "../../../../hooks/useCreateForm";
import { Schema } from "../../../../redux/constants/OrdersPage/order";

const StyledSummaryGrid = styled.div`
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	grid-template-rows: repeat(2, auto);
	align-items: end;
	gap: 4px;
	padding-block: 8px;
	padding-inline: 12px;
`;

interface Props {
	disabled?: boolean;
	form: UseCreateFormReturn<Schema>;
	vertical?: boolean;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
interface EventListenerObject {
	listener: EventListenerOrEventListenerObject;
	useCapture?: boolean;
}

const Summary: FC<Props> = ({ disabled, form, vertical }) => {
	const { t } = useTranslation();
	const route = useTypedSelector((state) => state.ordersPageReducer.route);

	const [editableParam, setEditableParam] = useState<keyof Schema | null>(
		null,
	);

	useEffect(() => {
		if (editableParam) {
			const nodeList = document.querySelectorAll("*");
			nodeList.forEach((element) => {
				const myElement = element as HTMLElement;
				myElement.tabIndex = -1;
			});
		} else {
			const nodeList = document.querySelectorAll("*");
			nodeList.forEach((element) => {
				const myElement = element as HTMLElement;
				myElement.tabIndex = 0;
			});
		}
	}, [editableParam]);

	const routeLength = useMemo(
		() => (route?.distance ? (route.distance / 1000).toFixed(3) : 0),
		[route?.distance],
	);

	const Rows = (
		<>
			<Row justify="start" align="center" gaps="6px*">
				<Primary>
					{`${t([
						`order_page.order_form.route_length`,
						"Длина маршрута",
					])}:`}
				</Primary>
				<Gray>
					{routeLength}
					{t([`km`, "км"])}
				</Gray>
			</Row>

			<OutOfTown
				disabled={disabled}
				form={form}
				edit={editableParam === "outOfTown"}
				setEdit={(edit) => setEditableParam(edit ? "outOfTown" : null)}
			/>

			<IdleTime
				disabled={disabled}
				form={form}
				edit={editableParam === "idleTime"}
				setEdit={(edit) => setEditableParam(edit ? "idleTime" : null)}
			/>

			{!vertical && (
				<Price
					disabled={disabled}
					form={form}
					edit={editableParam === "price"}
					setEdit={(edit) => setEditableParam(edit ? "price" : null)}
				/>
			)}

			<AdditionalCost
				disabled={disabled}
				form={form}
				edit={editableParam === "additionalCost"}
				setEdit={(edit) =>
					setEditableParam(edit ? "additionalCost" : null)
				}
			/>

			<Hourly
				disabled={disabled}
				form={form}
				edit={editableParam === "hourly"}
				setEdit={(edit) => setEditableParam(edit ? "hourly" : null)}
			/>

			{vertical && (
				<Price
					disabled={disabled}
					form={form}
					edit={editableParam === "price"}
					setEdit={(edit) => setEditableParam(edit ? "price" : null)}
				/>
			)}
		</>
	);
	return vertical ? (
		<Column
			justify="space-between"
			gaps="4px*"
			wrap="wrap"
			style={{
				paddingBlock: "8px",
				paddingInline: "12px",
			}}
		>
			{Rows}
		</Column>
	) : (
		<StyledSummaryGrid>{Rows}</StyledSummaryGrid>
	);
};

export default Summary;
