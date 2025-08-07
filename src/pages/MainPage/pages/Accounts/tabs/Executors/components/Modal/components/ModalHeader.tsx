/* eslint-disable react/require-default-props */

import React, { FC, useState } from "react";
import { Column, Row, theme } from "uikit";
import { Controller } from "react-hook-form";
import styled from "styled-components";
import moment from "moment";
import _, { cloneDeep } from "lodash";
import { ExecutorSchema, StyledWordWrapper } from "..";
import { UseCreateFormReturn } from "../../../../../../../../../hooks/useCreateForm";
import {
	IFieldProps,
	IStyledProps,
} from "../../../../../../../../../types/OrdersPage";

const Title = styled.div`
	height: 28px;

	font-family: "Lato";
	font-style: normal;
	font-weight: 700;
	font-size: 20px;
	line-height: 28px;

	color: ${theme.colors.primary};
`;

const StyledFirstRow = styled(Row)`
	width: 70%;
`;
const StyledField = styled.div<IStyledProps>`
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 4px;

	.title {
		font-weight: 500;
		font-size: 12px;
		line-height: 16px;
		color: #647079;
	}

	.value {
		font-weight: 600;
		font-size: 12px;
		line-height: 16px;
		color: #21333f;
	}
`;

const Field = ({ title, value, valuePosition = "right" }: IFieldProps) => (
	<StyledField valuePosition={valuePosition}>
		<div className="title">{title}</div>
		<div className="value">{value}</div>
	</StyledField>
);

interface Props {
	form: UseCreateFormReturn<ExecutorSchema>;
	validation: any;
}

const ModalHeader: FC<Props> = ({ form, validation }) => {
	const localForm = cloneDeep(form);
	const values = cloneDeep(form.getValues());
	return (
		<Row
			justify="space-between"
			align="center"
			style={{
				width: "100%",
				padding: "24px 24px 10px",
				backgroundColor: theme.colors.button_secondary,
				color: "#21333F",
				borderRadius: "5px 5px 0 0",
				overflow: "hidden",
			}}
		>
			<StyledFirstRow align="center" gaps="16px*">
				<Title>
					{values?.id ? values.fullName : "Новый исполнитель"}
				</Title>
			</StyledFirstRow>
			<Column gaps="8px*">
				<Column>
					<Controller
						name="lastOrder"
						control={localForm.control}
						render={({ field }) =>
							field.value ? (
								<Field
									value={
										field.value
											? `${moment(field.value).format(
													"DD.MM.YYYY",
											  )}`
											: ""
									}
									title="Последний заказ:"
								/>
							) : (
								<></>
							)
						}
					/>
					<Controller
						name="createdAt"
						control={localForm.control}
						render={({ field }) =>
							field.value ? (
								<Field
									value={
										field.value
											? `${moment(field.value).format(
													"DD.MM.YYYY",
											  )}`
											: ""
									}
									title="Дата регистрации:"
								/>
							) : (
								<></>
							)
						}
					/>
				</Column>
			</Column>
		</Row>
	);
};

export default ModalHeader;
