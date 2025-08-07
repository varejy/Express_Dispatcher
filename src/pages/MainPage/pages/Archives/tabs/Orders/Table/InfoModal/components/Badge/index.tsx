import { RegisteredIcon } from "@ioc:uikit/icon";
import React, { FC } from "react";
import styled from "styled-components";
import { Icon, theme } from "uikit";

interface StyledBadgeProps {}

const StyledBadge = styled.div<StyledBadgeProps>`
	width: 32px;
	height: 32px;

	display: flex;
	justify-content: center;
	align-items: center;

	cursor: pointer;
	border: 1px solid rgba(33, 51, 63, 0.1) !important;
	background-color: ${theme.colors.button_secondary};
	border-radius: 5px;

	&:hover {
		background-color: ${theme.colors.button_transparent_pressed};
	}

	& * {
		outline: none;
	}
`;

const Badge: FC<Badge.Props> = ({ icon, tooltip, active, onClick }) => (
	<StyledBadge title={tooltip || undefined} onClick={onClick}>
		<Icon
			id={icon}
			size={20}
			colors={[
				active ? theme.colors.accent : theme.colors.text_placeholder,
			]}
		/>
	</StyledBadge>
);

declare namespace Badge {
	interface Props {
		icon: RegisteredIcon;
		tooltip?: string | null;
		active?: boolean;
		onClick: () => void;
	}
}

export default Badge;
