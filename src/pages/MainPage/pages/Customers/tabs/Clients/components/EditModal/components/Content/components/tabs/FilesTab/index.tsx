/* eslint-disable no-param-reassign */
/* eslint-disable no-shadow */

import React, { Dispatch, RefAttributes, useCallback } from "react";
import { Button, Column, Row, react } from "uikit";
import useObjectEditor from "../../../../../../../../../../../../../hooks/useObjectEditor";
import InternalController from "./Controller";
import FileList from "../../../../../../../../../../../../../components/FileList";
import Title from "./components/Title";
import TabRoot from "../../TabRoot";
import { browse } from "../../../../../../../../../../../../../utils/file";
import File from "../../../../../../../../../../../../../services/File";

const FilesTab = react.withController<FilesTab.PropsBase, FilesTab.Controller>(
	({ value, visible, onChange }) => {
		const valueEditor = useObjectEditor(value, onChange);

		// const addFilesOnClick = useCallback(async () => {
		// 	const files = Array.from(
		// 		(await browse({
		// 			type: ".xls, .csv, .jpg, .png, .jpeg, .pdf, .docx, .pptx, .xlsx, .zip, .rar, .txt",
		// 			multiple: true,
		// 		})) as FileList,
		// 	);

		// 	valueEditor.set("otherFiles", [
		// 		...valueEditor.get("otherFiles"),
		// 		...files,
		// 	]);
		// }, [valueEditor]);

		// const otherFilesOnChange = useCallback(
		// 	(otherFiles: File[]) => {
		// 		valueEditor.set("otherFiles", otherFiles);
		// 	},
		// 	[valueEditor],
		// );

		// const avatarFileOnChange = useCallback(
		// 	([avatarFile]: File[]) => {
		// 		valueEditor.set("avatarFile", avatarFile);
		// 	},
		// 	[valueEditor],
		// );

		// const avatarFile = valueEditor.get("avatarFile");

		return (
			<TabRoot hasPaddings visible={visible}>
				<Column
					gaps="24px*"
					sizes="250px!* 0.015625px!"
					maxedWidth
					maxedHeight
				>
					Files...
					{/* <Column gaps="15px" sizes="auto! 1fr">
						<Title>Личные фото</Title>
						<FileList
							value={avatarFile ? [avatarFile] : undefined}
							onChange={avatarFileOnChange}
						/>
					</Column>

					<Column gaps="15px" sizes="auto! 1fr">
						<Row align="center" justify="space-between" gaps="10px">
							<Title>Другие файлы</Title>
							<Button.Button
								text="Добавить файл"
								onClick={addFilesOnClick}
							/>
						</Row>

						<FileList
							value={valueEditor.get("otherFiles")}
							onChange={otherFilesOnChange}
						/>
					</Column> */}
					<div />
				</Column>
			</TabRoot>
		);
	},
	InternalController,
);

declare namespace FilesTab {
	type Ref = InternalController | null;

	type Controller = InternalController;

	interface Value {
		// avatarFile: File.Model | null | undefined;
		// otherFiles: File.Model[];
	}

	interface PropsBase {
		value: Value;

		visible: boolean;

		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default FilesTab;
