/* eslint-disable import/prefer-default-export */

import React, { FC, PropsWithChildren } from "react";

import { useTranslation } from "react-i18next";
import { Button, Row, TypographyText } from "uikit";

interface Props extends PropsWithChildren {
	save: () => void;
	cancel: () => void;
}

export const Footer: FC<Props> = ({ save, cancel }) => {
	const { t } = useTranslation();

	return (
		<TypographyText.Text variant="Body">
			<Row
				style={{
					height: "52px",
					paddingInline: "18px",
					background: "white",
					boxShadow: "0px -2px 5px rgba(0, 0, 0, 0.05)",
					borderRadius: "0 0 10px 10px",
					overflow: "hidden",
				}}
				align="center"
				justify="end"
			>
				<Row gaps="13px*">
					<Button.Button
						text={t([`cancel`, "Отмена"]) ?? ""}
						variant="secondary"
						onClick={cancel}
					/>
					<Button.Button
						text={t([`save`, "Сохранить"]) ?? ""}
						variant="primary"
						onClick={save}
					/>
				</Row>
			</Row>
		</TypographyText.Text>
	);
};
