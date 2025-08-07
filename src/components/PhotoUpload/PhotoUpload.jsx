import React, { useCallback } from "react";
import { useSelector } from "react-redux";
import { useDropzone } from "react-dropzone";
import styled from "styled-components";
import _ from "lodash";
import { useTranslation } from "react-i18next";
import { theme } from "uikit";
import fetcher from "../../utils/fetcher";
import { baseHost } from "../../redux/services/domain/domain";
import { snackbar } from "../../utils/snackbar";
import errorMessageDecoder from "../../utils/errorMessageDecoder";
import { SVGgeneral } from "../../utils/generalSprite";

const Container = styled.div`
	flex: 1;
	display: flex;
	align-items: center;
	justify-content: center;
	overflow: hidden;

	border-radius: 3px;
	background-color: ${theme.colors.background_color} !important;
	color: ${theme.colors.primary};

	font-family: ${theme.font.n};
	font-weight: 700;
	font-size: 14px;
	line-height: 17px;
	outline: none;
	transition: border 0.24s ease-in-out;

	.icon-wrapper {
		width: 100%;
		height: 100%;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		fill: none;

		&.add-icon {
			fill: ${theme.colors.primary};
			.text {
				margin-top: 11px;
				text-align: center;
			}
		}

		&.replace-icon:hover {
			fill: ${theme.colors.primary};
			background: rgba(0, 0, 0, 0.5) !important;
		}

		&.upload-icon {
			fill: ${theme.colors.primary};
			background: ${theme.colors.background_color};
		}
	}
`;

export default function PhotoUpload({
	defaultImage = false,
	onChange,
	disabled = false,
	style,
}) {
	const initialReducer = useSelector((state) => state.initialReducer);

	const { t } = useTranslation();

	const onDrop = useCallback(async (acceptedFiles) => {
		const formData = new FormData();
		acceptedFiles.forEach((file) => {
			formData.append("file", file, file.name);
		});

		try {
			const resp = await fetcher(`${baseHost}api/file/upload`, "POST", {
				headers: {
					Authorization: `Bearer ${initialReducer.token}`,
				},
				body: formData,
			});

			onChange({ target: { value: resp.data.link } });
		} catch (error) {
			snackbar().enqueueSnackbar(errorMessageDecoder(error.message));
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const {
		getRootProps,
		getInputProps,
		isDragActive,
		isDragAccept,
		isDragReject,
	} = useDropzone({
		onDrop,
		accept: "image/*",
		maxFiles: 1,
		disabled,
	});

	return (
		<Container
			{...getRootProps({ isDragActive, isDragAccept, isDragReject })}
			style={{
				width: 95,
				height: 102,
				...style,
				background:
					defaultImage &&
					`url(${defaultImage}) center / contain no-repeat`,
				backgroundSize: "cover",
			}}
		>
			<input {...getInputProps()} />
			{_.isEmpty(defaultImage) && !isDragActive && (
				<div className="icon-wrapper add-icon">
					<SVGgeneral
						id="plus-fat"
						style={{ width: 22, height: 22 }}
					/>
					<div className="text">
						{t(
							"settings.general.employees.modal.registration_data.photo_field",
							"Фото",
						)}
					</div>
				</div>
			)}

			{isDragActive && (
				<div className="icon-wrapper upload-icon">
					<SVGgeneral
						id="download-icon"
						style={{ width: 30, height: 30 }}
					/>
				</div>
			)}

			{!_.isEmpty(defaultImage) && !isDragActive && (
				<div className="icon-wrapper replace-icon">
					<SVGgeneral id="camera-icon" />
				</div>
			)}
		</Container>
	);
}
