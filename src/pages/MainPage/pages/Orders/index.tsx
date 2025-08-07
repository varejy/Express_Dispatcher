import React, { useEffect, useState } from "react";
import styled from "styled-components";

import { Column } from "uikit";
import HeaderOrder from "./components/OrderHeader/OrderHeaderPage";
import MainOrderPage from "./components/MainOrderPage/MainOrderPage";
import { OrderModal } from "./components/OrderModal/index";

import { CloseOrderModal } from "../../../../components/CloseOrderModal";
import { CopyOrderModal } from "../../../../components/CopyOrderModal";
import usePRPC from "../../../../hooks/usePRPC";
import orderPage from "../../../../redux/reducers/OrdersPage";
import getCars from "../../../../redux/services/Car/getCars";
import getPolygons from "../../../../redux/services/Map/polygons";
import getServices from "../../../../redux/services/Preferences/Services/getServices";
import getClasses from "../../../../redux/services/Preferences/CarClass/getClasses";
import openOrderCard from "../../../../redux/services/Order/card/openOrderCard";
import initOrderCard from "../../../../redux/services/Order/card/initOrderCard";
import closeOrderCard from "../../../../redux/services/Order/card/closeOrderCard";
import loadCarsPositions from "../../../../redux/services/Order/getCarsPositions";
import { useTypedDispatch, useTypedSelector } from "../../../../redux/store";
import AssignOrderToDriverModal from "../../../../components/AssignOrderToDriverModal";
import subscribeExecutors from "../../../../redux/services/Executor/subscribeExecutors";

const StyledMainPage = styled.div`
	flex-grow: 1;
	display: flex;
	flex-direction: row;
	justify-content: flex-start;
	align-items: stretch;
`;

export default function OrdersPage() {
	const [closeOrderModalVisible, setCloseOrderModalVisible] = useState(false);
	const [copyOrderModalVisible, setCopyOrderModalVisible] = useState(false);
	const [assignOrderModalVisible, setAssignOrderModalVisible] =
		useState(false);
	const prpcow = usePRPC();
	const activeOrder = useTypedSelector(
		(state) => state.ordersPageReducer.activeOrder,
	);
	const ordersType = useTypedSelector(
		(state) => state.ordersPageReducer.ordersType,
	);
	const modal = useTypedSelector((state) => state.ordersPageReducer.modal);
	const [activePoint, setActivePoint] = useState(-1);
	const dispatch = useTypedDispatch();
	const [pointModal, setPointModal] = useState({
		visible: false,
		isEdit: false,
	});

	const closeCards = React.useCallback((ids: any[] = []) => {
		dispatch(closeOrderCard(...ids));
	}, []);

	useEffect(() => {
		dispatch(initOrderCard());
		dispatch(getPolygons());
		dispatch(getCars());
		dispatch(subscribeExecutors());
		dispatch(getServices());
		dispatch(getClasses());
	}, []);

	useEffect(() => {
		const time = setInterval(() => {
			dispatch(loadCarsPositions());
			// TODO: take interval from settings
		}, 4000);

		return () => {
			clearInterval(time);
		};
	}, [dispatch]);

	return (
		<Column
			style={{
				flexGrow: 1,
			}}
		>
			{modal.open && (
				<OrderModal
					activePoint={activePoint}
					setActivePoint={setActivePoint}
					close={closeCards}
					pointModal={pointModal}
					setPointModal={setPointModal}
				/>
			)}

			<HeaderOrder
				canCloseOrder={ordersType !== "closed" && activeOrder?.id}
				setAssignOrderModalVisible={() =>
					activeOrder.id && setAssignOrderModalVisible(true)
				}
				onOpenEditOrderModal={() => {
					if (activeOrder?.id) {
						dispatch(openOrderCard(activeOrder.id));
					}
				}}
				setCloseOrderModalVisible={() =>
					activeOrder.id && setCloseOrderModalVisible(true)
				}
				setCopyOrderModalVisible={() =>
					activeOrder.id && setCopyOrderModalVisible(true)
				}
				toggleModalStatus={() => {
					dispatch(openOrderCard());
					dispatch(orderPage.actions.setRoute([]));
				}}
			/>

			<StyledMainPage>
				<MainOrderPage />
			</StyledMainPage>

			{closeOrderModalVisible && activeOrder.id && (
				<CloseOrderModal
					onClose={() => setCloseOrderModalVisible(false)}
				/>
			)}
			{copyOrderModalVisible && activeOrder.id && (
				<CopyOrderModal
					onClose={() => setCopyOrderModalVisible(false)}
				/>
			)}

			{assignOrderModalVisible && activeOrder.id && (
				<AssignOrderToDriverModal
					onClose={() => setAssignOrderModalVisible(false)}
				/>
			)}
		</Column>
	);
}
