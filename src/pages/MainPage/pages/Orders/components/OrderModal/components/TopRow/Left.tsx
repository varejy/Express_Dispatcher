/* eslint-disable react/require-default-props */

import React, { FC, useCallback, useMemo } from "react";

import styled from "styled-components";
import { useTranslation } from "react-i18next";
import { theme, Row, Select } from "uikit";
import moment from "moment";
import { Controller } from "react-hook-form";
import ClockIcon from "../../../../../../../../icons/time-five";
import { Schema } from "../../../../../../../../redux/constants/OrdersPage/order";
import { CityIcon } from "../../../../../../../../icons/city";
import { UseCreateFormReturn } from "../../../../../../../../hooks/useCreateForm";
import { useTypedSelector } from "../../../../../../../../redux/store";
import { Tab } from "../../types/Tab";
import { OrderFormProps } from "../../types/FormProps";

const AccentText = styled.span`
	color: ${theme.colors.accent};
`;

const Pre = styled.pre`
	overflow: visible;
`;

const Left: FC<OrderFormProps> = ({ tab, form, disabled }) => {
	const { t } = useTranslation();

	const companies = useTypedSelector(
		(state) => state.ordersPageReducer.companies,
	);

	const companyWrap = useCallback(
		(company) => ({
			key: company?.id,
			value: company?.id,
			label: company?.name?.ru,
		}),
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[companies],
	);

	const companiesOptions = useMemo(
		() => companies.items.map((company) => companyWrap(company)),
		[companyWrap, companies],
	);

	const taxiServiceWrap = useCallback(
		(service) => ({
			key: service?.id,
			value: service?.id,
			label: service?.settlement?.ru,
		}),
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[companies],
	);
	const taxiServiceOptions = useMemo(
		() =>
			companies.items
				.find((item) => item.id === (form.getValues().companyID || 1))
				?.taxiServices.map((service) => taxiServiceWrap(service)),
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[form.watch("companyID")],
	);

	const allTaxiServices = companies.items.length
		? companies.items
				.map((item) =>
					item.taxiServices.map((service) => ({
						...service,
						companyID: item.id,
					})),
				)
				.flat()
		: [];

	return (
		<Row
			gaps="11px 17px*"
			sizes="auto* 1fr*2 auto 150px"
			align="center"
			style={{
				height: "32px",
				overflow: "visible",
			}}
			maxedWidth
		>
			<ClockIcon fill={theme.colors.primary} />

			<Controller
				name="createdAt"
				control={form.control}
				render={({ field }) => (
					<Pre>
						{`${t([
							`order_page.order_form.order_time.title`,
							"Время заказа",
						])}: `}
						<AccentText>
							{moment(field.value).format("HH:mm:ss")}
						</AccentText>
					</Pre>
				)}
			/>

			<Pre>
				{`${t([
					`order_page.order_form.current_ride_number`,
					"№ текущей поездки",
				])}: `}
				<AccentText>
					<Controller
						name="rideNumber"
						control={form.control}
						render={({ field }: any) => field.value}
					/>
				</AccentText>
			</Pre>

			<Pre>
				{`${t([
					`order_page.order_form.total_rides`,
					"Всего поездок",
				])}: `}
				<AccentText>
					<Controller
						name="totalRideCount"
						control={form.control}
						render={({ field }: any) => field.value}
					/>
				</AccentText>
			</Pre>

			<Controller
				name="companyID"
				control={form.control}
				render={({ field }) => (
					<Select
						disabled={disabled}
						options={companiesOptions}
						value={
							companyWrap(
								companies.items.find(
									(item) => item.id === (field.value || 1),
								),
							).key
						}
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
				name="taxiServiceId"
				control={form.control}
				render={({ field }) => (
					<Select
						disabled={disabled}
						options={taxiServiceOptions}
						value={
							field.value
								? companies.items
										.find(
											(item) =>
												item.id ===
												form.getValues("companyID"),
										)
										.taxiServices?.find(
											(item) => item.id === field.value,
										)?.id
								: companies.items.find(
										(item) =>
											item.id ===
											form.getValues("companyID"),
								  ).taxiServices?.[0]?.id
						}
						onSelect={(option) => {
							const foundedOption = allTaxiServices.find(
								(item) => item.id === (option?.value || 1),
							);
							tab.setState({
								...tab.state,
								defaultCity: {
									value: foundedOption.settlement.ru,
									settlement: foundedOption.settlement.ru,
									coordinates: foundedOption.settlementPoint,
								},
							});
							field.onChange({
								target: {
									value: option?.value,
								},
							} as unknown as React.ChangeEvent<Element>);
						}}
					/>
				)}
			/>

			<div style={{ flexShrink: 0 }}>
				<CityIcon />
			</div>

			<Controller
				name="city"
				control={form.control}
				render={() => (
					<span>
						{tab?.state?.defaultCity?.value || t("no_city_chosen")}
					</span>
				)}
			/>
		</Row>
	);
};

export default Left;
