/* eslint-disable react/require-default-props */

import React, { FC, PropsWithChildren, useEffect, useRef } from "react";
import modal, { nextUID } from "../../redux/reducers/modal.reducer";
import { useTypedDispatch } from "../../redux/store";

export interface ModalProps extends PropsWithChildren {
	dimmer?: boolean | string;
}

const Modal: FC<ModalProps> = ({ dimmer, children }) => {
	const dispatch = useTypedDispatch();
	const uid = useRef(nextUID());

	useEffect(() => {
		dispatch(
			modal.actions.pushWindow({
				type: "window",
				uid: uid.current,
				dimmer,
				content: children,
			}),
		);

		return () => {
			// eslint-disable-next-line react-hooks/exhaustive-deps
			dispatch(modal.actions.removeWindow(uid.current));
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	useEffect(() => {
		dispatch(
			modal.actions.editWindow({
				type: "window",
				uid: uid.current,
				dimmer,
				content: children,
			}),
		);
	}, [dimmer, children, dispatch]);

	// eslint-disable-next-line react/jsx-no-useless-fragment
	return <></>;
};

export default Modal;
