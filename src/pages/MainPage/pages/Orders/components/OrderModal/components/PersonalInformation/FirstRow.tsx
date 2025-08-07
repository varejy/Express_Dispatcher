import React, { FC, useCallback, useMemo } from "react";

import { Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";
import styled from "styled-components";
import {
	Button,
	InputBorders,
	InputGroup,
	Row,
	Select,
	TextBox,
	Option,
	theme,
} from "uikit";

import { AvatarIcon } from "../../../../../../../../icons/user-avatar-filled";
import {
	TransportationType,
	transportationTypes,
} from "../../types/transportationTypes";
import { WalletIcon } from "../../../../../../../../icons/wallet";
import { OrderFormProps } from "../../types/FormProps";

const StyledFirstRow = styled(Row)`
	height: 32px;
	flex: 1 1 0;
	/* grid-template-columns: auto 1fr 1fr auto auto; */
`;

const FirstRow: FC<OrderFormProps> = ({ form, disabled }) => {
	const { t } = useTranslation();

	// eslint-disable-next-line no-spaced-func, func-call-spacing
	const wrap = useCallback<
		(type: TransportationType) => Option<TransportationType>
	>(
		(type) => ({
			key: type,
			value: type,
			label: t([
				`order_page.order_form.transportation_types.${type}`,
				type,
			]),
		}),
		[t],
	);

	const options = useMemo(
		() => transportationTypes.map((type) => wrap(type)),
		[wrap],
	);

	const userBalance = 1234.5;

	return (
		<StyledFirstRow gaps="8px*" sizes="150px! auto*">
			<Controller
				name="transportationType"
				control={form.control}
				render={({ field }) => (
					<Select
						disabled={disabled}
						options={options}
						value={wrap(field.value || "passenger").key}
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

			<div style={{ flexGrow: 1 }}>
				<InputGroup.InputGroup disabled={disabled}>
					<InputBorders.InputBorders>
						<Controller
							name="company"
							control={form.control}
							render={({ field }) => (
								<div style={{ flexGrow: 1 }}>
									<TextBox.TextBox
										disabled={disabled}
										hasBorders={false}
										hasPaddings={false}
										placeholder={
											t([
												`order_page.order_form.company`,
												"Контрагент",
											]) ?? ""
										}
										value={String(field.value ?? "")}
										onChange={(value) =>
											field.onChange({
												target: { value },
											} as unknown as React.ChangeEvent<Element>)
										}
									/>
								</div>
							)}
						/>
					</InputBorders.InputBorders>

					<InputBorders.InputBorders>
						<Row
							gaps="5px*"
							style={{
								color: theme.colors.success,
								wordWrap: "normal",
								whiteSpace: "nowrap",
								overflow: "hidden",
								textOverflow: "ellipsis",
							}}
						>
							{t([`noncash`, "БН"])}
							<WalletIcon fill="currentColor" />
							{`${userBalance.toFixed(2)} ${t([`uah`, "грн."])}`}
						</Row>
					</InputBorders.InputBorders>
				</InputGroup.InputGroup>
			</div>
			<div style={{ flexGrow: 1 }}>
				<Controller
					name="fullName"
					control={form.control}
					render={({ field }) => (
						<TextBox.TextBox
							type={"string"}
							disabled={disabled}
							placeholder={
								t([`order_page.order_form.full_name`, "ФИО"]) ||
								""
							}
							value={String(field.value ?? "")}
							onChange={(value) => {
								field.onChange({
									target: { value },
								} as unknown as React.ChangeEvent<Element>);
							}}
						/>
					)}
				/>
			</div>
			<Button.Button
				icon={<AvatarIcon />}
				variant="secondary"
				style={{
					width: "32px",
					height: "32px",
					padding: 0,
					backgroundColor: theme.colors.text_placeholder,
				}}
			/>
			<Button.Button
				icon={<AvatarIcon />}
				variant="primary"
				style={{
					width: "32px",
					height: "32px",
					padding: 0,
				}}
			/>
		</StyledFirstRow>
	);
};

export default FirstRow;
