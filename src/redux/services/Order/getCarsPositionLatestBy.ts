import { uniqBy } from "lodash";
import { getPRPC } from "../../../hooks/usePRPC";
import createRPCQuery from "../../../utils/createRPCQuery.util";
import { store } from "../../store";
import orderPage from "../../reducers/OrdersPage";

/**
 * Get cars latest position by car id
 * @param {Object} car
 * @returns {Promise<Object>}
 * @deprecated use getCarsPositions instead
 */
export default function getCarsPositionLatestBy(car) {
	return async (dispatch) => {
		const prpcow = getPRPC();
		const { carsPosition } = store.getState().ordersPageReducer;

		if (!prpcow) return null;

		const latestPosition = await createRPCQuery(() =>
			prpcow?.theirsModel.carPosition.getLatestBy(car.id),
		);

		if (!latestPosition) return null;

		const isValid = (value) => {
			const start: any = value?.date;
			const end: any = Date.now();

			const diffInSeconds = Math.ceil((end - start) / 1000);
			console.log(
				"[getCarsPositionLatestBy]: Difference in seconds for car #%i %f sec",
				value.id,
				diffInSeconds,
				value,
			);
			return diffInSeconds <= 30;
		};

		const payload = uniqBy(
			[...carsPosition, latestPosition],
			(a: any) => a.id,
		);

		const updated = payload
			.map((item) => (+item.id === +car.id ? latestPosition : item))
			.filter(isValid);

		await dispatch(orderPage.actions.setCarsPosition(updated));

		return latestPosition;
	};
}
