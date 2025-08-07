import React, { FC, useCallback, useEffect, useState } from "react";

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

	const filesOnChange = useCallback(
		(files, type) => {
			files.forEach((file) => file.upload());
			form.setValue(type, files);
		},
		[form.getValues()],
	);
	useEffect(() => {
		const subscriber = form.watch((data) => {
			if (
				data.avatarFileIds ||
				data.otherFiles ||
				data.registrationCertificateFileIds ||
				data.licenseCardFileIds ||
				data.wcInsuranceFileIds
			) {
				setValues(new Date());
			}
		});

		return () => {
			subscriber.unsubscribe();
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [form.watch]);
	console.log(form.getValues().otherFiles, values, "TEST FILES");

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
					onChange={(files) => filesOnChange(files, "otherFiles")}
				/>
				<FileListWithTitle
					title="Транспорт"
					value={form.getValues().avatarFileIds || []}
					onChange={(files) => filesOnChange(files, "avatarFileIds")}
				/>
				<FileListWithTitle
					title="Техпаспорт"
					value={
						form.getValues().registrationCertificateFileIds || []
					}
					onChange={(files) =>
						filesOnChange(files, "registrationCertificateFileIds")
					}
				/>
				<FileListWithTitle
					title="Страховки"
					value={form.getValues().wcInsuranceFileIds || []}
					onChange={(files) =>
						filesOnChange(files, "wcInsuranceFileIds")
					}
				/>
				<FileListWithTitle
					title="Лицензионная карточка"
					value={form.getValues().licenseCardFileIds || []}
					onChange={(files) =>
						filesOnChange(files, "licenseCardFileIds")
					}
				/>
				<div />
			</Column>
		</Root>
	);
}
