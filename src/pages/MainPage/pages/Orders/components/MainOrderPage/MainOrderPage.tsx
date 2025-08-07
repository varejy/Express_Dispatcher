/* eslint-disable no-shadow */

import React, { FC, useEffect, useMemo } from "react";
import styled from "styled-components";
import {
	Grid,
	GridGroupArea,
	GridDragArea,
	Column,
	Row,
	useInternal,
	Wrapper,
} from "uikit";

import WidgetRouter from "../../../../../../components/OrderPageWidgets/WidgetRouter";
import styles from "./WidgetLayout.module.css";
import { SVGgeneral } from "../../../../../../utils/generalSprite";
import { ModalInterface } from "../../../../../../redux/constants/OrdersPage";
import {
	useTypedDispatch,
	useTypedSelector,
} from "../../../../../../redux/store";
import widgets from "../../../../../../redux/reducers/widgets";

const StyledMainOrderPage = styled.div`
	flex-grow: 1;
	position: relative;
	background-color: #dbe0e7;
	padding: 10px;
`;

const ItemRoot = styled.div`
	background: white;
	user-select: none;
	height: 100%;

	border-radius: 5px;
	filter: drop-shadow(0px 3px 6px rgba(33, 51, 63, 0.15));

	overflow: hidden;
`;

const CustomItemLayout: Grid.ItemLayout = ({ children }) => {
	const indexes = useMemo(() => Object.keys(children), [children]);
	const [selectedIndex, setSelectedIndex] = useInternal(indexes[0]);

	useEffect(() => {
		if (indexes.includes(selectedIndex)) return;

		setSelectedIndex(indexes[0]);
	}, [indexes, selectedIndex, setSelectedIndex]);
	return (
		<ItemRoot>
			<Wrapper
				wrap={(children) =>
					indexes.length > 1 || indexes.includes("table") ? (
						children
					) : (
						<GridGroupArea.GridGroupArea>
							{children}
						</GridGroupArea.GridGroupArea>
					)
				}
			>
				<Column
					sizes={indexes.length > 1 ? "auto 1fr" : "1fr"}
					maxedHeight
				>
					{indexes.length > 1 && (
						<GridGroupArea.GridGroupArea>
							<GridDragArea.GridDragArea indexes={indexes}>
								{indexes.includes("table") ? (
									<></>
								) : (
									<Row
										style={{
											background: "#ebebeb",
										}}
										maxedWidth
									>
										{indexes.map((index) => (
											<div
												key={index}
												role="button"
												tabIndex={-1}
												onMouseDown={(e) => {
													setSelectedIndex(index);
													e.stopPropagation();
												}}
												className={`${styles.tab} ${
													selectedIndex === index
														? styles.active
														: ""
												}`}
											>
												<GridDragArea.GridDragArea
													indexes={[index]}
												>
													<div>
														<SVGgeneral
															className={
																styles.dragIcon
															}
															id="drag_icon"
														/>
													</div>
												</GridDragArea.GridDragArea>
												<div>
													{
														children[index].props
															.label
													}
												</div>
												{/* <SVGgeneral
													className={styles.closeIcon}
													id="cancelbuttonicon"
												/> */}
											</div>
										))}
									</Row>
								)}
							</GridDragArea.GridDragArea>
						</GridGroupArea.GridGroupArea>
					)}
					{children[selectedIndex]}
				</Column>
			</Wrapper>
		</ItemRoot>
	);
};

const MainOrderPage: FC<any> = () => {
	const modals = useTypedSelector((state) => state.ordersPageReducer.modals);
	const dispatch = useTypedDispatch();
	const layout = useTypedSelector((state) => state.widgets.layout);

	return (
		<StyledMainOrderPage>
			<Grid
				ItemLayout={CustomItemLayout}
				gap={10}
				value={layout}
				onChange={(value) => {
					dispatch(widgets.actions.setLayout(value));
				}}
				columns={3}
				rows={20}
			>
				{modals
					.filter((item) => item.visible)
					.map((item: ModalInterface) => (
						<WidgetRouter key={item.type} {...item} />
					))}
			</Grid>
		</StyledMainOrderPage>
	);
};

export default MainOrderPage;
