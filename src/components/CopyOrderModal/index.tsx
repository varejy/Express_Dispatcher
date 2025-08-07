/* eslint-disable import/prefer-default-export */
/* eslint-disable no-shadow */
import React, { FC, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import Draggable from "react-draggable";
import { useTranslation } from "react-i18next";
import styled from "styled-components";
import { RadioButton, Row, Stepper } from "uikit";
import classNames from "classnames";
import { SVGgeneral } from "../../utils/generalSprite";
import useKeyBind from "../../hooks/useKeyBind";
import { useTypedDispatch, useTypedSelector } from "../../redux/store";
import copyOrder from "../../redux/services/Order/copyOrder";

const StyledWrapper = styled.div`
	position: fixed;
	z-index: 999999999999999;
	border-radius: 5px;
	width: 320px;
	top: calc((100% - 280px) / 2);
	left: calc((100% - 270px) / 2);
	box-shadow: 0px 3px 14px rgba(0, 0, 0, 0.2);
	animation: opacity 1s;

	.header {
		width: 100%;
		height: 31px;
		background-color: #21333f;
		border-radius: 5px 5px 0px 0px;
		font-weight: bold;
		font-size: 12px;
		line-height: 16px;
		cursor: default;
		padding: 0 5px;
		color: #ffffff;
	}

	.displayFlexSpaceB {
		display: flex;
		justify-content: space-around;
		align-items: center;
	}

	.headerContent {
		width: 95%;
	}

	.dropButton {
		width: 12px;
		height: 12px;
		cursor: grab;
	}

	.closeButton {
		cursor: pointer;
		width: 11.64px;
		height: 11.64px;
		margin-right: 5px;
	}

	.titleWrapper {
		display: flex;
		gap: 2px;
	}

	.title {
		font-weight: 700;
		font-size: 14px;
		line-height: 21px;
		color: #fff;
	}
	.subtitle {
		font-style: normal;
		font-weight: 600;
		font-size: 12px;
		line-height: 24px;
		color: #fff;
	}
`;

const StyledHeader = styled.div`
	height: 50px;
	display: flex;
	flex-direction: column;
	padding: 12px 16px;
	justify-content: space-between;
	background: #ffffff;
	border-bottom: 1px solid black;

	.mainTitle {
		font-style: normal;
		font-weight: 600;
		font-size: 16px;
		line-height: 17px;
		color: black;
	}
`;

const StyledContent = styled.div`
	background: #ffffff;

	.row {
		font-style: normal;
		font-weight: 400;
		font-size: 14px;
		line-height: 17px;
		color: #21333f;
		padding: 12px 16px;
	}
`;

const StylesFooter = styled.div`
	display: flex;
`;

const StyledButton = styled.div`
	font-style: normal;
	font-weight: 600;
	font-size: 14px;
	line-height: 18px;
	color: #ffffff;
	width: 100%;

	& > div {
		cursor: pointer;
		display: flex;
		align-items: center;
		text-align: center;
		justify-content: center;
		width: 100%;
		height: 40px;
	}

	.blue {
		border-radius: 0 0 0 5px;
		background: #03a9f4;
	}
	.red {
		border-radius: 0 0 5px 0;
		background: #f83528;
	}
`;

interface Props {
	onClose: () => void;
}
export const CopyOrderModal: FC<Props> = ({ onClose }) => {
	const { control, getValues } = useForm();
	const [activeInput, getActiveInput] = useState(true);
	const activeOrder = useTypedSelector(
		(state) => state.ordersPageReducer.activeOrder,
	);
	const { t } = useTranslation();
	const dispatch = useTypedDispatch();

	const onPointsChange = (data) => {
		const points = data.points || "all";
		const copies = data.copies || 1;

		let value = -1;
		if (points === "none") value = 0;
		if (points === "first") value = data.takeFirst;

		dispatch(
			copyOrder(activeOrder.id, {
				copies,
				options: {
					points: value,
				},
			}),
		);
	};

	useKeyBind(["Escape"], () => {
		onClose();
	});

	useKeyBind(["Enter"], () => {
		onPointsChange(getValues());
		onClose();
	});

	return (
		<Draggable handle="#dragButton">
			<StyledWrapper>
				<div
					style={{
						background: "theme.headerBgColor",
					}}
					className={classNames("header", "displayFlexSpaceB")}
				>
					<div id="dragButton">
						<SVGgeneral className="dropButton" id="drag_icon" />
					</div>
					<span
						className={classNames(
							"displayFlexSpaceB",
							"headerContent",
						)}
					>
						<div className="title">
							<div className="titleWrapper">
								<div className="title">
									{t([
										"order_close_modal.title",
										"Копировать заказ",
									])}
								</div>
								<div className="subtitle">{`№${activeOrder.id}`}</div>
							</div>
						</div>
					</span>
					<div aria-hidden onClick={onClose} className="closeButton">
						<SVGgeneral
							id="cancelbuttonicon"
							style={{
								fill: "#FFF",
							}}
						/>
					</div>
				</div>
				<StyledHeader>
					<Row justify="space-between" align="center" gaps="8px">
						<div className="mainTitle">
							{t(["order_close_modal.title", "Количество копий"])}
						</div>
						<Controller
							name="copies"
							control={control}
							render={({ field }) => (
								<Stepper
									autoFocus
									id="copies"
									value={field.value || 1}
									onChange={(value) =>
										field.onChange({
											target: { value },
										})
									}
								/>
							)}
						/>
					</Row>
				</StyledHeader>
				<StyledContent>
					<Controller
						name="points"
						control={control}
						render={({ field }) => (
							<>
								<div className="row">
									<RadioButton.RadioButton
										defaultSelected={activeInput}
										onClick={() => {
											field.onChange("all");
											getActiveInput(false);
										}}
										selected={
											field.value === "all" || activeInput
										}
										label="Копировать все точки заказа"
									/>
								</div>
								<div className="row">
									<Row
										justify="start"
										align="center"
										gaps="7px"
									>
										<RadioButton.RadioButton
											// TODO: Get required points count from settings
											disabled
											onClick={() => {
												// field.onChange("none");
												// getActiveInput(false);
											}}
											selected={field.value === "none"}
											label="Копировать без точек"
										/>
									</Row>
								</div>
								<div className="row">
									<Row
										justify="start"
										align="center"
										gaps="7px"
									>
										<RadioButton.RadioButton
											onClick={() => {
												field.onChange("first");
												getActiveInput(false);
											}}
											selected={field.value === "first"}
											label="Копировать первые"
										/>
										<Controller
											name="takeFirst"
											control={control}
											render={({ field }) => (
												<Stepper
													value={field.value}
													onChange={(value) =>
														field.onChange({
															target: { value },
														})
													}
												/>
											)}
										/>
									</Row>
								</div>
							</>
						)}
					/>
				</StyledContent>
				<StylesFooter>
					<StyledButton onClick={() => onClose()}>
						<div className="blue">Отменить</div>
					</StyledButton>
					<StyledButton
						onClick={() => {
							onPointsChange(getValues());
							onClose();
						}}
					>
						<div className="red">Копировать заказ</div>
					</StyledButton>
				</StylesFooter>
			</StyledWrapper>
		</Draggable>
	);
};
