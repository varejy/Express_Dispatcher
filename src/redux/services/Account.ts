import { Dispatch } from "redux";
import { getPRPC } from "../../hooks/usePRPC";
import createRPCQuery from "../../utils/createRPCQuery.util";
import account from "../reducers/account";

export default class Account {
	static me(id: string) {
		return async (dispatch: Dispatch) => {
			const prpc = getPRPC();

			if (!prpc?.theirsModel?.dispatcher) return;

			const result = await createRPCQuery(() =>
				prpc.theirsModel.dispatcher.getById(id),
			);

			dispatch(account.actions.setUser(result));
		};
	}
}
