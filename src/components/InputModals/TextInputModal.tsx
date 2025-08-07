import React, { FC, useEffect, useRef, useState } from "react";

import { Column, TextBox } from "uikit";
import useKeyBind from "../../hooks/useKeyBind";
import {
	BaseInputModal,
	BaseInputModalProps,
	InputModalContent,
} from "./BaseInputModal";

type Props = Omit<BaseInputModalProps<string>, "content">;

const TextInputModal: FC<Props> = ({ ...args }) => (
	<BaseInputModal {...args} content={Content} />
);

const Content: InputModalContent<string> = ({
	value,
	setValue,
	submit,
	cancel,
}) => {
	const ref = useRef<HTMLInputElement | null>(null);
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
			<TextBox.TextBox
				inputRef={(input) => {
					if (ref.current || !input) return;
					input.focus();
					input.select();
				}}
				value={value}
				onChange={setValue}
			/>
		</Column>
	);
};

export default TextInputModal;
