import React, { FC, useState } from "react";

import styled from "styled-components";

import { Budge } from "uikit";
import { files } from "../../../style/OrderSVG";
import { SVGgeneral } from "../../../../../../../utils/generalSprite";

import { Button } from "../../../../../../../components/OrderButton/OrderButton";
import {
	EMPTY_ORDER_TEMPLATE,
	ORDERS_TYPES,
} from "../../../../../../../redux/constants/OrdersPage";
import {
	useTypedDispatch,
	useTypedSelector,
} from "../../../../../../../redux/store";
import { StyledInput } from "../OrderHeaderPage";
import orderPage from "../../../../../../../redux/reducers/OrdersPage";

const StyledHeaderButton = styled.div`
	border-radius: 0px;
	display: flex;
	flex-direction: row;
	flex-wrap: nowrap;
	justify-content: space-between;
	align-items: center;

	.headerBlock {
		display: flex;
		flex-direction: row;
		flex-grow: 1;
	}

	.rightHeaderBlock {
		display: flex;
		flex-direction: row;
	}

	.badge {
		width: 200px;
		display: flex;
		flex-direction: row;
		flex-wrap: nowrap;
		justify-content: space-evenly;
		align-items: center;
	}

	.buttons {
		display: grid;
		gap: 6px;
		grid-template-columns: 1fr;
		display: flex;
		flex-direction: row;
		flex-wrap: nowrap;
		justify-content: space-evenly;
		align-items: center;
	}
`;
interface Props {}

// eslint-disable-next-line import/prefer-default-export
export const HeaderButton: FC<Props> = () => {
	const ordersType = useTypedSelector(
		(state) => state.ordersPageReducer.ordersType,
	);
	const orders = useTypedSelector((state) => state.ordersPageReducer.orders);
	const dispatch = useTypedDispatch();

	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const [inputValue, setInputValue] = useState<string>();

	function eventHandler(event) {
		event.preventDefault();
		event.stopPropagation();
	}

	function inputHandler(event) {
		eventHandler(event);
		setInputValue(event.target.value);
	}

	const handleOrdersType = (type) => {
		dispatch(orderPage.actions.setRoute([]));
		dispatch(orderPage.actions.setActiveOrder(EMPTY_ORDER_TEMPLATE));
		dispatch(orderPage.actions.setOrdersType(type));
	};
	return (
		<StyledHeaderButton>
			<div className="headerBlock">
				<div className="buttons">
					<Button
						text={`Горячие (${orders[ORDERS_TYPES.LIVE]?.count})`}
						type={
							ordersType === ORDERS_TYPES.LIVE
								? "active"
								: "secondary"
						}
						onClick={() => handleOrdersType(ORDERS_TYPES.LIVE)}
					/>
					<Button
						text={`Предварительные (${
							orders[ORDERS_TYPES.PRELIMINARY]?.count
						})`}
						type={
							ordersType === ORDERS_TYPES.PRELIMINARY
								? "active"
								: "secondary"
						}
						onClick={() =>
							handleOrdersType(ORDERS_TYPES.PRELIMINARY)
						}
					/>
					<Button
						text={`Выполняются (${
							orders[ORDERS_TYPES.EXECUTABLE]?.count
						})`}
						type={
							ordersType === ORDERS_TYPES.EXECUTABLE
								? "active"
								: "secondary"
						}
						onClick={() =>
							handleOrdersType(ORDERS_TYPES.EXECUTABLE)
						}
					/>
					<Button
						text={`Все (${orders[ORDERS_TYPES.ALL]?.count})`}
						type={
							ordersType === ORDERS_TYPES.ALL
								? "active"
								: "secondary"
						}
						onClick={() => handleOrdersType(ORDERS_TYPES.ALL)}
					/>
					<Button
						text={`Архив (${orders[ORDERS_TYPES.CLOSED]?.count})`}
						type={
							ordersType === ORDERS_TYPES.CLOSED
								? "active"
								: "secondary"
						}
						onClick={() => handleOrdersType(ORDERS_TYPES.CLOSED)}
					/>
				</div>
			</div>
			<div className="rightHeaderBlock">
				<StyledInput>
					<div className="inputGroup">
						<SVGgeneral
							id="search"
							style={{
								marginRight: "10px",
							}}
						/>
						<input
							className="input-textfield"
							type="text"
							placeholder="Поиск..."
							onChange={inputHandler}
						/>
					</div>
				</StyledInput>
				<div className="badge">
					<Budge.Budge
						numberBudge={false}
						circle={false}
						number={0}
						icon={files}
						id="filtered"
					/>
					<Budge.Budge
						numberBudge={false}
						circle={false}
						number={0}
						icon={files}
						id="filtered_time"
					/>
					<Budge.Budge
						numberBudge={false}
						circle={false}
						number={0}
						icon={files}
						id="filtered_dismiss"
					/>
					<Budge.Budge
						numberBudge={false}
						circle={false}
						number={0}
						icon={files}
						id="bx_support"
					/>
					<Budge.Budge
						numberBudge={false}
						circle={false}
						number={0}
						icon={files}
						id="refresh"
					/>
				</div>
			</div>
		</StyledHeaderButton>
	);
};
