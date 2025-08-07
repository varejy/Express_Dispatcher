/* eslint-disable no-shadow */

import React, { FC, useCallback, useEffect, useState } from "react";
import { cloneDeep } from "lodash";
import PointsTable from "../../PointsTable/PointsTable";
import editOrder from "../../../redux/services/Order/editOrder";
import { useTypedDispatch, useTypedSelector } from "../../../redux/store";
import PointModal from "../../PointModal";
import Modal from "../../ModalController/Modal";
import { formatOrder } from "../../../redux/constants/OrdersPage/order";
import orderPage from "../../../redux/reducers/OrdersPage";

interface Props {
	open: boolean;
}

const WidgetPreviewer: FC<Props> = () => {
	const activeOrder = useTypedSelector(
		(state) => state.ordersPageReducer.activeOrder,
	);
	const activePoint = useTypedSelector(
		(state) => state.ordersPageReducer.activePoint,
	);

	const { points = [] } = activeOrder || {};

	const dispatch = useTypedDispatch();
	const [currentOrder, setCurrentOrder] = useState(activeOrder);
	const [pointModalState, setPointModalState] = useState({
		visible: false,
		edit: false,
		paste: false,
	});

	useEffect(() => {
		setCurrentOrder(activeOrder);
	}, [activeOrder]);

	const submitOrder = useCallback(
		(order) => {
			if (!order.id) return;

			const { points, ...rest } = order;

			const data = {
				additionalParams: {
					...rest.additionalParameters,
					points,
				},
				passengers: [
					{
						customer: rest.passengers[0].customer.id,
						location: points[0]?.coordinates,
						points: points.map((item) => item?.coordinates),
					},
				],
			};

			const promise: any = dispatch(editOrder(order.id, data));
			promise.then((response) => {
				if (response.id) {
					dispatch(
						orderPage.actions.setActiveOrder(formatOrder(response)),
					);
				}
			});
		},
		[dispatch],
	);

	const moveDown = useCallback(
		(point, points) => {
			const swapPoint = (point + 1) % points.length;
			const newPoints = Array.from(points);
			const temp = newPoints[point];
			newPoints[point] = newPoints[swapPoint];
			newPoints[swapPoint] = temp;

			dispatch(
				orderPage.actions.setActiveOrder({
					...activeOrder,
					points: newPoints,
				}),
			);
			dispatch(orderPage.actions.setActivePoint(swapPoint));
			submitOrder({
				...activeOrder,
				points: newPoints,
			});
		},
		[activeOrder, dispatch, submitOrder],
	);

	const moveUp = useCallback(
		(point, points) => {
			let swapPoint = point - 1;
			if (swapPoint < 0) swapPoint += points.length;

			const newPoints = Array.from(points);
			const temp = newPoints[point];
			newPoints[point] = newPoints[swapPoint];
			newPoints[swapPoint] = temp;

			dispatch(
				orderPage.actions.setActiveOrder({
					...activeOrder,
					points: newPoints,
				}),
			);
			dispatch(orderPage.actions.setActivePoint(swapPoint));
			submitOrder({ ...activeOrder, points: newPoints });
		},
		[activeOrder, dispatch, submitOrder],
	);
	return (
		<>
			<PointsTable
				whereCalled="previewer"
				allowVertical
				activeRow={activePoint}
				onRowClick={(i) =>
					dispatch(orderPage.actions.setActivePoint(i))
				}
				data={points}
				onPastePointBtnClick={() => {
					setPointModalState({
						visible: true,
						edit: false,
						paste: true,
					});
				}}
				onAddBtnClick={() => {
					setPointModalState({
						visible: true,
						edit: false,
						paste: false,
					});
				}}
				onEdit={() => {
					if (activePoint !== -1) {
						setPointModalState({
							visible: true,
							edit: true,
							paste: false,
						});
					}
				}}
				onUpActivePoint={() => moveUp(activePoint, currentOrder.points)}
				onDownActivePoint={() =>
					moveDown(activePoint, currentOrder.points)
				}
				onDelete={() => {
					const updatedOrder = {
						...activeOrder,
						points: activeOrder?.points.filter(
							(_, i) => i !== activePoint,
						),
					};

					dispatch(orderPage.actions.setActiveOrder(updatedOrder));
					submitOrder(updatedOrder);
				}}
				displayFooter
			/>
			{pointModalState.visible && activeOrder.id && (
				<Modal>
					<PointModal
						taxiServiceId={activeOrder.taxiService?.id}
						defaultCity={{
							value: activeOrder.taxiService?.settlement.ru,
							settlement: activeOrder.taxiService?.settlement.ru,
							coordinates:
								activeOrder.taxiService?.settlementPoint,
						}}
						editPoint={pointModalState.edit && points[activePoint]}
						isFirstPoint={points.length === 0}
						onClose={() =>
							setPointModalState({
								visible: false,
								edit: false,
								paste: false,
							})
						}
						onSubmit={(point) => {
							if (pointModalState.paste) {
								const newPoints = cloneDeep(activeOrder.points);

								newPoints.splice(
									activePoint < 0
										? newPoints.length
										: activePoint,
									0,
									point,
								);

								const updatedOrder = {
									...activeOrder,
									points: newPoints,
								};

								dispatch(
									orderPage.actions.setActiveOrder(
										updatedOrder,
									),
								);
								submitOrder(updatedOrder);
							} else if (
								!pointModalState.paste &&
								pointModalState.edit
							) {
								const newPoints = Array.from(
									activeOrder.points,
								);
								newPoints[activePoint] = point;

								const updatedOrder = {
									...activeOrder,
									points: newPoints,
								};

								dispatch(
									orderPage.actions.setActiveOrder(
										updatedOrder,
									),
								);
								submitOrder(updatedOrder);
							} else {
								const updatedOrder = {
									...activeOrder,
									points: [...activeOrder.points, point],
								};

								dispatch(
									orderPage.actions.setActiveOrder(
										updatedOrder,
									),
								);
								submitOrder(updatedOrder);
							}
						}}
					/>
				</Modal>
			)}
		</>
	);
};

export default WidgetPreviewer;
