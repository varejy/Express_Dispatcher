import React, { FC, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import styled from "styled-components";
import { RadioButton } from "uikit";
import useKeyBind from "../../hooks/useKeyBind";
import { formatOrder } from "../../redux/constants/OrdersPage/order";
import closeOrder from "../../redux/services/Order/closeOrder";
import {
	RootState,
	store,
	useTypedDispatch,
	useTypedSelector,
} from "../../redux/store";
import { SVGgeneral } from "../../utils/generalSprite";
import orderPage from "../../redux/reducers/OrdersPage";

const StyledWrapper = styled.div`
	position: fixed;
	z-index: 999999999999999;
	border-radius: 15px;
	width: 320px;
	margin: 0 auto;
	left: 0;
	right: 0;
	top: 50%;
	-webkit-transform: translateY(-50%);
	-moz-transform: translateY(-50%);
	-ms-transform: translateY(-50%);
	-o-transform: translateY(-50%);
	transform: translateY(-50%);
	box-shadow: 0px 3px 14px rgba(0, 0, 0, 0.2);
`;

const StyledHeader = styled.div`
	height: 64px;
	display: flex;
	border-radius: 15px 15px 0 0;
	padding: 12px 16px;
	justify-content: space-between;
	background: #ffffff;

	.titleWrapper {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}
	.title {
		font-weight: 700;
		font-size: 16px;
		line-height: 21px;
		color: #21333f;
	}
	.subtitle {
		font-style: normal;
		font-weight: 600;
		font-size: 14px;
		line-height: 17px;
		color: #647079;
	}

	.closeButton {
		cursor: pointer;
		width: 11.64px;
		height: 11.64px;
	}
`;

const StyledContent = styled.div`
	background: #ffffff;

	.row {
		font-style: normal;
		font-weight: 400;
		font-size: 14px;
		line-height: 17px;
		color: #21333f;
		padding: 12px 16px;
	}
`;

const StylesFooter = styled.div`
	display: flex;
`;

const StyledButton = styled.div`
	font-style: normal;
	font-weight: 600;
	font-size: 14px;
	line-height: 18px;
	color: #ffffff;
	width: 100%;

	& > div {
		cursor: pointer;
		display: flex;
		align-items: center;
		text-align: center;
		justify-content: center;
		width: 100%;
		height: 40px;
	}

	.blue {
		border-radius: 0 0 0 15px;
		background: #03a9f4;
	}
	.red {
		border-radius: 0 0 15px 0;
		background: #f83528;
	}
`;

interface Props {
	onClose: () => void;
}

const closeOptions = [
	{
		id: 0,
		key: "car_not_found",
		label: "Машина не найдена",
	},
	{
		id: 1,
		key: "declined_by_client",
		label: "Отказ клиента",
	},
	{
		id: 2,
		key: "tariff_calculation",
		label: "Просчет тарифа",
	},
	{
		id: 3,
		key: "operator_mistake",
		label: "Вина оператора",
	},
	{
		id: 4,
		key: "executor_mistake",
		label: "Вина водителя",
	},
	{
		id: 5,
		key: "too_expensive",
		label: "Дорого",
	},
	{
		id: 6,
		key: "client_did_not_choose_car",
		label: "Клиент не выбрал авто",
	},
	{
		id: 7,
		key: "cancel_instead_distribution",
		label: "Отмена быстрого автопоиска",
	},
];

// eslint-disable-next-line import/prefer-default-export
export const CloseOrderModal: FC<Props> = ({ onClose }) => {
	const activeOrder = useTypedSelector(
		(state: RootState) => state.ordersPageReducer.activeOrder,
	);
	const previousOrderPageState = useMemo(() => {
		const { orders, ordersType } = store.getState().ordersPageReducer;
		return { orders, ordersType };
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [activeOrder]);

	const { t } = useTranslation();
	const dispatch = useTypedDispatch();
	const [activeOption, setActiveOption] = useState(0);

	const handleSubmit = () => {
		const closableId = activeOrder.id;
		const result: any = dispatch(
			closeOrder(closableId, {
				status: closeOptions[activeOption].key,
				comment: closeOptions[activeOption].label || "",
			}),
		);

		result.then(() => {
			const { orders, ordersType } = previousOrderPageState;
			const currentOrdersTab = orders[ordersType];
			const closedOrderIndex = currentOrdersTab.items.findIndex(
				(item) => item.id === closableId,
			);

			if (closedOrderIndex !== -1 && currentOrdersTab.items.length) {
				const previousIndex = Math.max(0, closedOrderIndex - 1);

				dispatch(
					orderPage.actions.setActiveOrder(
						formatOrder(currentOrdersTab.items[previousIndex]),
					),
				);
			}
		});
		onClose();
	};

	useKeyBind(["Escape"], () => {
		onClose();
	});

	useEffect(() => {
		const handleKeyboardEvent = (event) => {
			const isArrows = ["arrowup", "arrowdown"].includes(
				event.key.toLowerCase(),
			);

			if (event.key === "ArrowUp") {
				setActiveOption((prev) =>
					prev - 1 < 0 ? closeOptions.length - 1 : prev - 1,
				);
			}
			if (event.key === "ArrowDown") {
				setActiveOption((prev) =>
					prev + 1 > closeOptions.length - 1 ? 0 : prev + 1,
				);
			}
			if (isArrows) {
				event.stopPropagation();
			}
		};
		document.addEventListener("keydown", handleKeyboardEvent, true);
		return function cleanup() {
			document.removeEventListener("keydown", handleKeyboardEvent, true);
		};
	}, []);

	useKeyBind(["Enter"], (e) => {
		handleSubmit();
		e.preventDefault();
		e.stopPropagation();
	});

	return (
		<StyledWrapper>
			<StyledHeader>
				<div className="titleWrapper">
					<div className="title">
						{t(["order_close_modal.title", "Закрыть заказ"])}
					</div>
					<div className="subtitle">{`№${activeOrder.id}`}</div>
				</div>
				<div aria-hidden onClick={onClose} className="closeButton">
					<SVGgeneral id="cancelbuttonicon" />
				</div>
			</StyledHeader>
			<StyledContent>
				<>
					{closeOptions.map((item, i) => (
						<div
							key={`${i + 1}`}
							onClick={() => {
								setActiveOption(i);
							}}
							className="row"
						>
							<RadioButton.RadioButton
								selected={activeOption === i}
								label={item.label}
							/>
						</div>
					))}
				</>
			</StyledContent>
			<StylesFooter>
				<StyledButton onClick={() => onClose()}>
					<div className="blue">Отменить</div>
				</StyledButton>
				<StyledButton onClick={() => handleSubmit()}>
					<div className="red">Закрыть заказ</div>
				</StyledButton>
			</StylesFooter>
		</StyledWrapper>
	);
};
