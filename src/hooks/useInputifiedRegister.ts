import { useCallback } from "react";
import {
	FieldValues,
	UseFormRegister,
	UseFormRegisterReturn,
} from "react-hook-form";

// eslint-disable-next-line @typescript-eslint/ban-types
export type ArgumentTypes<F extends Function> = F extends (
	...args: infer A
) => any
	? A
	: never;

export interface InputifiedUseFormRegisterReturn
	extends Omit<UseFormRegisterReturn, "onChange" | "onBlur"> {
	onChange: (value: string) => Promise<boolean | void>;
	onBlur: () => Promise<boolean | void>;
}

export type InputifiedRegister<S extends FieldValues> = (
	...args: ArgumentTypes<UseFormRegister<S>>
) => InputifiedUseFormRegisterReturn;

function useInputifiedRegister<S extends FieldValues>(
	register: UseFormRegister<S>,
) {
	return useCallback<InputifiedRegister<S>>(
		(...args) => {
			const { onChange, onBlur, ...rest } = register(...args);

			return {
				...rest,
				onChange: (value) =>
					onChange({
						target: { value },
					}),
				onBlur: () =>
					onBlur({
						target: {},
					}),
			};
		},
		[register],
	);
}

export default useInputifiedRegister;
