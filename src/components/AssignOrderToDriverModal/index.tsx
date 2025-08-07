import React, { useState } from "react";
import { Column, Row, TwoLineList } from "uikit";
import styled from "styled-components";
import { useSelector } from "react-redux";
import { useDebouncedCallback } from "use-debounce/lib";
import BaseModal from "../InputModals/BaseModal";
import TitledInput from "../../pages/MainPage/pages/Accounts/components/TitledInput";
import { IFieldProps, IStyledProps } from "../../types/OrdersPage";
import { useTypedDispatch, useTypedSelector } from "../../redux/store";
import SearchTextBox from "../SearchTextBox";
import { InputWithTips } from "../InputMapModal";
import Executor from "../../services/Executor";
import searchExecutor from "../../redux/services/Accounts/Executors/searchExecutors";
import assignOrderToExecutor from "../../redux/services/Order/assignOrderToExecutor";

const StyledRoot = styled(Column)`
	background-color: white;
	width: 300px;
	height: 200px;
	padding: 15px;
`;
const StyledTip = styled.div<{ [key: string]: any }>`
	padding: 4px 7px;
	width: 100%;
	border-top: 1px solid rgba(0, 0, 0, 0.1);

	&[data-active="true"] {
		background: #ebebeb;
	}
	&:hover {
		background: #ebebeb;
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
		border-radius: 0 0 10px 0;

		background: #03a9f4;
	}
	.red {
		border-radius: 0 0 0 10px;

		background: #f83528;
	}
`;

const StyledField = styled.div<IStyledProps>`
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 4px;

	.title {
		font-weight: 500;
		font-size: 12px;
		line-height: 16px;
		color: #647079;
	}

	.value {
		font-weight: 600;
		font-size: 12px;
		line-height: 16px;
		color: #21333f;
	}
`;

const Search = styled.div`
	position: absolute;
	top: 102px;
	width: calc(100% - 30px);
	border-top: none;
	display: block;
`;

const Field = ({ title, value, valuePosition = "right" }: IFieldProps) => (
	<StyledField valuePosition={valuePosition}>
		<div className="title">{title}</div>
		<div className="value">{value}</div>
	</StyledField>
);
const getFullName = (item) =>
	`${item?.surname || ""} ${item?.name || ""} ${item?.fatherName || ""}`;

function AssignOrderToDriverModal({ onClose }) {
	const [callSign, setCallSign] = useState("");
	const [tipsVisible, setTipsVisible] = useState(false);
	const [tips, setTips] = useState<Executor.Model[]>([]);
	const [executor, setExecutor] = useState<Executor.Model | null>(null);
	const user = useTypedSelector((state) => state.account.user);
	const dispatch = useTypedDispatch();
	const activeOrder = useTypedSelector(
		(state) => state.ordersPageReducer.activeOrder,
	);
	const { inputRequestDelayMs } = useTypedSelector(
		(state) => state.settings.map,
	);

	const debounceRequest = useDebouncedCallback(() => {
		const value = callSign.trim();

		if (value.length >= 1) {
			searchExecutor(value).then((response) => {
				console.log(response, "TEST RESULT");
				const tips = [...response.items];

				if (tips.length >= 1) {
					setTips(tips);
				}

				setTipsVisible(true);
			});
		} else {
			setTips([]);
		}
	}, inputRequestDelayMs);

	const handleSelect = (item) => {
		setExecutor(item);
		setTipsVisible(false);
		setTips([]);
	};
	return (
		<BaseModal title="Предварительное назначение" onClose={onClose}>
			<div
				style={{
					borderRadius: "10px",
				}}
			>
				<StyledRoot align="start" gaps="10px*">
					<Row sizes="1fr" maxedWidth>
						<TitledInput
							title={"Позывной"}
							placeholder="Позывной"
							style={{
								minHeight: "32px",
								flex: "1 0 0",
							}}
							value={callSign}
							onChange={(value) => {
								setCallSign(value);
								debounceRequest();
							}}
						/>
					</Row>
					<Search>
						<InputWithTips
							isOpen={tipsVisible}
							query={callSign}
							selectedOptions={[]}
							options={tips}
							onSelect={([option]) => handleSelect(option)}
							displaySelected={(selected) => (
								<div>
									{selected.map((option, i) => (
										<div key={`${i + 1}`}>SELECTED</div>
									))}
								</div>
							)}
							optionRender={(
								option: { selected: boolean; value: any },
								toggleSelect,
							) => {
								const optionValue = option.value;
								const value = {
									header: getFullName(optionValue.person),
									footer: optionValue.callSign,
								};

								return (
									<StyledTip
										isActive={option.selected}
										onClick={toggleSelect}
									>
										<TwoLineList.TwoLineList
											items={[value]}
										/>
									</StyledTip>
								);
							}}
							searchFilter={() => true}
						/>
					</Search>
					<Field
						title="ФИО:"
						value={
							executor
								? getFullName(executor.person)
								: "Исполнитель не выбран"
						}
					/>
					<Field
						title="Назначил:"
						value={executor ? getFullName(user?.person) : ""}
					/>
				</StyledRoot>
			</div>
			<StylesFooter>
				<StyledButton onClick={() => onClose()}>
					<div className="red">Отменить</div>
				</StyledButton>
				<StyledButton
					onClick={() => {
						console.log(executor, activeOrder, "handle Submit");
						if (activeOrder.id && executor) {
							dispatch(
								assignOrderToExecutor(activeOrder.id, {
									executorId: executor.id,
								}),
							);
						}
						onClose();
					}}
				>
					<div className="blue">Назначить</div>
				</StyledButton>
			</StylesFooter>
		</BaseModal>
	);
}

export default AssignOrderToDriverModal;
