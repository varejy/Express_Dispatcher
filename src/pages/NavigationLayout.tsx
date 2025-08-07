import React, { FC, PropsWithChildren } from "react";
import { Column, Flex, Row } from "uikit";
import AutoBreadcrumbs from "../components/AutoBreadcrumbs";

interface Props extends PropsWithChildren {}

const NavigationLayout: FC<Props> = ({ children }) => (
	<Column
		maxedWidth
		maxedHeight
		style={{
			overflow: "hidden",
		}}
	>
		<Flex
			align="center"
			style={{
				paddingInline: "136px",
				height: "48px",
				flexShrink: 0,
			}}
		>
			<AutoBreadcrumbs />
		</Flex>

		<Row
			wrap="wrap"
			gaps="64px*"
			style={{
				paddingInline: "136px",
				paddingBlock: "32px",
				overflow: "hidden overlay",
			}}
		>
			{children}
		</Row>
	</Column>
);

export default NavigationLayout;
