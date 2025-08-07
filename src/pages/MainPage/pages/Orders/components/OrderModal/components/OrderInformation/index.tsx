import React, { FC, useState } from "react";
import styled from "styled-components";
import { Column, theme } from "uikit";
import { useTranslation } from "react-i18next";
import { paymentMethods } from "../../types/paymentMethods";
import { paymentParams } from "../../types/paymentParams";
import { tariffs } from "../../types/tariffs";
import GridItem from "./GridItem";
import GridItemSelect from "./GridItemSelect";
import TimeSelect from "../../../../../../../../components/TimeSelect";
import { OrderFormProps } from "../../types/FormProps";
import ListSelectModal from "../../../../../../../../components/ListSelectModal";

const StyledGrid = styled.div`
	display: grid;
	grid-template-columns: repeat(4, 1fr);
	grid-template-areas:
		"time payment tariff params"
		"class class services services";
	background-color: ${theme.colors.background_color};
	padding: 8px 12px;
	gap: 8px;
`;

const OrderInformation: FC<OrderFormProps> = ({ tab, form, disabled }) => {
	const { t } = useTranslation();

	return (
		<StyledGrid>
			<GridItem
				area="time"
				tkey={["order_page.order_form.time", "Время"]}
				name="scheduledTime"
				control={form.control}
				render={({ field }) => (
					<TimeSelect
						disabled={disabled}
						value={field.value ? new Date(field.value) : null}
						onChange={(value) => {
							field.onChange({
								target: {
									value: value ? Number(value) : null,
								},
							} as unknown as React.ChangeEvent<Element>);
						}}
						displayModal={tab.state.modals.time}
						onChangeDisplayModal={(display) => {
							tab.setState((prev) => ({
								...prev,
								modals: {
									...prev.modals,
									time: !!display,
								},
							}));
						}}
					/>
				)}
			/>

			<GridItemSelect
				area="payment"
				disabled={disabled}
				tkey={["order_page.order_form.payment", "Оплата"]}
				name="paymentMethod"
				control={form.control}
				options={paymentMethods}
			/>

			<GridItemSelect
				area="tariff"
				disabled={disabled}
				tkey={["order_page.order_form.tariff", "Тариф"]}
				name="tariff"
				control={form.control}
				options={tariffs}
			/>

			<GridItemSelect
				area="params"
				disabled={disabled}
				tkey={["order_page.order_form.params", "Параметры"]}
				name="params"
				control={form.control}
				options={paymentParams}
			/>

			<GridItem
				area="class"
				tkey={["order_page.order_form.class", "Класс"]}
				name="taxiClass"
				control={form.control}
				render={({ field }) => (
					<>
						<Column
							justify="center"
							align="space-between"
							style={{
								width: "auto",
								height: "32px",
								paddingInline: "10px",
								backgroundColor: disabled
									? theme.colors.disabled_filled
									: "white",
								border: `1px solid ${theme.colors.color_border_basic}`,
								borderRadius: "5px",
								cursor: "pointer",
							}}
							onClick={() => {
								if (!disabled)
									tab.setState((prev) => ({
										...prev,
										modals: {
											...prev.modals,
											classes: true,
										},
									}));
							}}
						>
							<pre
								style={{
									overflow: "hidden",
									cursor: "pointer",
								}}
							>
								<>
									{field.value &&
										field.value
											.map((item) => item.name)
											.join(", ")}
								</>
							</pre>
						</Column>
						{tab.state.modals.classes && (
							<ListSelectModal
								title="Класс авто"
								value={field.value}
								options={tab.state.classes.map((item) => ({
									name: item.name,
									value: item.id,
								}))}
								onSubmit={(value) => {
									field.onChange({
										target: {
											value,
										},
									} as unknown as React.ChangeEvent<Element>);

									tab.setState((prev) => ({
										...prev,
										modals: {
											...prev.modals,
											classes: false,
										},
									}));
								}}
								onClose={() =>
									tab.setState((prev) => ({
										...prev,
										modals: {
											...prev.modals,
											classes: false,
										},
									}))
								}
							/>
						)}
					</>
				)}
			/>

			<GridItem
				area="services"
				tkey={["order_page.order_form.services", "Услуги"]}
				name="services"
				control={form.control}
				render={({ field }) => (
					<>
						<Column
							justify="center"
							align="space-between"
							style={{
								width: "auto",
								height: "32px",
								paddingInline: "10px",
								backgroundColor: disabled
									? theme.colors.disabled_filled
									: "white",
								border: `1px solid ${theme.colors.color_border_basic}`,
								borderRadius: "5px",
								cursor: "pointer",
							}}
							onClick={() => {
								if (!disabled)
									tab.setState((prev) => ({
										...prev,
										modals: {
											...prev.modals,
											services: true,
										},
									}));
							}}
						>
							<pre
								style={{
									color: field.value
										? theme.colors.primary
										: theme.colors.disabled_text,
									overflow: "hidden",
									cursor: "pointer",
								}}
							>
								{field.value
									? field.value
											.map((item) => item?.name)
											.join(", ")
									: t("none")}
							</pre>
						</Column>
						{tab.state.modals.services && (
							<ListSelectModal
								title="Услуги"
								value={field.value}
								options={tab.state.services.map((item) => ({
									name: item.name,
									value: item.id,
								}))}
								onSubmit={(value) => {
									console.log(value);
									field.onChange({
										target: {
											value,
										},
									} as unknown as React.ChangeEvent<Element>);

									tab.setState((prev) => ({
										...prev,
										modals: {
											...prev.modals,
											services: false,
										},
									}));
								}}
								onClose={() =>
									tab.setState((prev) => ({
										...prev,
										modals: {
											...prev.modals,
											services: false,
										},
									}))
								}
							/>
						)}
					</>
				)}
			/>
		</StyledGrid>
	);
};

export default OrderInformation;
