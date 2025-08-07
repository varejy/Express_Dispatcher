/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable no-param-reassign */
/* eslint-disable no-shadow */

import React, { Dispatch, RefAttributes, memo, useCallback } from "react";
import { Column, react } from "uikit";
import useObjectEditor from "../../../../../../../../../../../../hooks/useObjectEditor";
import InternalController from "./Controller";
import TabRoot from "../TabRoot";
import File from "../../../../../../../../../../../../services/File";
import FileListWithTitle from "../../../../../../../../../../../../components/FileListWithTitle";

const FilesTab = memo(
	react.withController<FilesTab.PropsBase, FilesTab.Controller>(
		({ value, disabled, visible, onChange }) => {
			const valueEditor = useObjectEditor(value, onChange);

			const otherFilesOnChange = useCallback(
				(otherFiles: File.Model[]) => {
					otherFiles.forEach((file) => file.upload());

					valueEditor.set("otherFiles", otherFiles);
				},
				[valueEditor],
			);

			const passportFilesOnChange = useCallback(
				(passportFiles: File.Model[]) => {
					passportFiles.forEach((file) => file.upload());

					valueEditor.set("passportFiles", passportFiles);
				},
				[valueEditor],
			);

			const personalPhotosOnChange = useCallback(
				(personalPhotos: File.Model[]) => {
					personalPhotos.forEach((file) => file.upload());

					valueEditor.set("personalPhotos", personalPhotos);
				},
				[valueEditor],
			);

			return (
				<TabRoot hasPaddings visible={visible}>
					<Column
						gaps="24px*"
						sizes="250px!* 0.015625px!"
						maxedWidth
						maxedHeight
					>
						<FileListWithTitle
							value={valueEditor.get("otherFiles")}
							disabled={disabled}
							title="Другие файлы"
							onChange={otherFilesOnChange}
						/>
						<FileListWithTitle
							value={valueEditor.get("passportFiles")}
							disabled={disabled}
							title="Паспорт"
							onChange={passportFilesOnChange}
						/>
						<FileListWithTitle
							value={valueEditor.get("personalPhotos")}
							disabled={disabled}
							title="Личные фото"
							onChange={personalPhotosOnChange}
						/>
						<div />
					</Column>
				</TabRoot>
			);
		},
		InternalController,
	),
);

declare namespace FilesTab {
	type Ref = InternalController | null;

	type Controller = InternalController;

	interface Value {
		passportFiles: File.Model[];
		personalPhotos: File.Model[];
		otherFiles: File.Model[];
	}

	interface PropsBase {
		value: Value;

		disabled: boolean;
		visible: boolean;

		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default FilesTab;
