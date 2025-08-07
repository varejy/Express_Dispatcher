import React from "react";
import { CheckBoxWithContent, Icon, Row, react, theme } from "uikit";
import Title from "./components/Title";
import ButtonContainer from "./components/ButtonContainer";
import DeleteButtonText from "./components/DeleteButtonText";

const ObjectHeader = react.inputify<ObjectHeader.Props, ObjectHeader.Value>(
	({ value, title, onChange, onDelete }) => (
		<Row align="center" justify="space-between" gaps="10px">
			<Title>{title}</Title>
			<Row align="center" gaps="20px">
				<CheckBoxWithContent
					value={!value?.autoResolve}
					gap="8px"
					onChange={(customInput) =>
						onChange({
							...(value ?? {}),
							autoResolve: !customInput,
						})
					}
				>
					Произвольный ввод
				</CheckBoxWithContent>
				<ButtonContainer gaps="8px" align="center" onClick={onDelete}>
					<Icon
						id="light-trash"
						size={16}
						colors={[theme.colors.secondary]}
					/>
					<DeleteButtonText>Удалить</DeleteButtonText>
				</ButtonContainer>
			</Row>
		</Row>
	),
);

declare namespace ObjectHeader {
	interface Value {
		autoResolve?: boolean;
	}

	interface Props {
		title: string;

		onDelete: () => void;
	}
}

export default ObjectHeader;
