import React, { ComponentType, useEffect } from "react";
import { useHistory } from "react-router-dom";
import { useTypedDispatch, useTypedSelector } from "../../redux/store";
import getGlobalSettings from "../../redux/services/Settings/global/get";

export default function RequireAuth(Component: ComponentType) {
	return function ComponentWithMiddleware(props: Record<string, unknown>) {
		const dispatch = useTypedDispatch();
		const history = useHistory();

		const token = useTypedSelector((state) => state.session.token);
		const user = useTypedSelector((state) => state.account.user);
		const loaded = useTypedSelector((state) => state.settingState.loaded);

		const { connected, authorized } = useTypedSelector(
			(state) => state.prpc,
		);

		useEffect(() => {
			if (!token || (connected && !authorized)) {
				history.push("/login");
			} else if (!loaded) {
				dispatch(getGlobalSettings());
			}
		}, [history, token, connected, authorized, loaded, dispatch]);

		return !connected || !authorized || !user ? (
			<></>
		) : (
			<Component {...props} />
		);
	};
}
