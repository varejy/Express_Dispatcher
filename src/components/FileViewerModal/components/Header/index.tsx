import { IMainState } from "@egorcloud/react-doc-viewer/build/state/reducers/main.reducers";
import React, { FC, useCallback, useMemo } from "react";
import Root from "./components/Root";
import Information from "./components/Information";
import FileViewerModal from "../..";
import Controls from "./components/Controls";
import { downloadViaFileModel } from "../../../../utils/file";

const Header: FC<Header.Props> = ({
	currentDocument,
	disabled,

	onDelete,
	onClose,
}) => {
	const file = useMemo(
		() => (currentDocument as FileViewerModal.Document | undefined)?.base,
		[currentDocument],
	);

	const controlsOnDownload = useCallback(() => {
		if (file) downloadViaFileModel(file);
	}, [file]);

	return (
		<Root align="center" justify="space-between" maxedWidth>
			<Information file={file} />
			<Controls
				disabled={disabled}
				onDownload={controlsOnDownload}
				onDelete={onDelete}
				onClose={onClose}
			/>
		</Root>
	);
};

declare namespace Header {
	interface Props extends IMainState {
		disabled: boolean;

		onDelete: () => void;
		onClose: () => void;
	}
}

export default Header;
