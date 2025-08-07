declare module "@ioc:uikit/icon" {
	export type RegisteredIcon =
		| import("uikit/src/types/RegisteredIcon").default
		| import("../assets/icons").RegisteredIcon;
}
