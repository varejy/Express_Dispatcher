import React, { FC } from "react";
import { noop } from "lodash";
import Root from "./components/Root";
import Text from "./components/Text";

const NoFiles: FC<NoFiles.Props> = ({ disabled, onClick }) => (
	<Root
		disabled={disabled}
		align="center"
		justify="center"
		gaps="5px*"
		onClick={disabled ? noop : onClick}
	>
		<Text>В этом разделе пока нет файлов</Text>
	</Root>
);

declare namespace NoFiles {
	interface Props {
		disabled: boolean;

		onClick?: () => void;
	}
}

export default NoFiles;
