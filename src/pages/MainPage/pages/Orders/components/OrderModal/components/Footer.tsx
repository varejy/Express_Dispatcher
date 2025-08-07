/* eslint-disable react/require-default-props */

import React, { FC, PropsWithChildren } from "react";

import { useTranslation } from "react-i18next";
import { Button, Row, TypographyText } from "uikit";

interface Props extends PropsWithChildren {
	locked?: any;
	save: () => void;
	cancel: () => void;
	close: () => void;
}

// eslint-disable-next-line import/prefer-default-export
export const Footer: FC<Props> = ({ locked, save, cancel, close }) => {
	const { t } = useTranslation();

	return (
		<TypographyText.Text variant="Body">
			<Row
				style={{
					height: "52px",
					paddingInline: "18px",
				}}
				align="center"
			>
				<Row
					style={{
						flexGrow: 1,
					}}
					gaps="15px*"
				>
					{locked && (
						<div style={{ color: "#F83528" }}>
							{`Заказ уже редактируется пользователем ${locked.name}`}
						</div>
					)}
				</Row>

				<Row gaps="13px*">
					<Button.Button
						text={t([`close_all`, "Закрыть все"]) ?? ""}
						variant="secondary"
						onClick={close}
					/>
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
