/* eslint-disable import/no-unresolved */

import React, { FC, useMemo } from "react";

import { Button, Column, react, Row, useReactiveRef } from "uikit";
import { InputifiedComponentProps } from "uikit/dist/utils/react";
import Modal from "../../../../../../../../components/ModalController/Modal";
import Map from "../../../../../../../../redux/services/Map";
import Root from "./components/Root";
import Form from "./components/Form";

const ExportModal: FC<ExportModal.Props> = react.inputify<
	ExportModal.PropsBase,
	ExportModal.Value
>(({ value, language, onChange, onCancel, onConfirm }) => {
	const [formRef, formRefSetter] = useReactiveRef<Form.Controller | null>(
		null,
	);

	const content = useMemo(
		() => (
			<Root>
				<Column gaps="20px" align="center">
					<Form
						ref={formRefSetter}
						language={language}
						value={value}
						onChange={onChange}
					/>
					<Row gaps="10px">
						<Button.Button
							variant="secondary"
							text="Отменить"
							onClick={onCancel}
						/>
						<Button.Button
							text="Экспортировать"
							onClick={() => {
								if (!formRef.current?.validate()) return;

								onConfirm?.();
							}}
						/>
					</Row>
				</Column>
			</Root>
		),
		[
			formRef,
			formRefSetter,
			language,
			onCancel,
			onChange,
			onConfirm,
			value,
		],
	);

	return <Modal dimmer>{content}</Modal>;
});

declare namespace ExportModal {
	type Value = Form.Value;

	export interface PropsBase {
		language: Map.Language;

		onCancel: () => void;
		onConfirm: () => void;
	}

	type Props = PropsBase & InputifiedComponentProps<Value>;
}

export default ExportModal;
