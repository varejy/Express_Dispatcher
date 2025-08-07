/* eslint-disable import/no-unresolved */
/* eslint-disable no-shadow */

import React, { FC, PropsWithChildren, useCallback, useMemo } from "react";
import Draggable from "react-draggable";
import StyleProps from "uikit/dist/types/StyleProps";
import { extend } from "lodash";
import Header from "./components/Header";
import Root from "./components/Root";
import Footer from "./components/Footer";
import Modal from "../Modal";

// eslint-disable-next-line prettier/prettier
const InputModal = extend(
	(({
		children,

		style,
		className,

		draggable = true,
		title,

		onClose,
		onSubmit,
	}) => {
		const headerOnClose = useCallback(() => {
			onClose?.();
		}, [onClose]);

		const footerOnCancel = useCallback(() => {
			onClose?.();
		}, [onClose]);

		const footerOnSave = useCallback(() => {
			onSubmit?.();
		}, [onSubmit]);

		const content = useMemo(
			() => (
				<Root
					style={style}
					className={className}
					sizes="auto! 1fr auto!"
				>
					<Header
						draggable={draggable}
						title={title}
						onClose={headerOnClose}
					/>
					{children}
					<Footer onCancel={footerOnCancel} onSave={footerOnSave} />
				</Root>
			),
			[
				children,
				className,
				draggable,
				footerOnCancel,
				footerOnSave,
				headerOnClose,
				style,
				title,
			],
		);

		return (
			<Modal dimmed>
				{draggable ? (
					<Draggable handle=".draggable-area">{content}</Draggable>
				) : (
					content
				)}
			</Modal>
		);
	}) as FC<MultiSelectWithModal.Props>,
	{
		root: (Root as any).styledComponentId,
	},
);

declare namespace MultiSelectWithModal {
	interface Props extends PropsWithChildren, StyleProps {
		draggable?: boolean;
		title?: string;

		onClose?: () => void;
		onSubmit?: () => void;
	}
}

export default InputModal;
