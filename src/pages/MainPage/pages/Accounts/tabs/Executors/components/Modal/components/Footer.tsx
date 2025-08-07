import React, { PropsWithChildren } from "react";

import { useTranslation } from "react-i18next";
import styled from "styled-components";
import { Button, Row, TypographyText } from "uikit";

const StyledRoot = styled(TypographyText.Text)`
	z-index: 9;
	position: relative;
`;

interface Props extends PropsWithChildren {
	save: () => void;
	cancel: () => void;
}

export default function Footer({ save, cancel }: Props) {
	const { t } = useTranslation();

	return (
		<StyledRoot variant="Body">
			<Row
				style={{
					height: "52px",
					paddingInline: "18px",
					background: "white",
					boxShadow: "0px -2px 5px rgba(0, 0, 0, 0.05)",
					borderRadius: "0 0 5px 5px",
					overflow: "hidden",
					zIndex: 9,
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
		</StyledRoot>
	);
}
