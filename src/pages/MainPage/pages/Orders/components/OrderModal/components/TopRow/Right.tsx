/* eslint-disable @typescript-eslint/no-unused-vars */

import React, { FC } from "react";

import styled from "styled-components";
import { useTranslation } from "react-i18next";
import { Row } from "uikit";
import { Schema } from "../../../../../../../../redux/constants/OrdersPage/order";
import { UseCreateFormReturn } from "../../../../../../../../hooks/useCreateForm";
import { OrderFormProps } from "../../types/FormProps";

interface BlockProps {
	bgColor: string;
}

const Block = styled.div<BlockProps>`
	display: flex;
	justify-content: center;
	align-items: center;
	height: 18px;
	color: white;
	background-color: ${(props) => props.bgColor};
	padding-inline: 5px;
	border-radius: 3px;
`;

const Right: FC<OrderFormProps> = ({ form }) => {
	const { t } = useTranslation();

	const isRegularCustomer = true;
	const line = 3;

	return (
		<Row
			gaps="11px 17px*"
			align="center"
			style={{
				height: "32px",
			}}
		>
			{/* {isRegularCustomer && (
				<Block bgColor={theme.colors.success}>
					{t([
						`order_page.order_form.regular_customer`,
						"Постоянный клиент",
					])}
				</Block>
			)}

			<Block bgColor={theme.colors.warning}>
				{`${line} ${t(["order_page.order_form.line", "линия"])}`}
			</Block> */}
		</Row>
	);
};

export default Right;
