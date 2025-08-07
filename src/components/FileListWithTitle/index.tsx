import React, { FC } from "react";
import { Column } from "uikit";
import Title from "./components/Title";
import FileList from "../FileList";

const FileListWithTitle: FC<FileListWithTitle.Props> = ({
	title,

	...props
}) => (
	<Column gaps="15px" sizes="auto! 1fr">
		{title ? <Title>{title}</Title> : <></>}
		<FileList {...props} />
	</Column>
);

declare namespace FileListWithTitle {
	type Value = FileList.Value;

	interface Props extends FileList.Props {
		title?: string;
	}
}

export default FileListWithTitle;
