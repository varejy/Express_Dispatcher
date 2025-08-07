/* eslint-disable react/require-default-props */
/* eslint-disable no-restricted-syntax */

import React, { FC, useCallback, useEffect, useMemo } from "react";
import styled from "styled-components";
import { useTranslation } from "react-i18next";
import { Column, Row } from "uikit";
import { Primary, Gray } from "../TextMods";
import OutOfTown from "./components/OutOfTown";
import IdleTime from "./components/IdleTime";
import Price from "./components/Price";
import AdditionalCost from "./components/AdditionalCost";
import Hourly from "./components/Hourly";
import { useTypedSelector } from "../../../../../../../../redux/store";
import { OrderFormProps } from "../../types/FormProps";

const StyledSummaryGrid = styled.div`
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	grid-template-rows: repeat(2, auto);
	align-items: end;
	gap: 4px;
	padding-block: 8px;
	padding-inline: 12px;
`;

interface Props extends OrderFormProps {
	vertical?: boolean;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
interface EventListenerObject {
	listener: EventListenerOrEventListenerObject;
	useCapture?: boolean;
}

const Summary: FC<Props> = ({ tab, form, disabled, vertical }) => {
	const { t } = useTranslation();
	const route = useTypedSelector((state) => state.ordersPageReducer.route);

	const setEditableParam = useCallback(
		(param: typeof tab.state.modals.editableParam) => {
			tab.setState((prev) => ({
				...prev,
				modals: {
					...prev.modals,
					editableParam: disabled ? null : param,
				},
			}));
		},
		[disabled, tab],
	);

	useEffect(() => {
		if (tab.state.modals.editableParam) {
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
	}, [tab.state.modals.editableParam]);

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
				edit={tab.state.modals.editableParam === "outOfTown"}
				setEdit={(edit) => (edit ? "outOfTown" : null)}
			/>

			<IdleTime
				disabled={disabled}
				form={form}
				edit={tab.state.modals.editableParam === "idleTime"}
				setEdit={(edit) => setEditableParam(edit ? "idleTime" : null)}
			/>

			{!vertical && (
				<Price
					disabled={disabled}
					form={form}
					edit={tab.state.modals.editableParam === "price"}
					setEdit={(edit) => setEditableParam(edit ? "price" : null)}
				/>
			)}

			<AdditionalCost
				disabled={disabled}
				form={form}
				edit={tab.state.modals.editableParam === "additionalCost"}
				setEdit={(edit) =>
					setEditableParam(edit ? "additionalCost" : null)
				}
			/>

			<Hourly
				disabled={disabled}
				form={form}
				edit={tab.state.modals.editableParam === "hourly"}
				setEdit={(edit) => setEditableParam(edit ? "hourly" : null)}
			/>

			{vertical && (
				<Price
					disabled={disabled}
					form={form}
					edit={tab.state.modals.editableParam === "price"}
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
