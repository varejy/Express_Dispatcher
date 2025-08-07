import React, { ComponentType, useEffect } from "react";
import { useHistory } from "react-router-dom";
import { useTypedSelector } from "../../redux/store";

export default function RequireNotAuth(Component: ComponentType) {
	return function ComponentWithMiddleware(props: Record<string, unknown>) {
		const history = useHistory();

		const { connected, authorized } = useTypedSelector(
			(state) => state.prpc,
		);

		useEffect(() => {
			if (connected && authorized) history.push("/");
		}, [history, connected, authorized]);

		return !connected || authorized === true ? (
			<></>
		) : (
			<Component {...props} />
		);
	};
}
