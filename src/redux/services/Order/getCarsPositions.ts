import { getPRPC } from "../../../hooks/usePRPC";
import createRPCQuery from "../../../utils/createRPCQuery.util";
import orderPage from "../../reducers/OrdersPage";

function formatTime(value: number) {
	let hours: any = Math.floor(value / 3600);
	let minutes: any = Math.floor((value - hours * 3600) / 60);
	let seconds: any = value - hours * 3600 - minutes * 60;

	if (hours < 10) {
		hours = `0${hours}`;
	}
	if (minutes < 10) {
		minutes = `0${minutes}`;
	}
	if (seconds < 10) {
		seconds = `0${seconds}`;
	}

	return `${hours}:${minutes}:${seconds}`;
}
export default function loadCarsPositions() {
	return async (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return;

		const isRecent = (value) => {
			if (!value) return false;

			const start = value.date;
			const end = Date.now();
			const delta = Math.ceil((end - start) / 1000);
			console.log(
				"[loadCarsPositions]: Difference in seconds for car #%i",
				value.id,
				formatTime(delta),
			);
			return delta <= 30;
		};

		const latestPositions = await createRPCQuery(() =>
			prpcow.theirsModel.executorLocations.latest(),
		);

		dispatch(
			orderPage.actions.setCarsPosition(latestPositions.filter(isRecent)),
		);
	};
}
