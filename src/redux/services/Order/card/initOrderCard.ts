import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import orderPage from "../../../reducers/OrdersPage";

let initialized = false;

export default function initOrderCard() {
	return async (dispatch) => {
		if (initialized) return null;

		const prpcow = getPRPC();

		if (!prpcow) return null;

		initialized = true;

		const cachedDispatcher = {};

		const getDispatcherById = async (id) => {
			if (!cachedDispatcher[id]) {
				const response = await createRPCQuery(() =>
					prpcow.theirsModel.dispatcher.getById(id),
				);

				cachedDispatcher[response.id] = {
					id: response.id,
					name: response.person.name,
					surname: response.person.surname,
					fatherName: response.person.fatherName,
				};
			}

			return cachedDispatcher[id];
		};

		const onUpdateSession = async (state) => {
			const updatedCardsPromises = state.cards.map(async (card) => {
				let { lockedBy } = card;

				if (lockedBy) {
					lockedBy = await getDispatcherById(card.lockedBy);
				}

				const order = await createRPCQuery(() =>
					prpcow.theirsModel.orders.getById(card.id),
				);

				return {
					...card,
					lockedBy,
					order,
				};
			});

			const updatedCards = await Promise.all(updatedCardsPromises);

			console.log("Update Modal State subscriber:", {
				state,
				updatedCards,
			});
			dispatch(orderPage.actions.setModalOpen(state.open));
			dispatch(
				orderPage.actions.setModalData({
					...state,
					cards: updatedCards,
				}),
			);
		};

		await createRPCQuery(() =>
			prpcow.theirsModel.orders.card.subscribe({
				ping: () => true,
				onUpdate: (state) => onUpdateSession(state),
			}),
		);

		return null;
	};
}
