/* eslint-disable react/require-default-props */

import React, { FC } from "react";
import styled from "styled-components";

import { Budge } from "uikit";
import { files } from "../../style/OrderSVG";
import {
	useTypedDispatch,
	useTypedSelector,
} from "../../../../../../redux/store";
import orderPage from "../../../../../../redux/reducers/OrdersPage";

const StyledLeftMenu = styled.div`
	background-color: white;
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	width: 56px;
	height: 100%;

	.centreBlock {
		height: calc(100% - 114px);
		display: flex;
		flex-direction: column;
		flex-wrap: nowrap;
		justify-content: flex-start;
		align-items: center;
		align-content: space-between;
	}
`;

const StyledBlock = styled.div<any>`
	display: flex;
	justify-content: center;
	align-items: center;
	width: 100%;
	height: 57px;
	border-bottom: ${(props) => props.border};

	// &:hover {
	//     border-left: 3px solid #03A9F4;
	// }
`;

interface Props {
	onClick?: () => void;
}

const RightMenu: FC<Props> = ({ onClick }) => {
	const dispatch = useTypedDispatch();
	const modals = useTypedSelector((state) => state.ordersPageReducer.modals);

	return (
		<StyledLeftMenu>
			<StyledBlock border="1px solid #DEE0E2">
				<Budge.Budge
					borderBlock
					numberBudge
					number={3}
					icon={files}
					id="notification"
				/>
			</StyledBlock>
			<div className="centreBlock">
				<StyledBlock>
					<Budge.Budge borderBlock icon={files} id="traffic" />
				</StyledBlock>
				<StyledBlock>
					<Budge.Budge borderBlock icon={files} id="taxi_driver" />
				</StyledBlock>
				<StyledBlock>
					<Budge.Budge
						onClick={() =>
							dispatch(
								orderPage.actions.setModalVisible({
									type: "map",
									visible: !modals.find(
										(item) => item.type === "map",
									)?.visible,
								}),
							)
						}
						borderBlock
						icon={files}
						id="map"
					/>
				</StyledBlock>
				<StyledBlock>
					<Budge.Budge borderBlock icon={files} id="preview" />
				</StyledBlock>
				<StyledBlock>
					<Budge.Budge borderBlock icon={files} id="communication" />
				</StyledBlock>
				<StyledBlock>
					<Budge.Budge
						borderBlock
						numberBudge
						number={3}
						icon={files}
						id="action"
					/>
				</StyledBlock>
			</div>
			<StyledBlock>
				<Budge.Budge
					borderBlock
					icon={files}
					id="round"
					onClick={() => {
						if (onClick) onClick();
					}}
				/>
			</StyledBlock>
		</StyledLeftMenu>
	);
};

export default RightMenu;
