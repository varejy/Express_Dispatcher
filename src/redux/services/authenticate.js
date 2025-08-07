import fetcher from "../../utils/fetcher";

import domain from "./domain/domain";

export default function refreshToken() {
	return (dispatch) =>
		fetcher(`${domain}auth`, "GET", {
			headers: new Headers({
				// eslint-disable-next-line no-undef
				Authorization: `Bearer ${localStorage.getItem(
					"account.token",
				)}`,
			}),
		})
			.then((payload) => payload)
			.catch((error) => error);
}
