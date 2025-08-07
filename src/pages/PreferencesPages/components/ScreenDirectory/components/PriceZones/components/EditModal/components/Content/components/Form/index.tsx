/* eslint-disable import/no-unresolved */

import React, { useCallback, useMemo, useRef } from "react";
import { Column, react, useInternal } from "uikit";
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

			const defaultValue = useMemo<Form.Value>(() => ({}), []);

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
