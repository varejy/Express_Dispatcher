import React, { FC, useCallback, useEffect, useMemo, useState } from "react";

import styled from "styled-components";
import { Column } from "uikit";
import _ from "lodash";
import FileListWithTitle from "../../../../../../../../../../../components/FileListWithTitle";

const Root = styled.div`
	width: 100%;
	height: 100%;
	padding: 24px;
`;

export default function FilesWidget({ form, validation }) {
	const [values, setValues] = useState(new Date());
	const otherFilesOnChange = useCallback(
		(files) => {
			files.forEach((file) => file.upload());
			form.setValue("otherFiles", files);
		},
		[form.getValues()],
	);
	const passportFilesOnChange = useCallback(
		(files) => {
			files.forEach((file) => file.upload());
			form.setValue("passportFiles", files);
		},
		[form.getValues()],
	);

	const licenseFilesOnChange = useCallback(
		(files) => {
			files.forEach((file) => file.upload());

			form.setValue("licenseFiles", files);
		},
		[form.getValues()],
	);

	const avatarFilesOnChange = useCallback(
		(files) => {
			files.forEach((file) => file.upload());

			form.setValue("avatarFiles", files);
		},
		[form.getValues()],
	);
	const individualProprietorFilesOnChange = useCallback(
		(files) => {
			files.forEach((file) => file.upload());

			form.setValue("individualProprietorFiles", files);
		},
		[form.getValues()],
	);
	const driverLicenseFilesOnChange = useCallback(
		(files) => {
			files.forEach((file) => file.upload());

			form.setValue("driverLicenseFiles", files);
		},
		[form.getValues()],
	);

	useEffect(() => {
		const subscriber = form.watch((data) => {
			if (
				data.otherFiles ||
				data.driverLicenseFiles ||
				data.individualProprietorFiles ||
				data.avatarFiles ||
				data.licenseFiles ||
				data.passportFiles
			) {
				setValues(new Date());
			}
		});

		return () => {
			subscriber.unsubscribe();
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [form.watch]);
	console.log(form.getValues(), values, "TEST FILES");

	return (
		<Root>
			<Column
				gaps="23px*"
				sizes="250px!* 0.015625px!"
				maxedWidth
				maxedHeight
			>
				<FileListWithTitle
					title="Другие файлы"
					value={form.getValues().otherFiles || []}
					onChange={otherFilesOnChange}
				/>

				<FileListWithTitle
					title="Паспорт"
					value={form.getValues().passportFiles || []}
					onChange={passportFilesOnChange}
				/>
				<FileListWithTitle
					title="ИНН"
					value={form.getValues().licenseFiles || []}
					onChange={licenseFilesOnChange}
				/>
				<FileListWithTitle
					title="Права"
					value={form.getValues().driverLicenseFiles || []}
					onChange={driverLicenseFilesOnChange}
				/>

				<FileListWithTitle
					title="ФОП"
					value={form.getValues().individualProprietorFiles || []}
					onChange={individualProprietorFilesOnChange}
				/>
				<FileListWithTitle
					title="Фото исполнителя"
					value={form.getValues().avatarFiles || []}
					onChange={avatarFilesOnChange}
				/>
				<FileListWithTitle
					title="Лицензия"
					value={form.getValues().licenseFiles || []}
				/>
				<div />
			</Column>
		</Root>
	);
}
