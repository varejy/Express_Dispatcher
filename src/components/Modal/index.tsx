import React, { FC, PropsWithChildren, useEffect, useMemo } from "react";
import { Float, useRender } from "uikit";
import Root from "./components/Root";

// function modalCenter(options: Float.OffsetCallbackOptions) {
// 	const containerSize = options.container?.getSize() ?? {
// 		width: 0,
// 		height: 0,
// 	};
// 	const floatSize = options.float?.getSize() ?? {
// 		width: 0,
// 		height: 0,
// 	};

// 	return {
// 		x: (Number(containerSize.width) - Number(floatSize.width)) / 2,
// 		y: (Number(containerSize.height) - Number(floatSize.height)) / 2,
// 	};
// }

const Modal: FC<Modal.Props> = ({
	children,
	containerId = "page-content",
	dimmed = false,
}) => {
	const render = useRender();

	const container = useMemo(
		() => Float.Container.get(containerId),
		[containerId],
	);

	const size = container?.getSize() ?? {
		width: 0,
		height: 0,
	};

	useEffect(() => {
		const resizeHandler = () => render(true);

		container?.on("size", resizeHandler);

		return () => {
			container?.off("size", resizeHandler);
		};
	}, [container, render]);

	return (
		<Float
			style={{ zIndex: 2 }}
			containerId={containerId}
			trackerId={containerId}
		>
			<Root dimmed={dimmed} style={size} align="center" justify="center">
				{children}
			</Root>
		</Float>
	);
};

declare namespace Modal {
	interface Props extends PropsWithChildren {
		containerId?: string;

		dimmed?: boolean;
	}
}

export default Modal;
