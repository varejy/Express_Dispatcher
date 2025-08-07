import React, { useRef } from "react";
import { useTranslation } from "react-i18next";
import { DatePicker, TimeInput, Column, RadioButton, Row, Flex } from "uikit";
import useKeyBind from "../../hooks/useKeyBind";
import { maxDate, maxTime } from "../../utils/clampDate";
import { InputModalContent } from "../InputModals/BaseInputModal";
import { ScheduledTime } from "./scheduledTime";
import useDatePickerLocale from "../../hooks/useDatePickerLocale";

const TimeSelectModal: InputModalContent<ScheduledTime> = ({
	value,
	setValue,
	submit,
	cancel,
}) => {
	const { t } = useTranslation();
	const datePicker = useRef<HTMLInputElement | null>(null);

	useKeyBind(["Enter"], () => {
		submit();
	});
	useKeyBind(["Escape"], cancel);

	return (
		<div
			style={{
				// borderRadius: "15px",
				backgroundColor: "white",
			}}
		>
			<Column
				gaps="10px*"
				style={{
					padding: "15px",
				}}
			>
				{/* <Row justify="space-between" align="center">
					{t([`order_page.order_form.order_time`, "Время заказа"]) ??
						""}
					<div
						role="button"
						tabIndex={-1}
						style={{ cursor: "pointer" }}
						onClick={(e) => {
							e.stopPropagation();
							onCancel();
						}}
					>
						<CloseIcon fill={theme.colors.primary} />
					</div>
				</Row> */}

				<RadioButton.RadioButton
					selected={value.on === "now"}
					label={
						t([
							`order_page.order_form.order_time.now`,
							"На сейчас",
						]) ?? ""
					}
					onClick={() => {
						setValue((prev) => ({
							...prev,
							on: "now",
						}));
					}}
				/>

				<RadioButton.RadioButton
					selected={value.on === "later"}
					label={
						t([
							`order_page.order_form.order_time.later`,
							"Предварительный заказ",
						]) ?? ""
					}
					onClick={() => {
						setValue((prev) => ({
							...prev,
							on: "later",
						}));
					}}
					content={
						<Flex
							dir="column-reverse"
							gaps="10px*"
							style={{ paddingTop: "5px" }}
						>
							<Row align="center" gaps="5px">
								<div>
									{t([`order_page.order_form.time`, "Время"])}
									:
								</div>
								<TimeInput
									autoFocus
									value={value.time}
									onChange={(time) => {
										setValue((prev) => ({
											...prev,
											time: time
												? maxTime(time, new Date())
												: new Date(),
										}));
									}}
									// onSubmit={() => datePicker.current?.focus()}
								/>
							</Row>

							<DatePicker
								locale={useDatePickerLocale()}
								ref={datePicker}
								minDate={new Date()}
								value={value.time}
								onChange={(date) => {
									if (!date) return;

									const newDate = value.time
										? new Date(value.time)
										: new Date();
									newDate.setFullYear(date.getFullYear());
									newDate.setMonth(date.getMonth());
									newDate.setDate(date.getDate());

									setValue((prev) => ({
										...prev,
										time: maxDate(newDate, new Date()),
									}));
								}}
							/>
						</Flex>
					}
				/>
			</Column>

			{/* <StyledButton
				onClick={(e) => {
					e.stopPropagation();
					submit();
				}}
			>
				{t([`confirm`, "Подтвердить"]) ?? ""}
			</StyledButton> */}
		</div>
	);
};
export default TimeSelectModal;
