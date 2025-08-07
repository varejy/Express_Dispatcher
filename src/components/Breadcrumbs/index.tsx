import React, { FC } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { theme, Row } from "uikit";

interface LinkProps {
	bold?: boolean;
}

const StyledLink = styled(Link)<LinkProps>`
	font-size: 12px;
	color: ${theme.colors.secondary};
	cursor: pointer;

	${(props) => props.bold && `font-weight: bold;`}

	&:hover {
		color: ${theme.colors.accent_hover};
		text-decoration: underline;
	}
`;

const StyledSplitter = styled.div`
	font-size: 12px;
	color: ${theme.colors.secondary};
`;

const Breadcrumbs: FC<Breadcrumbs.Props> = ({ items }) => (
	<Row align="center" gaps="8px*">
		{items.map((item, i) => (
			<>
				{i !== 0 && <StyledSplitter key={i * 2}>/</StyledSplitter>}
				<StyledLink
					key={i * 2 + 1}
					bold={i === items.length - 1}
					to={item.link}
				>
					{item.label}
				</StyledLink>
			</>
		))}
	</Row>
);

declare namespace Breadcrumbs {
	interface Props {
		items: {
			label: string;
			link: string;
		}[];
	}
}

export default Breadcrumbs;
