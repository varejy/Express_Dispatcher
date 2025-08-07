/* eslint-disable no-shadow */
/* eslint-disable react/require-default-props */

import React, { FC, useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Option, RadioList, Row, Stepper } from "uikit";
import useKeyBind from "../../hooks/useKeyBind";
import {
	InputModalContent,
	BaseInputModal,
	BaseInputModalProps,
} from "./BaseInputModal";

export type Action = "add" | "set";

export interface INumber {
	action: Action;
	value: number;
}

interface Props extends Omit<BaseInputModalProps<INumber>, "content"> {
	unit?: string;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const NumberInputModal: FC<Props> = ({ unit, ...args }) => (
	<BaseInputModal {...args} content={Content} />
);

export default NumberInputModal;

const Content: InputModalContent<INumber> = ({
	value,
	setValue,
	submit,
	cancel,
}) => {
	const { t } = useTranslation();
	const ref = useRef<HTMLInputElement | null>(null);
	const actions = useMemo<Option<Action>[]>(
		() => [
			{
				key: "add",
				value: "add",
				label: t([`add`, "Добавить"]),
			},
			{
				key: "set",
				value: "set",
				label: t([`replace`, "Заменить"]),
			},
		],
		[t],
	);
	useKeyBind(["Escape"], (e) => {
		cancel();
		e.preventDefault();
		e.stopPropagation();
	});

	return (
		<Row
			gaps="15px*"
			align="center"
			style={{
				width: "320px",
				padding: "15px",
				backgroundColor: "white",
			}}
		>
			<RadioList.RadioList
				selectedOption={
					actions[
						Math.max(
							actions.findIndex((a) => a.value === value.action),
							0,
						)
					]
				}
				options={actions}
				onSelect={(action) => {
					setValue((prev) => ({
						...prev,
						action: (action ?? actions[0]).value,
					}));
					ref.current?.focus();
				}}
			/>

			<Stepper
				autoFocus
				getRef={(input) => {
					if (ref.current || !input) return;
					ref.current = input;
					ref.current.select();
				}}
				value={value.value}
				onChange={(value) => {
					setValue((prev) => ({
						...prev,
						value,
					}));
				}}
				onSubmit={submit}
			/>
		</Row>
	);
};
