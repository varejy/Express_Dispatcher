import React, { FC, useEffect, useMemo, useState } from "react";
import {
	Column,
	DateAndTimePicker,
	RadioButton,
	Row,
	TimeInput,
	TwoLineList,
} from "uikit";
import styled from "styled-components";
import { useSelector } from "react-redux";
import { useDebouncedCallback } from "use-debounce/lib";
import BaseModal from "../../../../InputModals/BaseModal";
import TitledInput from "../../../../../pages/MainPage/pages/Accounts/components/TitledInput";
import { IFieldProps, IStyledProps } from "../../../../../types/OrdersPage";
import { useTypedDispatch, useTypedSelector } from "../../../../../redux/store";
import SearchTextBox from "../../../../SearchTextBox";
import { InputWithTips } from "../../../../InputMapModal";
import Executor from "../../../../../services/Executor";
import searchExecutor from "../../../../../redux/services/Accounts/Executors/searchExecutors";
import assignOrderToExecutor from "../../../../../redux/services/Order/assignOrderToExecutor";
import updateExecutorWorkingStatus from "../../../../../redux/services/Accounts/Executors/updateExecutorWorkingStatus";
import { statuses } from "../..";

enum ExecutorStatus {
	AVAILABLE = "available",
	BUSY = "busy",
	DINNER = "dinner",
	HOME = "home",
	ON_ORDER = "on_order",
	CLOSED = "closed",
}

const StyledRoot = styled(Column)`
	background-color: white;
	width: 100%;
	height: 100%;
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
const StyledNotes = styled.textarea`
	border: 1px solid rgba(33, 51, 63, 0.15);
	border-radius: 5px;
	font-style: normal;
	font-weight: 400;
	font-size: 13px;
	line-height: 18px;
	padding: 5px 10px;
	resize: none;
	min-height: 100px;
	height: 100%;
	width: 100%;
`;

const Field = ({ title, value, valuePosition = "right" }: IFieldProps) => (
	<StyledField valuePosition={valuePosition}>
		<div className="title">{title}</div>
		<div className="value">{value}</div>
	</StyledField>
);
const getFullName = (item) =>
	`${item?.surname || ""} ${item?.name || ""} ${item?.fatherName || ""}`;

interface Props {
	onClose: () => void;
	onSave: (id: number, value: any, status: string) => void;
	selected: any;
}

const AssignOrderToDriverModal: FC<Props> = ({ onClose, onSave, selected }) => {
	const [callSign, setCallSign] = useState(selected?.callSign || "");
	const [tipsVisible, setTipsVisible] = useState(false);
	const [tips, setTips] = useState<Executor.Model[]>([]);
	const [executor, setExecutor] = useState<Executor.Model | null | any>(
		selected || null,
	);

	const statusToNumberEqual = {
		available: 1,
		busy: 2,
		dinner: 3,
		closed: 4,
	};

	const [requestData, setRequestData] = useState<any>();

	const [reason, setReason] = useState<string>("");

	const dispatch = useTypedDispatch();
	const activeOrder = useTypedSelector(
		(state) => state.ordersPageReducer.activeOrder,
	);
	const { inputRequestDelayMs } = useTypedSelector(
		(state) => state.settings.map,
	);

	const [until, setUntil] = useState<any>(new Date());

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

	const [radioButtonNumber, setRadioButtonNumber] = useState<number>();

	useEffect(() => {
		if (radioButtonNumber === 1) {
			setRequestData({ status: ExecutorStatus.AVAILABLE });
		} else if (radioButtonNumber === 2) {
			setRequestData({ status: ExecutorStatus.BUSY });
		} else if (radioButtonNumber === 3) {
			setRequestData({ status: ExecutorStatus.DINNER });
		} else if (radioButtonNumber === 4) {
			setRequestData({ until: Date.parse(until), reason });
		}
	}, [radioButtonNumber]);

	const requestStatus = requestData?.status ? requestData.status : "closed";

	const onClickRadioButton = (radioButtonNumber) => {
		if (radioButtonNumber === statusToNumberEqual[selected.status]) {
			//
		} else {
			setRadioButtonNumber(radioButtonNumber);
		}
	};

	return (
		<BaseModal
			title="Изменение статуса исполнителя"
			onClose={onClose}
			style={{ width: 500 }}
		>
			<div
				style={{
					height: "400px",
					borderRadius: "10px",
				}}
			>
				<StyledRoot align="start" gaps="10px 10px 50px">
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
							onSelect={([option]: any) => {
								handleSelect(option);
								setCallSign(option.callSign);
							}}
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
					<Row gaps="5px">
						<span>Статус водителя:</span>
						<span>
							{statuses[executor?.status]?.label ||
								executor?.status}
						</span>
					</Row>
					<Column gaps="5px 5px 5px 20px" style={{ width: "100%" }}>
						<RadioButton.RadioButton
							onClick={() => onClickRadioButton(1)}
							selected={radioButtonNumber === 1}
							label="Свободен"
							disabled={
								selected?.status === ExecutorStatus.AVAILABLE
							}
						/>
						<RadioButton.RadioButton
							onClick={() => onClickRadioButton(2)}
							selected={radioButtonNumber === 2}
							label="Занят"
							disabled={selected?.status === ExecutorStatus.BUSY}
						/>
						<RadioButton.RadioButton
							onClick={() => onClickRadioButton(3)}
							selected={radioButtonNumber === 3}
							label="Обед"
							disabled={
								selected?.status === ExecutorStatus.DINNER
							}
						/>
						<Row align="center" gaps="10px">
							<RadioButton.RadioButton
								onClick={() => onClickRadioButton(4)}
								selected={radioButtonNumber === 4}
								label="Закрыт через офис"
								disabled={
									selected?.status === ExecutorStatus.CLOSED
								}
							/>
							<TimeInput
								onChange={(value) => setUntil(value)}
								value={until}
							/>
						</Row>
						<StyledNotes
							value={reason}
							onChange={(e) => setReason(e.target.value)}
							placeholder="Причина"
						/>
					</Column>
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
					<div
						className="blue"
						onClick={() =>
							onSave(executor.id, requestData, requestStatus)
						}
					>
						Назначить
					</div>
				</StyledButton>
			</StylesFooter>
		</BaseModal>
	);
};

export default AssignOrderToDriverModal;
