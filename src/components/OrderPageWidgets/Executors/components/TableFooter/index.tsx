import React, { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Column, Row, theme } from "uikit";
import { useTypedSelector } from "../../../../../redux/store";
import { statuses } from "../..";

const TableFooter = () => {
	const executors = useTypedSelector(
		(state) => state.accountsReducer.executorsReducer.executors,
	);

	const { t } = useTranslation();

	const statusesArray = Object.entries(statuses);
	const firstColumn: any = statusesArray.slice(0, 3);
	const secondColumn: any = statusesArray.slice(3);

	const TableFooterMemo = useMemo(
		() => (
			<Row
				style={{
					borderTop: `1.5px solid ${theme.colors.button_secondary}`,
				}}
			>
				<Column
					gaps="3px*"
					style={{
						borderRight: `1.5px solid ${theme.colors.button_secondary}`,
						paddingInline: "8px",
						paddingBlock: "4px",
					}}
				>
					<span className="totalRow">{`${t(`total`, "Всего")}: ${
						executors.length
					}`}</span>
					<span className="totalRow">{`${t(
						`order_page.executors.total_online`,
						"В приложении",
					)}: ${
						executors.filter((item) => item.online).length
					}`}</span>
					<span className="totalRow">{`${t(
						`order_page.executors.total_offline`,
						"Не в приложении",
					)}: ${
						executors.filter((item) => !item.online).length
					}`}</span>
				</Column>
				<Column
					gaps="3px*"
					style={{
						borderRight: `1.5px solid ${theme.colors.button_secondary}`,
						paddingInline: "8px",
						paddingBlock: "4px",
					}}
				>
					<span className="totalRow">{`${t(
						`order_page.executors.opened_schedule`,
						"Смена открыта",
					)}: ${
						executors.filter((item) => item.workingStatus).length
					}`}</span>
					<span className="totalRow">{`${t(
						`order_page.executors.closed_schedule`,
						"Смена закрыта",
					)}: ${
						executors.filter((item) => !item.workingStatus).length
					}`}</span>
				</Column>
				<Column
					gaps="3px*"
					style={{
						borderRight: `1.5px solid ${theme.colors.button_secondary}`,
						paddingInline: "8px",
						paddingBlock: "4px",
					}}
				>
					{firstColumn.map(([key, value]) => (
						<span key={key} className="totalRow">{`${
							value.label
						}: ${
							executors.filter((item) => item.status === key)
								.length
						}`}</span>
					))}
				</Column>
				<Column
					gaps="3px*"
					style={{
						paddingInline: "8px",
						paddingBlock: "4px",
					}}
				>
					{secondColumn.map(([key, value]) => (
						<span key={key} className="totalRow">{`${
							value.label
						}: ${
							executors.filter((item) => item.status === key)
								.length
						}`}</span>
					))}
				</Column>
			</Row>
		),
		[executors.length, t],
	);

	return TableFooterMemo;
};

export default TableFooter;
