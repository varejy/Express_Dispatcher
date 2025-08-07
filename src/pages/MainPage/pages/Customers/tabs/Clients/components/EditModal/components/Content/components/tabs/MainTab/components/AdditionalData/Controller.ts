import { react } from "uikit";
import { RefObject } from "react";

interface Context {}

export default class Controller extends react.ControllerBase<Context> {
	// eslint-disable-next-line class-methods-use-this
	validate() {
		return true;
	}
}
