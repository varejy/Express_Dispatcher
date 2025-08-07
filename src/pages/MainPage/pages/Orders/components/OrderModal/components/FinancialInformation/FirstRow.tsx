import React, { FC } from "react";
import { Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";
import styled from "styled-components";
import { theme, RadioButton, Row, Stepper, CheckBox } from "uikit";
import { WalletIcon } from "../../../../../../../../icons/wallet";
import { OrderFormProps } from "../../types/FormProps";
import { Block } from "../TextMods";

const StyledText = styled.div`
	color: ${theme.colors.accent};
`;

const accumulativeDiscountBalance = 56.9;

const FirstRow: FC<OrderFormProps> = ({ form, disabled }) => {
	const { t } = useTranslation();

	return (
		<Row
			// justify="space-between"
			align="center"
			wrap="wrap"
		>
			<Row
				style={{ flexGrow: 1 }}
				justify="start"
				align="center"
				gaps="10px 6px 15px 8px 13px 6px"
			>
				<Controller
					name="bonus"
					control={form.control}
					render={({ field }) => (
						<RadioButton.RadioButton
							disabled={disabled}
							onClick={() =>
								field.onChange({
									target: {
										value: "bonus",
									},
								} as unknown as React.ChangeEvent<Element>)
							}
							selected={field.value === "bonus"}
							label={
								t([
									`order_page.order_form.accumulative_discount`,
									"Накопит. скидка",
								]) ?? ""
							}
						/>
					)}
				/>

				<WalletIcon fill={theme.colors.accent} />

				<StyledText>
					{`${accumulativeDiscountBalance.toFixed(2)} ${t([
						`uah`,
						"грн.",
					])}`}
				</StyledText>

				<Block width="auto">
					{t([`order_page.order_form.withdraw`, "Снять"])}
				</Block>

				<Controller
					name="accumulativeDiscountToUse"
					control={form.control}
					render={({ field }) => (
						<Stepper
							disabled={disabled}
							max={accumulativeDiscountBalance}
							min={0}
							value={field.value}
							onChange={(value) =>
								field.onChange({
									target: { value },
								} as unknown as React.ChangeEvent<Element>)
							}
						/>
					)}
				/>

				<Controller
					name="accumulativeDiscountToUse"
					control={form.control}
					render={({ field }) => (
						<CheckBox
							disabled={disabled}
							value={field.value === accumulativeDiscountBalance}
							label={t([`max`, "Макс."]) || ""}
							onChange={(value) =>
								field.onChange({
									target: {
										value: value
											? accumulativeDiscountBalance
											: 0,
									},
								} as unknown as React.ChangeEvent<Element>)
							}
						/>
					)}
				/>

				<Stepper value={15} disabled onChange={() => {}} />
			</Row>

			<Row justify="end" align="center" gaps="7px 5px">
				<Controller
					name="bonus"
					control={form.control}
					render={({ field }) => (
						<RadioButton.RadioButton
							disabled={disabled}
							onClick={() =>
								field.onChange({
									target: {
										value: "discount",
									},
								} as unknown as React.ChangeEvent<Element>)
							}
							selected={field.value === "discount"}
							label={
								t([
									`order_page.order_form.ride_bonus`,
									"Бонус поездки",
								]) ?? ""
							}
						/>
					)}
				/>

				<Controller
					name="rideBonus"
					control={form.control}
					render={({ field }) => (
						<Stepper
							disabled={disabled}
							value={field.value}
							onChange={(value) =>
								field.onChange({
									target: { value },
								} as unknown as React.ChangeEvent<Element>)
							}
						/>
					)}
				/>
				<Controller
					name="rideBonusPercent"
					control={form.control}
					render={({ field }) => (
						<Stepper
							disabled={disabled}
							value={field.value}
							onChange={(value) =>
								field.onChange({
									target: { value },
								} as unknown as React.ChangeEvent<Element>)
							}
						/>
					)}
				/>
			</Row>
		</Row>
	);
};

export default FirstRow;
