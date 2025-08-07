import React, { useCallback, useEffect, useMemo, useState } from "react";

import styled from "styled-components";
import { Button, CheckBoxWithContent, Column, Row } from "uikit";
import { Controller } from "react-hook-form";
import { uniqBy } from "lodash";
import { UseCreateFormReturn } from "../../../../../../../../../../../hooks/useCreateForm";
import { TransportSchema, StyledWordWrapper } from "../../..";
import { useTypedSelector } from "../../../../../../../../../../../redux/store";
import { SVGgeneral } from "../../../../../../../../../../../utils/generalSprite";
import ListSelectModal from "../../../../../../../../../../../components/ListSelectModal";

const StyledContainer = styled.div`
	display: grid;
	/* grid-template-columns: repeat(auto-fit, minmax(208px, 1fr)); */
	grid-template-columns: 1fr 1fr 1fr 1fr;
	column-gap: 25px;
	row-gap: 15px;
`;

const StyledSection = styled(Column)`
	border: 1px solid rgb(235, 235, 235);
	border-radius: 4px;
	padding: 19px 16px;
	position: relative;

	.title {
		font-weight: 800;
		font-size: 12px;
		line-height: 18px;
		color: #21333f;
		position: absolute;
		top: -9px;
		background: #ffffff;
		padding: 0px 5px;
	}
`;

const ORDERS_OPTIONS = [
	{ name: "Телефон", id: 1 },
	{ name: "Приложение", id: 2 },
	{ name: "Сайт", id: 3 },
];

const PERMISSIONS = [
	{ label: "Оплата комиссионных через платежную систему", id: 1 },
	{ label: "Прием платежей от клиентов на личную карту / счет", id: 2 },
];

const PAYMENTS = [
	{ label: "Нал", id: 1 },
	{ label: "Безнал", id: 2 },
	{ label: "Оплата картой", id: 3 },
	{ label: "Бонусные", id: 4 },
	{ label: "Агентские", id: 5 },
];

interface Option {
	key: number;
	value: number;
	name: string;
}

interface IPartnersOptions {
	label: string;
	id: number;
	options?: Option[];
}

interface Props {
	form: UseCreateFormReturn<TransportSchema>;
	validation: any;
	[key: string]: any;
}
export default function OptionsWidget({ form }: Props) {
	const { services } = useTypedSelector(
		(state) => state.preferencesReducer.services,
	);

	const filteredServices = services.filter((item) => item.availableForCar);

	return (
		<Column gaps="23px*" style={{ padding: "26px 13px", height: "100%" }}>
			<StyledSection>
				<div className="title">Доступные услуги</div>
				<Controller
					name="options.services"
					control={form.control}
					render={({ field }) => (
						<StyledContainer>
							{filteredServices.map((item, i) => (
								<CheckBoxWithContent
									key={i}
									gap="10px"
									value={field.value?.includes(item.id)}
									onChange={() => {
										field.value?.includes(item.id)
											? field.onChange(
													field.value.filter(
														(selected) =>
															selected !==
															item.id,
													),
											  )
											: field.onChange([
													...(field.value || []),
													item.id,
											  ]);
									}}
								>
									<StyledWordWrapper>
										<span>{item.name.ru}</span>
									</StyledWordWrapper>
								</CheckBoxWithContent>
							))}
						</StyledContainer>
					)}
				/>
			</StyledSection>
		</Column>
	);
}
