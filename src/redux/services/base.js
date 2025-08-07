/* eslint-disable no-new */
/* eslint-disable consistent-return */
import { get } from "lodash";
import { Client } from "prpcow";
import { baseSocket } from "./domain/domain";

export default function base(request) {
	return new Promise((resolve, reject) => {
		request.end((err, res) => {
			if (err) {
				return reject(get(err, ["response", "body"], {}));
			}

			resolve(res.body || res.text);
		});
	});
}

const RECONNECTION_TIMEOUT = 1_000;
let reconnectionTimeoutId = null;

export async function prpcow(onConnected, onDisconnected, token) {
	try {
		await new Promise((resolve, reject) => {
			new Client(
				WebSocket,
				baseSocket,
				token ? [token] : [],
				{
					logger: {
						level: false,
					},
				},
				(err, session) => {
					if (err) {
						reject(err);
					} else {
						session.on("theirsModelChange", async (model) => {
							console.log(
								"[prpcow] Theirs model has been changed!",
								model,
							);
							clearTimeout(reconnectionTimeoutId);
							onConnected(session);
							resolve(session);
						});
						session.on("close", () => {
							onDisconnected();
							clearTimeout(reconnectionTimeoutId);
							reconnectionTimeoutId = setTimeout(() => {
								prpcow(onConnected, onDisconnected, token);
							}, RECONNECTION_TIMEOUT);
						});
					}
				},
			);
		});
	} catch (error) {
		console.error("Session not connected:", error);
		console.log("Reconnection attempt after 1 seconds...");
		clearTimeout(reconnectionTimeoutId);
		reconnectionTimeoutId = setTimeout(
			() => prpcow(onConnected, onDisconnected, token),
			RECONNECTION_TIMEOUT,
		);
	}
}
