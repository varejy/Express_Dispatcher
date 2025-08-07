/* eslint-disable react/require-default-props */

import React, { FC, useEffect, useState } from "react";
import { Column, Row, TextBox, ToggleButton, theme } from "uikit";
import { Controller } from "react-hook-form";
import styled from "styled-components";
import moment from "moment";
import { TransportSchema, StyledWordWrapper } from "..";
import { UseCreateFormReturn } from "../../../../../../../../../hooks/useCreateForm";
import { useTypedSelector } from "../../../../../../../../../redux/store";

interface IFieldProps {
	title: string;
	value: string;
	valuePosition?: "bottom" | "right";
}

interface IStyledProps {
	valuePosition?: "bottom" | "right";
}

const StyledFirstRow = styled(Row)`
	.title {
		font-style: normal;
		font-weight: 600;
		font-size: 19px;
		line-height: 23px;
		color: #21333f;
	}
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
	form: UseCreateFormReturn<TransportSchema>;
	validation: any;
}

const ModalHeader: FC<Props> = ({ form, validation }) => {
	const settingsLanguage = useTypedSelector(
		(state) => state.settings.map.mapLanguage,
	);

	const values = form.getValues();

	const car = values.model;
	const editTitle = car
		? `${car.brand?.name} ${car.name}, ${
				values.color ? values.color.name[settingsLanguage] : ""
		  } ${values.callSign ? `(${values.callSign})` : ""}`
		: "Новый транспорт";

	const [title, setTitle] = useState(editTitle);

	useEffect(() => {
		setTitle(values?.id ? editTitle : "Новый транспорт");
	}, []);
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
				<Row
					gaps="8px*"
					justify="space-between"
					align="center"
					maxedWidth
					className="title"
				>
					{title}
				</Row>
				{/* <Row
				gaps="13.5%*"
				justify="space-between"
				align="center"
				maxedWidth
			>
				<Row justify="space-between" gaps="22px*">
					<Controller
						name="callSign"
						control={form.control}
						render={({ field }) => (
							<div style={{ width: "164px" }}>
								<TitledInput
									title={"Парк. номер"}
									titlePosition="left"
									error={validation?.fullName}
									value={field.value}
									onChange={field.onChange}
								/>
							</div>
						)}
					/>
					<Controller
						name="status"
						control={form.control}
						render={({ field }) => (
							<ToggleButton.ToggleButton
								value={field.value}
								onChange={field.onChange}
								label="Активный"
								labelPosition="right"
							/>
						)}
					/>
				</Row>
			</Row> */}
			</StyledFirstRow>
			<Column gaps="8px*">
				<Column>
					<Controller
						name="createdAt"
						control={form.control}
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
