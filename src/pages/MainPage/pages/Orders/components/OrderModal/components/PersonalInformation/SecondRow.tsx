/* eslint-disable func-call-spacing */
/* eslint-disable import/prefer-default-export */
import React, { FC, useCallback, useEffect, useMemo, useState } from "react";

import { Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";
import styled from "styled-components";
import { Option, Button, Row, Select, TextBox } from "uikit";
import { useDebouncedCallback } from "use-debounce/lib";
import {
	ConfirmationMethod,
	confirmationMethods,
} from "../../types/confirmationMethods";
import { maxAdditionalPhoneCount } from "../../../../../../../../redux/constants/OrdersPage/order";
import { PlusIcon } from "../../../../../../../../icons/plus";
import { MinusIcon } from "../../../../../../../../icons/minus";
import { OrderFormProps } from "../../types/FormProps";
import getCustomerByPhone from "../../../../../../../../redux/services/Order/getCustomerByPhone";
import { useTypedDispatch } from "../../../../../../../../redux/store";
import getPopularAddress from "../../../../../../../../redux/services/Customer/getPopularAddresses";

const StyledSecondRow = styled.div`
	height: 32px;
	display: grid;
	grid-template-columns: 3.3fr 1.5fr;
	gap: 8px;
`;

interface Props extends OrderFormProps {
	setTabAccept: () => void;
}

const SecondRow: FC<Props> = ({ tab, form, setTabAccept, disabled }) => {
	const { t } = useTranslation();

	// eslint-disable-next-line no-spaced-func
	const wrap = useCallback<
		(type: ConfirmationMethod) => Option<ConfirmationMethod>
	>(
		(type) => ({
			key: type,
			value: type,
			label: t([
				`order_page.order_form.confirmation_methods.${type}`,
				type,
			]),
		}),
		[t],
	);

	const dispatch = useTypedDispatch();

	const cleanupCustomer = useCallback(() => {
		form.setValue("totalRideCount", 0);
		form.setValue("rideNumber", 1);
		form.setValue("fullName", "");
		form.setValue("additionalPhones", []);
	}, [form.watch]);

	// TODO: add country code checking in phone
	const debounceCustomerSearch = useDebouncedCallback((raw) => {
		const phone = raw?.trim() || "";
		const phoneNumber = phone
			.split("")
			.filter((a) => Number.isFinite(+a))
			.join("");

		if (phoneNumber.length) {
			const result: any = dispatch(getCustomerByPhone(phoneNumber));
			result
				.then(async (data) => {
					if (!data) {
						throw new Error("Not found");
					}

					const popularAddresses = await getPopularAddress(
						data.id,
						tab.state.defaultCity.value,
					);

					if (popularAddresses) {
						tab.setState({
							...tab.state,
							popularAddresses,
						});
					}
					const trips = data.orders.length;
					form.setValue("totalRideCount", trips);
					form.setValue("rideNumber", trips + 1);
					form.setValue("fullName", data.person.name);
					form.setValue(
						"additionalPhones",
						data.person.phones.slice(1).map((item) => item.number),
					);
					tab.setState({ ...tab.state, customerId: data.id });
				})
				.catch(() => cleanupCustomer());
		} else {
			cleanupCustomer();
		}
	}, 300);

	const options = useMemo(
		() => confirmationMethods.map((type) => wrap(type)),
		[wrap],
	);

	const [apCount, setAPCount] = useState(1);

	useEffect(() => {
		const value = form.getValues().phone;
		if (value?.length) {
			debounceCustomerSearch(value);
		}
	}, [form.getValues().phone]);

	useEffect(() => {
		const subscriber = form.watch((data) => {
			setAPCount(data.additionalPhones?.length ?? 1);
		});

		return () => {
			subscriber.unsubscribe();
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [form.watch]);

	return (
		<StyledSecondRow>
			<Row gaps="8px*">
				<Controller
					name="phone"
					control={form.control}
					render={({ field }) => (
						<TextBox.TextBox
							type={"number"}
							disabled={disabled}
							error={!tab.validator.phone ? "error" : undefined}
							placeholder={
								t([
									`order_page.order_form.phone_number`,
									"Номер телефона",
								]) || ""
							}
							value={String(field.value ?? "")}
							onBlur={setTabAccept}
							autoFocus
							onChange={(value) => {
								debounceCustomerSearch(value);
								field.onChange(value);
							}}
						/>
					)}
				/>

				{Array(apCount)
					.fill(null)
					.map((_, i) => (
						<Row key={i} gaps="8px*">
							<Controller
								name={`additionalPhones.${i}`}
								control={form.control}
								render={({ field }) => (
									<TextBox.TextBox
										type={"number"}
										disabled={disabled}
										placeholder={
											t([
												`order_page.order_form.additional_phone`,
												"Доп. телефон",
											]) || ""
										}
										value={String(field.value ?? "")}
										onChange={(value) => {
											field.onChange(value);
										}}
									/>
								)}
							/>

							{!disabled && (
								<Button.Button
									style={{
										width: "32px",
										height: "32px",
									}}
									icon={<MinusIcon />}
									onClick={() => {
										form.setValue(
											"additionalPhones",
											form
												.getValues()
												.additionalPhones?.filter(
													(__, i2) => i2 !== i,
												),
										);
									}}
								/>
							)}
						</Row>
					))}

				{!disabled && apCount < maxAdditionalPhoneCount && (
					<Button.Button
						style={{
							width: "32px",
							height: "32px",
						}}
						icon={<PlusIcon />}
						onClick={() => {
							const ap = form.getValues("additionalPhones");

							if (!ap) {
								form.setValue("additionalPhones", [""]);
							} else if (ap.length < maxAdditionalPhoneCount) {
								form.setValue("additionalPhones", [...ap, ""]);
							}
						}}
					/>
				)}
			</Row>

			<Row gaps="8px*" sizes="100px! auto*" justify="end">
				<Controller
					name="confirmationMethod"
					control={form.control}
					render={({ field }) => (
						<Select
							options={options}
							disabled={disabled}
							value={wrap(field.value || "by_code").key}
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
				<Controller
					name="code"
					control={form.control}
					render={({ field }) => (
						<TextBox.TextBox
							type={"string"}
							disabled={disabled}
							placeholder={
								t([`order_page.order_form.code`, "Код"]) || ""
							}
							value={String(field.value ?? "")}
							onChange={(value) => {
								field.onChange(value);
							}}
						/>
					)}
				/>
			</Row>
		</StyledSecondRow>
	);
};

export default SecondRow;
