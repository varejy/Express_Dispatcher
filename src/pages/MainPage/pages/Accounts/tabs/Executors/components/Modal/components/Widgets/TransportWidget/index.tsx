import React, { FC, useCallback, useEffect, useMemo, useState } from "react";

import styled from "styled-components";
import { Column, Row, TypographyHeader, Button } from "uikit";
import { Controller } from "react-hook-form";
import { isBoolean } from "lodash";
import { UseCreateFormReturn } from "../../../../../../../../../../../hooks/useCreateForm";
import { ExecutorSchema, StyledWordWrapper } from "../../..";
import Card from "./components/Card";
import SelectModal from "./components/CarsModal";
import {
	useTypedDispatch,
	useTypedSelector,
} from "../../../../../../../../../../../redux/store";
import TransportModal from "../../../../../../Transport/components/Modal";
import createTransport from "../../../../../../../../../../../redux/services/Accounts/Transports/createTransport";
import FieldsContainer from "../../../../../../../../../../../components/FieldsContainer";
import updateTransport from "../../../../../../../../../../../redux/services/Accounts/Transports/updateTransport";

export const EmptySpan = styled.div`
	color: #21333f;
	height: 100%;
	width: 100%;
	display: flex;
	justify-content: center;
	align-items: center;
`;

export const StyledSection = styled(Column)`
	border: 1px solid rgb(235, 235, 235);
	border-radius: 4px;
	padding: 19px 16px;
	height: 100%;
	position: relative;

	#title {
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

interface Props {
	form: UseCreateFormReturn<ExecutorSchema>;
	validation: any;
	[key: string]: any;
}
export default function TransportsWidget({ form, validation }: Props) {
	const [selectModalVisible, setSelectModalVisible] = useState(false);
	const [createModalVisible, setCreateModalVisible] = useState<
		boolean | { [key: string]: any }
	>(false);

	const dispatch = useTypedDispatch();
	const { transports } = useTypedSelector(
		(state) => state.accountsReducer.transportsReducer,
	);

	const [cards, setCards] = useState<any[]>([]);

	useEffect(() => {
		const subscriber = form.watch((data) => {
			if (data.transport) {
				setCards(
					!data.transport.carIds?.length ? [] : data.transport.carIds,
				);
			}
		});

		return () => {
			subscriber.unsubscribe();
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [form.watch]);

	useEffect(() => {
		setCards(form.getValues().transport.carIds || []);
	}, []);

	const cardsComponent = useMemo(
		() =>
			cards.map((item) => (
				<Card
					key={item}
					handleDelete={(id) => {
						const newValues = cards.filter(
							(cardId) => cardId !== id,
						);
						setCards(newValues);
						form.setValue("transport.carIds", newValues);
					}}
					car={transports.find((car) => car.id === item)}
					handleEdit={(card) => {
						setCreateModalVisible(card);
					}}
				/>
			)),
		[cards, transports],
	);
	const emptyTextVisible = cards.length !== 0;

	return (
		<Column gaps="23px*" style={{ padding: "19px 13px", height: "100%" }}>
			<Row justify="flex-end">
				<Row gaps="12px*">
					<Button.Button
						onClick={() => setCreateModalVisible((value) => !value)}
						text="Добавить"
						variant="primary"
					/>
					<Button.Button
						onClick={() => setSelectModalVisible((value) => !value)}
						text="Выбрать"
						variant="primary"
					/>
				</Row>
			</Row>
			<StyledSection>
				<div id="title">Назначенный транспорт</div>
				{!emptyTextVisible ? (
					<EmptySpan>Нет назначенных автомобилей</EmptySpan>
				) : (
					<Column gaps="12px*">{cardsComponent}</Column>
				)}
			</StyledSection>
			{selectModalVisible && (
				<Controller
					name="transport.carIds"
					control={form.control}
					render={({ field }) => (
						<SelectModal
							setSelected={(values) => field.onChange(values)}
							selected={field.value || []}
							cancel={() => setSelectModalVisible(false)}
							save={(values) => {
								field.onChange(values);
								setSelectModalVisible(false);
							}}
						/>
					)}
				/>
			)}
			{createModalVisible && (
				<TransportModal
					type="subModal"
					value={createModalVisible}
					onClose={() => setCreateModalVisible(false)}
					onSubmit={async (values) => {
						const result = isBoolean(createModalVisible)
							? await dispatch(createTransport(values))
							: await dispatch(
									updateTransport(
										createModalVisible.id,
										values,
									),
							  );
						if (result && isBoolean(createModalVisible)) {
							const { id } = result as unknown as { id: number };
							setCards((state) =>
								[...state, id].filter((i) => i),
							);
							form.setValue(
								"transport.carIds",
								[...cards, id].filter((i) => i),
							);
						}
						setCreateModalVisible(false);
					}}
				/>
			)}
		</Column>
	);
}
