import request from "superagent";
import base from "../base";

import { baseHost } from "../domain/domain";
import setAllGroups from "../../actions/Map/setAllGroups";

export default function getAllGroups(lang) {
	return (dispatch) =>
		base(
			request.get(`${baseHost}/map/localObjectGroups/list/?lang=${lang}`),
		)
			.then((payload) => {
				dispatch(setAllGroups(payload.data.items));
			})
			.catch((error) => {
				console.log(error);
				return error;
			});
}
