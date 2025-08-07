import React, { memo, useEffect, useMemo, useState } from "react";

import styled from "styled-components";
import { Column, Row, TypographyHeader, Button } from "uikit";
import { Controller } from "react-hook-form";
import { isBoolean } from "lodash";
import { UseCreateFormReturn } from "../../../../../../../../../../../hooks/useCreateForm";
import { TransportSchema } from "../../..";
import Card from "./components/Card";
import SelectModal from "./components/CarsModal";
import {
	useTypedDispatch,
	useTypedSelector,
} from "../../../../../../../../../../../redux/store";
import ExecutorsModal from "../../../../../../Executors/components/Modal";
import createExecutor from "../../../../../../../../../../../redux/services/Accounts/Executors/createExecutor";
import { EmptySpan } from "../../../../../../Executors/components/Modal/components/Widgets/TransportWidget";
import updateTransport from "../../../../../../../../../../../redux/services/Accounts/Transports/updateTransport";
import updateExecutor from "../../../../../../../../../../../redux/services/Accounts/Executors/updateExecutor";

const StyledTitle = styled(TypographyHeader.Header)`
	color: #21333f;
	margin-bottom: 0 !important;
`;

const StyledSection = styled(Column)`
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
	form: UseCreateFormReturn<TransportSchema>;
	validation: any;
	[key: string]: any;
}
export default function ExecutorsWidget({ form, validation }: Props) {
	const [selectModalVisible, setSelectModalVisible] = useState(false);
	const [createModalVisible, setCreateModalVisible] = useState<
		boolean | { [key: string]: any }
	>(false);

	const dispatch = useTypedDispatch();
	const executors = useTypedSelector(
		(state) => state.accountsReducer.executorsReducer.executors,
	);

	const [cards, setCards] = useState<any[]>([]);

	useEffect(() => {
		const subscriber = form.watch((data) => {
			if (data.executors) {
				setCards(
					!data.executors.executorIds?.length
						? []
						: data.executors.executorIds,
				);
			}
		});

		return () => {
			subscriber.unsubscribe();
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [form.watch]);

	useEffect(() => {
		if (executors.length) {
			setCards(form.getValues().executors.executorIds || []);
		}
	}, [executors]);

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
						form.setValue("executors.executorIds", newValues);
					}}
					handleEdit={(card) => {
						setCreateModalVisible(card);
					}}
					car={executors.find((car) => car.id === item)}
				/>
			)),
		[cards, executors],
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
				<div id="title">Назначенные исполнители</div>
				{!emptyTextVisible ? (
					<EmptySpan>Нет назначенных исполнителей</EmptySpan>
				) : (
					<Column gaps="12px*">{cardsComponent}</Column>
				)}
			</StyledSection>
			{selectModalVisible && (
				<Controller
					name="executors.executorIds"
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
			{createModalVisible !== false && (
				<ExecutorsModal
					type="subModal"
					value={createModalVisible}
					onClose={() => setCreateModalVisible(false)}
					onSubmit={async (values) => {
						const result = isBoolean(createModalVisible)
							? await dispatch(createExecutor(values))
							: await dispatch(
									updateExecutor(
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
								"executors.executorIds",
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
