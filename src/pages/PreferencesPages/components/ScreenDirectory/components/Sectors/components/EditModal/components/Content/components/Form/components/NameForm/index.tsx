/* eslint-disable import/no-unresolved */

import React, { useMemo, useRef, useState } from "react";
import { Column, react, useInternal } from "uikit";
import { InputifiedComponentProps } from "uikit/dist/utils/react";
import InternalController from "./Controller";
import TitledTextBox from "../../../../../../../../../components/TitledTextBox";
import Language from "../../../../../../../../../../../../../../services/Language";

const NameForm = react.withController<
	NameForm.InputifiedPropsBase,
	InternalController
>(
	react.inputify<NameForm.PropsBaseWithController, NameForm.Value>(
		({ value, placeholder, controller, onChange }) => {
			const defaultValue = useMemo<NameForm.Value>(() => ({}), []);
			const rootRef = useRef<HTMLDivElement | null>(null);

			const [internalValue, setInternalValue] = useInternal(
				value ?? defaultValue,
			);

			const [errorEmptyField, setEmptyFiledError] = useState(false);

			controller.setContext({
				rootRef,

				value,

				setEmptyFiledError,
			});

			return (
				<Column ref={rootRef} gaps="8px*">
					<TitledTextBox
						title="Ру"
						error={errorEmptyField && !value?.ru}
						value={internalValue.ru}
						placeholder={placeholder}
						onChange={(title) => {
							setEmptyFiledError(false);

							const newValue = {
								...internalValue,

								ru: title,
							};

							onChange(newValue);
							setInternalValue(newValue);
						}}
					/>
					<TitledTextBox
						title="Ук"
						error={errorEmptyField && !value?.uk}
						value={internalValue.uk}
						placeholder={placeholder}
						onChange={(title) => {
							setEmptyFiledError(false);

							const newValue = {
								...internalValue,

								uk: title,
							};

							onChange(newValue);
							setInternalValue(newValue);
						}}
					/>
					<TitledTextBox
						title="En"
						error={errorEmptyField && !value?.en}
						value={internalValue.en}
						placeholder={placeholder}
						onChange={(title) => {
							setEmptyFiledError(false);

							const newValue = {
								...internalValue,

								en: title,
							};

							onChange(newValue);
							setInternalValue(newValue);
						}}
					/>
				</Column>
			);
		},
	),
	InternalController,
);

declare namespace NameForm {
	type Value = Partial<Record<Language, string>>;

	interface PropsBase {
		placeholder: string;
	}

	interface PropsBaseWithController extends PropsBase {
		controller: InternalController;
	}

	type InputifiedPropsBase = PropsBase & InputifiedComponentProps<Value>;

	type Props = PropsBaseWithController & InputifiedPropsBase;

	type Controller = InternalController;
}

export default NameForm;
