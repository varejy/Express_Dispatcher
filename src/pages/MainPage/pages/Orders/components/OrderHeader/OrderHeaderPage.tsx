/* eslint-disable no-shadow */

import React, { useEffect, useState } from "react";
import styled from "styled-components";

import { Collapse } from "@mui/material";
import { InputBorders, theme } from "uikit";
import { isEqual } from "lodash";
import { HeaderButton } from "./components/HeaderButton";
import { HeaderBadge } from "./components/HeaderBadge";
import { SVGgeneral } from "../../../../../../utils/generalSprite";
import {
	useTypedDispatch,
	useTypedSelector,
} from "../../../../../../redux/store";
import getCompanies from "../../../../../../redux/services/Company/getCompanies";
import { useKeyBindSettings } from "../../../../../../hooks/useKeyBindSettings";
import trackOrders from "../../../../../../redux/services/Order/trackOrders";
import orderPage from "../../../../../../redux/reducers/OrdersPage";
import { VISIBLE_ORDERS_COUNT } from "../../../../../../redux/constants/OrdersPage";

const StyledHeaderOrder = styled.div`
	width: 100%;
	display: flex;
	flex-direction: column;
	box-shadow: 0px 1px 0px rgba(0, 0, 0, 0.05);
	border-radius: 0px;
	position: relative;
	z-index: 2;
	background-color: white;
	padding: 0 7px 7px;
	gap: 7px;
`;

const StyledDepartmentItem = styled.div`
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
	padding: 4px 10px;
	border-radius: 5px;
	cursor: pointer;

	font-weight: 600;
	font-size: 13px;
	line-height: 20px;

	color: rgba(33, 51, 63, 0.7);
`;

const StyledContentDepartments = styled.div`
	width: 100%;
	background: #ffffff;
	display: flex;
	gap: 10px;
	padding: 6px 10px;
	flex-wrap: wrap;
	box-shadow: 0px 1px 0px #dee0e2;
`;

export const StyledInput = styled(InputBorders.InputBorders)`
	height: 32px;
	width: 230px;
	border-radius: 5px;

	.inputGroup {
		display: flex;
		flex-direction: row;
		flex-wrap: nowrap;
		justify-content: flex-start;
		align-items: center;
	}

	.input-textfield {
		width: 100%;
		height: 100%;
		font-family: ${theme.font.n};
		font-weight: 400;
		line-height: 18px;
		font-size: 14px;
	}
`;

const StyledCollapseBtn = styled.div`
	cursor: pointer;
	display: flex;
	justify-content: center;
	width: 100%;
	z-index: -999;
`;

const StyledCollapseHeader = styled.div`
	border-bottom: 1px solid #dee0e2;
	display: flex;
	justify-content: space-between;
	height: 46px;
`;

const StyledTabs = styled.div`
	display: flex;
`;
const StyledTab = styled.div`
	font-weight: 600;
	font-size: 13px;
	line-height: 16px;
	display: flex;
	align-items: center;
	cursor: pointer;
	justify-content: center;
	padding: 12px 20px;
	color: #647079;

	&.active {
		border-bottom: 2px solid #03a9f4;
		color: #03a9f4;
	}
`;

function getColor(index, length = 2) {
	return ["#E0EDD4", "#FFE6E6"][index % length];
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const CARD_SHORTCUTS = {
	EDIT: "F9",
	OPEN: "F5",
	COPY: "F6",
	DELETE: "Delete",
};

export default function HeaderOrder({
	canCloseOrder,
	toggleModalStatus,
	setCloseOrderModalVisible,
	setAssignOrderModalVisible,
	onOpenEditOrderModal,
	setCopyOrderModalVisible,
}) {
	useKeyBindSettings("editOrder", (event) => {
		onOpenEditOrderModal();
		event.preventDefault();
		event.stopPropagation();
	});
	useKeyBindSettings("newOrder", (event) => {
		toggleModalStatus();
		event.preventDefault();
		event.stopPropagation();
	});
	useKeyBindSettings("copyOrder", (event) => {
		setCopyOrderModalVisible();
		event.preventDefault();
		event.stopPropagation();
	});
	useKeyBindSettings("closeOrder", () => {
		setCloseOrderModalVisible();
	});

	useEffect(() => {
		dispatch(getCompanies());
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const [expanded, setExpanded] = useState(false);
	const [activeCompanyID, setActiveCompanyID] = useState(-1);
	const originCompanies = useTypedSelector(
		(state) => state.ordersPageReducer.companies,
	);
	const ordersFilterIds = useTypedSelector(
		(state) => state.ordersPageReducer.ordersFilterIds,
	);

	const companies = {
		...originCompanies,
		items: originCompanies?.items?.length
			? originCompanies?.items?.map((company) => ({
					...company,
					taxiServices: company.taxiServices.map((service) => ({
						...service,
						orders: service.orders.filter(
							(order) => order.closedAt === null,
						),
					})),
			  }))
			: [],
	};

	const handleExpandClick = () => {
		setExpanded(!expanded);
	};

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

	function allServicesInCompanyIsActive() {
		const companiesServicesIds = companies.items
			.find((item) => item.id === activeCompanyID)
			?.taxiServices.map((item) => item.id);
		return isEqual(ordersFilterIds, companiesServicesIds);
	}

	const allTaxiServices = companies.items.length
		? companies.items
				.map((item) =>
					item.taxiServices.map((service) => ({
						...service,
						companyID: item.id,
					})),
				)
				.flat()
		: [];

	const handleFilter = (newId) => {
		if (!Array.isArray(newId)) {
			const newIds =
				ordersFilterIds.indexOf(newId) === -1
					? [...ordersFilterIds, newId].filter((item) => item)
					: ordersFilterIds.filter((id) => id !== newId);
			dispatch(
				trackOrders({
					taxiServiceIds: newIds,
					limit: VISIBLE_ORDERS_COUNT,
				}),
			);
			dispatch(orderPage.actions.setFilteredOrdersID({ ids: newIds }));
		} else if (Array.isArray(newId)) {
			dispatch(
				trackOrders({
					taxiServiceIds: newId,
					limit: VISIBLE_ORDERS_COUNT,
				}),
			);
			dispatch(orderPage.actions.setFilteredOrdersID({ ids: newId }));
		}
	};

	useEffect(() => {
		handleFilter(null);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	return (
		<StyledHeaderOrder>
			<div>
				<Collapse in={expanded}>
					<StyledCollapseHeader>
						<StyledTabs>
							<StyledTab
								onClick={() => {
									setActiveCompanyID(-1);
									const ids = allTaxiServices.map(
										(item) => item.id,
									);
									handleFilter(ids);
								}}
								className={
									activeCompanyID === -1 ? "active" : ""
								}
							>
								Все (
								{
									allTaxiServices
										.map((item) => item.orders)
										.flat().length
								}
								)
							</StyledTab>
							{companies.items.map((item, i) => (
								<StyledTab
									onClick={() => {
										const ids = item.taxiServices.map(
											(service) => service.id,
										);
										handleFilter(ids);
										setActiveCompanyID(item.id);
									}}
									className={
										activeCompanyID === item.id
											? "active"
											: ""
									}
									style={{
										background: getColor(item.id),
									}}
									key={`${i + 1}`}
								>
									{`${item?.name?.ru} (${
										item?.taxiServices
											.map((item) => item.orders)
											.flat().length
									})`}
								</StyledTab>
							))}
						</StyledTabs>
						<StyledInput style={{ margin: "7px 0" }}>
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
					</StyledCollapseHeader>
					<StyledContentDepartments>
						<StyledDepartmentItem
							onClick={() => {
								const ids =
									activeCompanyID !== -1
										? companies.items
												.find(
													(item) =>
														item.id ===
														activeCompanyID,
												)
												.taxiServices.map(
													(service) => service.id,
												)
										: [];
								handleFilter(
									isEqual(ordersFilterIds, ids) ? [] : ids,
								);
							}}
							style={{
								background: "#EBEBEB",
								color: (
									activeCompanyID !== -1
										? !allServicesInCompanyIsActive()
										: allTaxiServices.length ===
												ordersFilterIds.length ||
										  ordersFilterIds.length
								)
									? "rgba(33,51,63,0.7)"
									: "#03a9f4",
							}}
						>
							Все (
							{activeCompanyID !== -1
								? companies.items
										.find(
											(item) =>
												item.id === activeCompanyID,
										)
										?.taxiServices.map(
											(item) => item.orders,
										)
										.flat().length
								: allTaxiServices
										.map((item) => item.orders)
										.flat().length}
							)
						</StyledDepartmentItem>
						{activeCompanyID !== -1
							? companies.items
									.find((item) => item.id === activeCompanyID)
									?.taxiServices.map((item, i) => {
										const isActive =
											ordersFilterIds.includes(item.id)
												? "contrast(75%)"
												: "grayscale(0%)";
										return (
											<StyledDepartmentItem
												onClick={() => {
													handleFilter(item.id);
												}}
												key={`${i + 1}`}
												style={{
													background:
														getColor(
															activeCompanyID,
														),
													filter: isActive,
												}}
											>
												{`${item.settlement.ru} (${item.orders.length})`}
											</StyledDepartmentItem>
										);
									})
							: allTaxiServices.map((item, i) => {
									const isActive = ordersFilterIds.includes(
										item.id,
									);
									return (
										<StyledDepartmentItem
											onClick={() =>
												handleFilter(item.id)
											}
											key={`${i + 1}`}
											style={{
												background: getColor(
													item.companyID,
												),
												filter: isActive
													? "contrast(75%)"
													: "grayscale(0%)",
											}}
										>
											{`${item.settlement.ru} (${item.orders.length})`}
										</StyledDepartmentItem>
									);
							  })}
					</StyledContentDepartments>
				</Collapse>
				<StyledCollapseBtn>
					<span
						style={{ zIndex: "9999", position: "fixed" }}
						onClick={handleExpandClick}
					>
						<SVGgeneral id="arrowButton" />
					</span>
				</StyledCollapseBtn>
			</div>
			<HeaderButton />
			<HeaderBadge
				setAssignOrderModalVisible={setAssignOrderModalVisible}
				canCloseOrder={canCloseOrder}
				onOpenEditOrderModal={onOpenEditOrderModal}
				setCloseOrderModalVisible={setCloseOrderModalVisible}
				toggleModalStatus={toggleModalStatus}
				setCopyOrderModalVisible={setCopyOrderModalVisible}
			/>
		</StyledHeaderOrder>
	);
}
