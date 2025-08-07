/* eslint-disable import/prefer-default-export */
import React, { FC, useCallback, useMemo } from "react";
import { Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";
import {
	Option,
	CheckBox,
	Column,
	RadioButton,
	Row,
	Select,
	Stepper,
} from "uikit";
import { Scaling, scaling } from "../../types/scaling";
import { Block } from "../TextMods";
import { OrderFormProps } from "../../types/FormProps";

const RightPart: FC<OrderFormProps> = ({ form, disabled }) => {
	const { t } = useTranslation();

	const wrap = useCallback<(currency: Scaling) => Option<Scaling>>(
		(item) => ({
			key: item,
			value: item,
			label: String(t([item, item === "percent" ? "%" : item])),
		}),
		[t],
	);

	const scalingOptions = useMemo(() => scaling.map(wrap), [wrap]);

	return (
		<Column
			gaps="5px*"
			style={{
				flexShrink: 0,
			}}
		>
			<Row
				justify="start"
				align="center"
				gaps="8px 13px 13px 13px 8px"
				sizes="auto* 70px!"
			>
				<Controller
					name="hasCompensation"
					control={form.control}
					render={({ field }) => (
						<CheckBox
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

				<Block width="90px">
					{t([`order_page.order_form.compensation`, "Компенсация"])}
				</Block>

				<Controller
					name="compensationToWhom"
					control={form.control}
					render={({ field }) => (
						<>
							<RadioButton.RadioButton
								disabled={disabled}
								onClick={() =>
									field.onChange({
										target: {
											value: "client",
										},
									} as unknown as React.ChangeEvent<Element>)
								}
								selected={field.value === "client"}
								label={
									t([
										`order_page.order_form.to_client`,
										"Клиенту",
									]) ?? ""
								}
							/>
							<RadioButton.RadioButton
								disabled={disabled}
								onClick={() =>
									field.onChange({
										target: {
											value: "service",
										},
									} as unknown as React.ChangeEvent<Element>)
								}
								selected={field.value === "service"}
								label={
									t([
										`order_page.order_form.to_service`,
										"Службе",
									]) ?? ""
								}
							/>
						</>
					)}
				/>

				<Controller
					name="compensationAmount"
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
					name="compensationScaling"
					control={form.control}
					render={({ field }) => (
						<Select
							disabled={disabled}
							value={wrap(field.value || "percent").key}
							options={scalingOptions}
							onSelect={(option) =>
								field.onChange({
									target: {
										value: option?.value,
									},
								} as unknown as React.ChangeEvent<Element>)
							}
						/>
					)}
				/>
			</Row>

			<Row justify="start" align="center" gaps="7px 5px 6px">
				<Controller
					name="doTopUpPhone"
					control={form.control}
					render={({ field }) => (
						<CheckBox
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

				<Block width="160px">
					{t([
						`order_page.order_form.top_up_phone`,
						"Пополнен. моб. номер",
					])}
				</Block>

				<Controller
					name="phoneTopUpAmount"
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

				<Block width="90px">{t([`uah`, "грн."])}</Block>
			</Row>
		</Column>
	);
};

export default RightPart;
