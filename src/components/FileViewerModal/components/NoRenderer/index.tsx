import React, { FC } from "react";
import { Flex } from "uikit";
import Card from "./components/Card";

const NoRenderer: FC<NoRenderer.Props> = () => (
	<Flex align="center" justify="center" maxedWidth maxedHeight>
		<Card>Невозможно отобразить данный файл</Card>
	</Flex>
);

declare namespace NoRenderer {
	interface Props {}
}

export default NoRenderer;
