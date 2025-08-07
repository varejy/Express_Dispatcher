/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable no-shadow */

import React, {
	Dispatch,
	Key,
	RefAttributes,
	memo,
	useCallback,
	useMemo,
	useState,
} from "react";
import {
	CheckBoxWithContent,
	Column,
	MultilineTextBox,
	Row,
	Select,
	Stepper,
	TextBox,
	react,
	useRefWithSetter,
} from "uikit";
import Language from "../../../../../../../../../../../../services/Language";
import FieldsContainer from "../../../../../../../../../../../../components/FieldsContainer";
import useObjectEditor from "../../../../../../../../../../../../hooks/useObjectEditor";
import InternalController from "./Controller";
import TabRoot from "../TabRoot";
import LabeledField from "../../../../../../../../../../../../components/LabeledField";
import { openAndCloseTypeOptions } from "./constants";
import Access from "./components/Access";
import WorkShift from "../../../../../../../../../../../../services/WorkShift";
import Button from "./components/Button";

const MainTab = memo(
	react.withController<MainTab.PropsBase, MainTab.Controller>(
		({ controller, value, disabled, visible, onChange }) => {
			const [accessRef, setAccessRef] =
				useRefWithSetter<Access.Ref | null>(null);

			const valueEditor = useObjectEditor(value, onChange);

			const nameValue = valueEditor.useGetter("name");

			const [nameError, setNameError] = useState(false);

			const nameOnChange = useCallback(
				(name: string) => {
					setNameError(false);

					valueEditor.set("name", name);
				},
				// eslint-disable-next-line react-hooks/exhaustive-deps
				[valueEditor.set],
			);

			const [openAndCloseTypeError, setOpenAndCloseTypeError] =
				useState(false);

			const openAndCloseTypeValue =
				valueEditor.useGetter("openAndCloseType");

			const setOpenAndCloseType =
				valueEditor.useSetter("openAndCloseType");

			const openAndCloseTypeOnChange = useCallback(
				(value: WorkShift.OpenAndCloseType) => {
					setOpenAndCloseTypeError(false);

					setOpenAndCloseType(value);
				},
				[setOpenAndCloseType],
			);

			const accessValue = valueEditor.usePicker([
				"companyIds",
				"taxiServiceIds",
			]);

			const accessOnChange = valueEditor.useAssigner();

			const isSpentMinuteRangeEnabledValue = valueEditor.useGetter(
				"isSpentMinuteRangeEnabled",
			);

			const isSpentMinuteRangeEnabledOnChange = valueEditor.useSetter(
				"isSpentMinuteRangeEnabled",
			);

			const toggleIsSpentMinuteRangeEnabled = valueEditor.useToggler(
				"isSpentMinuteRangeEnabled",
			);

			const minimumMinutesSpentValue = valueEditor.useGetter(
				"minimumMinutesSpent",
			);

			const minimumMinutesSpentOnChange = valueEditor.useSetter(
				"minimumMinutesSpent",
			);

			const maximumMinutesSpentValue = valueEditor.useGetter(
				"maximumMinutesSpent",
			);

			const maximumMinutesSpentOnChange = valueEditor.useSetter(
				"maximumMinutesSpent",
			);

			const isLunchTimeEnabledValue =
				valueEditor.useGetter("isLunchTimeEnabled");

			const isLunchTimeEnabledOnChange =
				valueEditor.useSetter("isLunchTimeEnabled");

			const lunchTimeValue = valueEditor.useGetter("lunchTime");

			const lunchTimeOnChange = valueEditor.useSetter("lunchTime");

			const descriptionValue = valueEditor.useGetter("description");

			const descriptionOnChange = valueEditor.useSetter("description");

			controller.setContext({
				value,

				setNameError,
				setOpenAndCloseTypeError,

				accessRef,
			});

			const firstRow = useMemo(
				() => (
					<Row gaps="8px*" sizes="1fr*">
						<LabeledField label="Название">
							<TextBox.TextBox
								value={nameValue}
								disabled={disabled}
								style={{
									minHeight: "32px",
									flex: "1 0 0",
								}}
								autoComplete="off"
								placeholder="Название"
								error={nameError}
								onChange={nameOnChange}
							/>
						</LabeledField>
						<Access
							ref={setAccessRef}
							value={accessValue}
							disabled={disabled}
							language={"uk"}
							onChange={accessOnChange}
						/>
					</Row>
				),
				[
					accessOnChange,
					accessValue,
					disabled,
					nameError,
					nameOnChange,
					nameValue,
					setAccessRef,
				],
			);

			const secondRow = useMemo(
				() => (
					<Row gaps="8px*" sizes="1fr 2fr">
						<LabeledField label="Режим открытия/закрытия смены">
							<Select
								value={openAndCloseTypeValue}
								disabled={disabled}
								style={{
									minHeight: "32px",
									flex: "1 0 0",
								}}
								placeholder="Режим открытия/закрытия смены"
								error={openAndCloseTypeError}
								options={openAndCloseTypeOptions}
								onChange={
									openAndCloseTypeOnChange as Dispatch<Key>
								}
							/>
						</LabeledField>
					</Row>
				),
				[
					disabled,
					openAndCloseTypeError,
					openAndCloseTypeOnChange,
					openAndCloseTypeValue,
				],
			);

			return (
				<TabRoot hasPaddings visible={visible}>
					<Column
						sizes="auto!* 1fr"
						gaps="19px*"
						maxedWidth
						maxedHeight
					>
						<FieldsContainer label="Основные данные">
							<Column gaps="8px*">
								{firstRow}
								{secondRow}
							</Column>
						</FieldsContainer>
						<FieldsContainer label="Опции">
							<Column gaps="14px 8px*">
								<div />
								<Row
									align="center"
									gaps="10px*"
									sizes="auto! 70px! auto! 70px"
								>
									<CheckBoxWithContent
										gap="18px"
										value={isSpentMinuteRangeEnabledValue}
										disabled={disabled}
										onChange={
											isSpentMinuteRangeEnabledOnChange
										}
									>
										Время нахождения на смене (минуты),
										минимум:
									</CheckBoxWithContent>
									<Stepper
										value={minimumMinutesSpentValue}
										disabled={
											!isSpentMinuteRangeEnabledValue ||
											disabled
										}
										min={0}
										onChange={minimumMinutesSpentOnChange}
									/>
									<Button
										onClick={
											toggleIsSpentMinuteRangeEnabled
										}
									>
										максимум:
									</Button>
									<Stepper
										value={maximumMinutesSpentValue}
										disabled={
											!isSpentMinuteRangeEnabledValue ||
											disabled
										}
										min={0}
										onChange={maximumMinutesSpentOnChange}
									/>
								</Row>
								<Row
									align="center"
									gaps="10px*"
									sizes="auto! 70px!"
								>
									<CheckBoxWithContent
										value={isLunchTimeEnabledValue}
										disabled={disabled}
										gap="18px"
										onChange={isLunchTimeEnabledOnChange}
									>
										Разрешенное время для обеда на смене
										(минуты)
									</CheckBoxWithContent>
									<Stepper
										value={lunchTimeValue}
										disabled={
											!isLunchTimeEnabledValue || disabled
										}
										min={0}
										onChange={lunchTimeOnChange}
									/>
								</Row>
							</Column>
						</FieldsContainer>
						<MultilineTextBox
							value={descriptionValue}
							disabled={disabled}
							placeholder="Описание"
							onChange={descriptionOnChange}
						/>
					</Column>
				</TabRoot>
			);
		},
		InternalController,
	),
);

declare namespace MainTab {
	type Ref = InternalController | null;

	type Controller = InternalController;

	interface Value extends Access.Value {
		name: string;
		openAndCloseType?: WorkShift.OpenAndCloseType;

		isSpentMinuteRangeEnabled: boolean;
		minimumMinutesSpent: number;
		maximumMinutesSpent: number;

		isLunchTimeEnabled: boolean;
		lunchTime: number;

		isSchedulesEnabled: boolean;

		default: boolean;

		description: string;
	}

	interface PropsBase {
		value: Value;

		disabled: boolean;
		visible: boolean;
		language: Language;

		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default MainTab;
