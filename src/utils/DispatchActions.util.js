import React, { useState } from "react";
import { useDispatch } from "react-redux";

const actionCatcher = (action) => (dispatch) =>
	new Promise(async (resolve) => {
		await action()(dispatch);
		resolve();
	});

const DispatchActions =
	(...actions) =>
	(Child) =>
	() => {
		// eslint-disable-next-line react-hooks/rules-of-hooks
		const dispatch = useDispatch();
		// eslint-disable-next-line react-hooks/rules-of-hooks
		const [loaded, setLoaded] = useState(false);
		const promises = [];
		actions.forEach((item) => {
			promises.push(actionCatcher(item)(dispatch));
		});
		Promise.all(promises).then(() => setTimeout(() => setLoaded(true), 12));
		if (!loaded) {
			return (
				<div className="min-h-screen bg-gray font-sans flex items-center justify-center">
					loading...
				</div>
			);
		}

		return <Child />;
	};
export default DispatchActions;
