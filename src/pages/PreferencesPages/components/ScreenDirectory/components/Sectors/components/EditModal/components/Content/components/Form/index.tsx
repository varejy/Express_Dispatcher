/* eslint-disable import/no-unresolved */

import React, { useCallback, useMemo, useRef } from "react";
import {
	CheckBoxWithContent,
	Column,
	Row,
	Stepper,
	react,
	useInternal,
} from "uikit";
import { InputifiedComponentProps } from "uikit/dist/utils/react";
import InternalController from "./Controller";
import Language from "../../../../../../../../../../../../services/Language";
import TaxiServiceForm from "../../../../../../../../../../../../components/TaxiServiceForm";
import NameForm from "./components/NameForm";
import FieldContainer from "./components/FieldContainer";

const Form = react.withController<Form.InputifiedPropsBase, InternalController>(
	react.inputify<Form.PropsBaseWithController, Form.Value>(
		({
			value,

			language,

			controller,

			onChange,
		}) => {
			const taxiServiceFormRef =
				useRef<TaxiServiceForm.Controller | null>(null);
			const nameFormRef = useRef<NameForm.Controller | null>(null);

			const defaultValue = useMemo<Form.Value>(
				() => ({
					isMaxSpeedEnabled: false,
					maxSpeed: 0,
					availableForExecutor: true,
					isParking: false,
					isPriceZone: false,
				}),
				[],
			);

			const [internalValue] = useInternal(value ?? defaultValue);

			controller.setContext({
				taxiServiceFormRef,
				nameFormRef,
			});

			const taxiServiceFormOnChange = useCallback(
				(taxiServiceId: TaxiServiceForm.Value) =>
					onChange({ ...internalValue, taxiServiceId }),
				[internalValue, onChange],
			);

			const nameFormOnChange = useCallback(
				(name: NameForm.Value) => {
					onChange({
						...internalValue,

						name,
					});
				},
				[internalValue, onChange],
			);

			const speedLimitOnChange = useCallback(
				(maxSpeed: number) => {
					onChange({
						...internalValue,

						maxSpeed,
					});
				},
				[internalValue, onChange],
			);

			return (
				<Column gaps="24px*">
					<FieldContainer title="Филиал">
						<TaxiServiceForm
							ref={taxiServiceFormRef}
							value={internalValue.taxiServiceId}
							language={language}
							onChange={taxiServiceFormOnChange}
						/>
					</FieldContainer>
					<FieldContainer title="Название">
						<NameForm
							ref={nameFormRef}
							placeholder="Название объекта"
							value={internalValue.name}
							onChange={nameFormOnChange}
						/>
					</FieldContainer>
					<FieldContainer title="Опции">
						<Row align="center" gaps="10px">
							<CheckBoxWithContent
								gap="18px"
								value={internalValue.isMaxSpeedEnabled}
								onChange={(isMaxSpeedEnabled) =>
									onChange({
										...internalValue,
										isMaxSpeedEnabled,
									})
								}
							>
								Ограничение скорости (км/ч)
							</CheckBoxWithContent>
							<Stepper
								disabled={!internalValue.isMaxSpeedEnabled}
								value={internalValue.maxSpeed}
								min={0}
								onChange={speedLimitOnChange}
							/>
						</Row>
						<CheckBoxWithContent
							gap="18px"
							value={internalValue.availableForExecutor}
							onChange={(availableForExecutor) =>
								onChange({
									...internalValue,
									availableForExecutor,
								})
							}
						>
							Отображать в приложении исполнителя
						</CheckBoxWithContent>
						<CheckBoxWithContent
							gap="18px"
							value={internalValue.isParking}
							onChange={(isParking) =>
								onChange({
									...internalValue,
									isParking,
								})
							}
						>
							Использовать как стоянку
						</CheckBoxWithContent>
						<CheckBoxWithContent
							gap="18px"
							value={internalValue.isPriceZone}
							onChange={(isPriceZone) =>
								onChange({
									...internalValue,
									isPriceZone,
								})
							}
						>
							Использовать как ценовую зону
						</CheckBoxWithContent>
					</FieldContainer>
				</Column>
			);
		},
	),
	InternalController,
);

declare namespace Form {
	interface Value {
		taxiServiceId?: number;

		name?: NameForm.Value;
		isMaxSpeedEnabled: boolean;
		maxSpeed: number;

		availableForExecutor: boolean;
		isParking: boolean;
		isPriceZone: boolean;
	}

	interface PropsBase {
		language: Language;
	}

	interface PropsBaseWithController extends PropsBase {
		controller: InternalController;
	}

	type InputifiedPropsBase = PropsBase & InputifiedComponentProps<Value>;

	type Props = PropsBaseWithController & InputifiedPropsBase;

	type Controller = InternalController;
}

export default Form;
