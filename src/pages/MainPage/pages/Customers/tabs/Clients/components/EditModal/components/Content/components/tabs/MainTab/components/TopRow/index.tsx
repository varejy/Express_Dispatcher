/* eslint-disable no-shadow */

import React, { Dispatch, FC, RefAttributes, memo } from "react";
import { Column, Row, theme } from "uikit";
import { useTranslation } from "react-i18next";
import styled from "styled-components";
import useObjectEditor from "../../../../../../../../../../../../../../../hooks/useObjectEditor";
import Client from "../../../../../../../../../../../../../../../services/Client";

const StyledRoot = styled.div`
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	gap: 8px;

	& * {
		white-space: pre;
	}
`;

const StyledMark = styled.div`
	color: ${theme.colors.accent};
`;

declare namespace TopRow {
	interface Value extends Pick<Client.Model, never> {
		id?: number;
	}

	interface Props {
		value: Value;

		// onChange: Dispatch<Value>;
	}
}

const TopRowBase: FC<TopRow.Props> = ({ value }) => {
	const { t } = useTranslation();
	// const valueEditor = useObjectEditor(value, onChange);

	// const picker = valueEditor.usePicker([]);
	// const assigner = valueEditor.useAssigner();

	// controller.setContext({});

	return (
		<StyledRoot>
			<Row gaps="8px*">
				<Row>
					{`${t(`mainPage.customers.clients.main.topRow.balance`)}: `}
					<StyledMark>{1337}</StyledMark>
				</Row>

				<Row>
					{`${t(
						`mainPage.customers.clients.main.topRow.bonusBalance`,
					)}: `}
					<StyledMark>{1337}</StyledMark>
				</Row>

				<Row>
					{`${t(
						`mainPage.customers.clients.main.topRow.bonusRides`,
					)}: `}
					<StyledMark>{1337}</StyledMark>
				</Row>
			</Row>

			<Row gaps="8px*">
				{`${t(
					`mainPage.customers.clients.main.topRow.orderCount.title`,
				)}: `}

				<Row>
					{`${t(
						`mainPage.customers.clients.main.topRow.orderCount.total`,
					)}: `}
					<StyledMark>{1337}</StyledMark>
				</Row>

				<Row>
					{`${t(
						`mainPage.customers.clients.main.topRow.orderCount.completed`,
					)}: `}
					<StyledMark>{1337}</StyledMark>
				</Row>

				<Row>
					{`${t(
						`mainPage.customers.clients.main.topRow.orderCount.cancelled`,
					)}: `}
					<StyledMark>{1337}</StyledMark>
				</Row>

				<Row>
					{`${t(
						`mainPage.customers.clients.main.topRow.orderCount.orderEstimationCount`,
					)}: `}
					<StyledMark>{1337}</StyledMark>
				</Row>

				<Row>
					{`${t(
						`mainPage.customers.clients.main.topRow.orderCount.canceledCarFound`,
					)}: `}
					<StyledMark>{1337}</StyledMark>
				</Row>

				<Row>
					{`${t(
						`mainPage.customers.clients.main.topRow.rideCount`,
					)}: `}
					<StyledMark>{1337}</StyledMark>
				</Row>
			</Row>
		</StyledRoot>
	);
};

const TopRow = memo(TopRowBase);

export default TopRow;
