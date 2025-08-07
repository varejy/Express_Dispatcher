import React, { FC } from "react";
import { Column, TimeInput } from "uikit";
import useKeyBind from "../../hooks/useKeyBind";
import {
	BaseInputModal,
	BaseInputModalProps,
	InputModalContent,
} from "./BaseInputModal";
import Nullable from "../../types/Nullable";

type ValueType = Nullable<Date>;
type Props = Omit<BaseInputModalProps<ValueType>, "content">;

const TimeInputModal: FC<Props> = ({ ...args }) => (
	<BaseInputModal {...args} content={Content} />
);

export default TimeInputModal;

const Content: InputModalContent<ValueType> = ({ value, setValue, cancel }) => {
	useKeyBind(["Escape"], (e) => {
		cancel();
		e.preventDefault();
		e.stopPropagation();
	});

	return (
		<Column
			style={{
				backgroundColor: "white",
				padding: "15px",
			}}
		>
			<TimeInput autoFocus value={value} onChange={setValue} />
		</Column>
	);
};
