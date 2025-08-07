import { getPRPC } from "../../hooks/usePRPC";
import createRPCQuery from "../../utils/createRPCQuery.util";

abstract class Base {
	protected static request(callback: (prpc: any) => any) {
		const prpc = getPRPC();

		if (!prpc) return null;

		return createRPCQuery(() => callback(prpc));
	}
}

export default Base;
