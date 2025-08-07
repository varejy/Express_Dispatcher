/* eslint-disable no-shadow */

import React, {
	FC,
	PropsWithChildren,
	ReactNode,
	useCallback,
	useMemo,
} from "react";
import Root from "./components/Root";
import Footer from "./components/Footer";
import Modal from "../Modal";

const EditModal: FC<EditModal.Props> = ({
	children,
	footer,
	canSave = true,
	onCancel,
	onSave,
	dimmed = true,
}) => {
	const footerOnCancel = useCallback(() => onCancel?.(), [onCancel]);

	const footerOnSave = useCallback(() => onSave?.(), [onSave]);

	const content = useMemo(
		() => (
			<Root>
				<div>{children}</div>
				<Footer
					canSave={canSave}
					onCancel={footerOnCancel}
					onSave={footerOnSave}
				>
					{footer}
				</Footer>
			</Root>
		),
		[canSave, children, footer, footerOnCancel, footerOnSave],
	);

	return <Modal dimmed={dimmed}>{content}</Modal>;
};
declare namespace EditModal {
	interface Props extends PropsWithChildren {
		footer?: ReactNode;
		dimmed?: boolean;
		canSave?: boolean;

		onCancel?: () => void;
		onSave?: () => void;
	}
}

export default EditModal;
