/* eslint-disable no-shadow */

import React, { FC, useCallback, useMemo } from "react";

import { Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Option, CheckBox, Column, Row, Select, Stepper } from "uikit";
import { Scaling, scaling } from "../../types/scaling";
import { Block } from "../TextMods";
import { OrderFormProps } from "../../types/FormProps";

const LeftPart: FC<OrderFormProps> = ({ form, disabled }) => {
	const { t } = useTranslation();

	const wrap = useCallback<(currency: Scaling) => Option<Scaling>>(
		(scaling) => ({
			key: scaling,
			value: scaling,
			label: String(t([scaling, scaling === "percent" ? "%" : scaling])),
		}),
		[t],
	);

	const scalingOptions = useMemo(() => scaling.map(wrap), [wrap]);

	return (
		<Column
			gaps="5px*"
			style={{
				flexGrow: 1,
				flexShrink: 1,
			}}
		>
			<Row
				style={{
					flexGrow: 1,
				}}
				justify="start"
				align="center"
				sizes="auto* 70px!"
				gaps="10px 0 8px"
			>
				<Controller
					name="hasExtraCharge"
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
					{t([`order_page.order_form.extra_charge`, "Наценка"])}
				</Block>

				<Controller
					name="extraCharge"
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
					name="extraChargeScaling"
					control={form.control}
					render={({ field }) => (
						<Select
							disabled={disabled}
							options={scalingOptions}
							value={wrap(field.value || "percent").key}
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

			<Row
				style={{
					flexGrow: 1,
				}}
				justify="start"
				align="center"
				gaps="10px 0"
			>
				<Controller
					name="hasDiscount"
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
					{t([`order_page.order_form.discount_plan`, "Скидка"])}
				</Block>

				<Controller
					name="discount"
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
		</Column>
	);
};

export default LeftPart;
