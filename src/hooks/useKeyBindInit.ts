import { keyDownHandler, keyUpHandler } from "./useKeyBind";
import usePrevious from "./usePrevious";

export default function useKeyBindInit() {
	const previousKeyDownHandler = usePrevious(keyDownHandler);
	const previousKeyUpHandler = usePrevious(keyUpHandler);

	if (previousKeyDownHandler)
		document.removeEventListener("keydown", previousKeyDownHandler);

	if (previousKeyUpHandler)
		document.removeEventListener("keyup", previousKeyUpHandler);

	document.addEventListener("keydown", keyDownHandler, false);
	document.addEventListener("keyup", keyUpHandler, false);
}
