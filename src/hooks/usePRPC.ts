/* eslint-disable no-shadow */

import { Dispatch, useEffect, useState } from "react";

const PRPCSetters: Dispatch<any>[] = [];
const state: { prpc: any } = { prpc: null };

export function setPRPC(prpc: any) {
	if (state.prpc && state.prpc !== prpc) {
		state.prpc.removeAllListeners();
		state.prpc.session.close();
	}

	state.prpc = prpc;

	PRPCSetters.forEach((PRPCSetter) => PRPCSetter(prpc));
}

export function getPRPC() {
	return state.prpc;
}

export default function usePRPC() {
	const [PRPC, setPRPC] = useState<any>(null);

	useEffect(
		() => () => {
			PRPCSetters.splice(PRPCSetters.indexOf(setPRPC), 1);
		},
		[],
	);

	PRPCSetters.push(setPRPC);

	return PRPC;
}
