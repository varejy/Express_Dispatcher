import React, { Dispatch, FC, useCallback, useMemo } from "react";
import { useDropzone, Accept } from "react-dropzone";
import { Icon, Row, theme } from "uikit";
import Root from "./components/Root";
import Text from "./components/Text";
import AccentText from "./components/AccentText";
import Subtext from "./components/Subtext";

const DropZone: FC<DropZone.Props> = ({
	accept,
	maxFiles,

	onDrop,
}) => {
	const dropzoneOnDrop = useCallback((files: File[]) => onDrop?.(files), []);

	const {
		getRootProps,
		getInputProps,
		isDragActive,
		isDragAccept,
		isDragReject,
	} = useDropzone({
		onDrop: dropzoneOnDrop,
		accept,
		maxFiles,
	});

	const allowedFormat = useMemo(
		() => (accept ? Object.values(accept).flat(1).join(", ") : "любой"),
		[accept],
	);

	return (
		<Root
			{...getRootProps({
				isDragActive,
				isDragAccept,
				isDragReject,
			})}
			align="center"
			justify="center"
			gaps="5px*"
		>
			<input {...getInputProps()} />
			<Icon
				id="drag-and-drop"
				size={32}
				colors={[theme.colors.accent, theme.colors.primary]}
			/>
			<Row>
				<Text>Перетащите файл сюда или</Text>
				&nbsp;
				<AccentText>загрузите с компьютера</AccentText>
			</Row>
			<Subtext>Доступные форматы: {allowedFormat}</Subtext>
		</Root>
	);
};

declare namespace DropZone {
	interface Props {
		accept?: Accept;
		maxFiles?: number;

		onDrop?: Dispatch<File[]>;
	}
}

export default DropZone;
