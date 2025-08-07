import { useRef } from "react";

function useIsFirstRender() {
	const isFirstRenderRef = useRef(true);
	const isFirstRender = isFirstRenderRef.current;

	isFirstRenderRef.current = false;

	return isFirstRender;
}

export default useIsFirstRender;
