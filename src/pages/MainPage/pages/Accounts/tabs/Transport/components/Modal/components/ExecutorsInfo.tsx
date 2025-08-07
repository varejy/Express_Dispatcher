import React from "react";

import styled from "styled-components";
import { Column, theme } from "uikit";

const Root = styled.div`
	display: flex;
	flex-direction: column;
	background: #ffffff;
	box-shadow: 0px 5px 12px rgba(0, 0, 0, 0.12);
	border-radius: 5px;
	height: 92%;
	padding: 12px 16px;
	margin: 0 16px 22px 0;
	z-index: 3;

	.title {
		font-style: normal;
		font-weight: 600;
		font-size: 16px;
		line-height: 24px;
		color: #21333f;
	}
`;

// eslint-disable-next-line @typescript-eslint/no-unused-vars
interface Props {}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const StyledList = styled(Column)`
	width: 100%;
	max-height: 435px;
	overflow-y: auto;
	${theme.scrollbar}

	& > *:not(:last-child) {
		border-bottom: 1px solid #c8cfd6;
	}
`;

interface IProps {
	active: boolean;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const StyledItem = styled.div<IProps>`
	padding: 16px 5px;
	display: flex;
	flex-direction: row;
	gap: 16px;
	align-items: center;
	font-size: 14px;
	line-height: 17px;
	color: #21333f;
	cursor: pointer;
	background-color: ${(props) => (props.active ? "#EBEBEB" : "white")};

	&:hover {
		background-color: #ebebeb;
	}
`;

export default function ExecutorsInfo() {
	return (
		<Root>
			<div className="title">Закрепленные исполнители</div>
		</Root>
	);
}
