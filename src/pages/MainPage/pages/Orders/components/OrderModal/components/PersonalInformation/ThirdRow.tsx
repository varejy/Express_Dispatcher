import React, { FC } from "react";
import { Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";
import styled from "styled-components";
import { TextBox } from "uikit";
import { OrderFormProps } from "../../types/FormProps";

const StyledThirdRow = styled.div`
	height: 32px;
	display: grid;
	grid-template-columns: 1fr 1fr;
	gap: 8px;
`;

const ThirdRow: FC<OrderFormProps> = ({ form, disabled }) => {
	const { t } = useTranslation();

	return (
		<StyledThirdRow>
			<Controller
				name="clientNote"
				control={form.control}
				render={({ field }) => (
					<TextBox.TextBox
						type={"string"}
						disabled={disabled}
						placeholder={
							t([
								`order_page.order_form.client_note`,
								"Примечания",
							]) || ""
						}
						value={String(field.value ?? "")}
						onChange={(value) => {
							field.onChange(value);
						}}
					/>
				)}
			/>
			<Controller
				name="driverNote"
				control={form.control}
				render={({ field }) => (
					<TextBox.TextBox
						type={"string"}
						disabled={disabled}
						placeholder={
							t([
								`order_page.order_form.driver_note`,
								"Примечания для водителя...",
							]) || ""
						}
						value={String(field.value ?? "")}
						onChange={(value) => {
							field.onChange(value);
						}}
					/>
				)}
			/>
		</StyledThirdRow>
	);
};

export default ThirdRow;
