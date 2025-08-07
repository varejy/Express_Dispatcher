/* eslint-disable no-shadow */

import React, {
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import {
	CheckBoxWithContent,
	Column,
	Icon,
	InputGroup,
	Row,
	theme,
} from "uikit";
import styled from "styled-components";
import Draggable from "react-draggable";
import { uniq, uniqueId } from "lodash";
import useKeyBind from "../../hooks/useKeyBind";
import Modal from "../Modal";
import ModalHeader from "./components/ModalHeader";
import SearchIconBorders from "../SearchIconBorders";
import SearchTextBox from "../SearchTextBox";
import { Footer } from "./components/Footer";
import EditModal from "../EditModal";

const StyledInputGroup = styled(InputGroup.InputGroup)`
	width: 100% !important;
`;

const StyledChips = styled.div`
	display: flex;
	flex-direction: row;
	justify-content: center;
	align-items: center;
	gap: 10px;
	padding: 4px 8px;
	background: #eeeff1;
	border-radius: 4px;
	font-weight: 500;
	font-size: 12px;
	line-height: 16px;
	color: #647079;
`;

const StyledWarning = styled.div`
	color: ${theme.colors.error};
`;

const StyledClearChips = styled(StyledChips)`
	color: ${theme.colors.negative};
	background: transparent;
	cursor: pointer;
`;

const StyledList = styled(Column)`
	width: 100%;
	max-height: 435px;
	overflow-y: auto;
	${theme.scrollbar}

	& > *:not(:last-child) {
		border-bottom: 1px solid #c8cfd6;
	}
`;

interface IProps {
	active: boolean;
}

const StyledItem = styled.div<IProps>`
	padding: 16px 5px;
	display: flex;
	flex-direction: row;
	gap: 16px;
	align-items: center;
	font-size: 14px;
	line-height: 17px;
	color: #21333f;
	cursor: pointer;
	background-color: ${(props) => (props.active ? "#EBEBEB" : "white")};

	&:hover {
		background-color: #ebebeb;
	}
`;

export interface IOption {
	name: string;
	value: number;
}

const ListSelectModal = ({ value, onSubmit, options, onClose, title }) => {
	const ref = useRef<HTMLInputElement | null>(null);
	const [query, setQuery] = useState("");
	const [selected, setSelected] = useState<IOption[]>(value || []);
	const [filteredOptions, setOptions] = useState<IOption[]>([]);
	const [activeOption, setActiveOption] = useState(-1);
	const [warning, setWarning] = useState(false);

	const actualOptions = query.length ? filteredOptions : options;

	const handleSelect = (item) => {
		selected.find((option) => option.value === item.value)
			? setSelected(selected.filter((v) => v.value !== item.value))
			: setSelected([...selected, item]);
	};

	useKeyBind(["Escape"], (e) => {
		onClose();
		e.preventDefault();
		e.stopPropagation();
	});

	useEffect(() => {
		const handleKeyboardEvent = (event) => {
			const isArrows = ["arrowup", "arrowdown"].includes(
				event.key.toLowerCase(),
			);

			if (event.key === "ArrowUp") {
				setActiveOption((prev) =>
					prev - 1 < 0 ? actualOptions.length - 1 : prev - 1,
				);
			}
			if (event.key === "ArrowDown") {
				setActiveOption((prev) =>
					prev + 1 > actualOptions.length - 1 ? 0 : prev + 1,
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
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	useKeyBind(["ShiftLeft", "Equal"], () => {
		if (activeOption !== -1) {
			setSelected(uniq([...selected, actualOptions[activeOption]]));
			setQuery("");
		}
	});
	useKeyBind(["NumpadAdd"], () => {
		if (activeOption !== -1) {
			setSelected(uniq([...selected, actualOptions[activeOption]]));
			setQuery("");
		}
	});
	useKeyBind(["Minus"], () => {
		if (activeOption !== -1) {
			setSelected(
				selected.filter(
					(v) => v.value !== actualOptions[activeOption].value,
				),
			);
			setQuery("");
		}
	});
	const handleSubmit = useCallback(() => {
		if (selected.length) {
			onSubmit(selected);
		} else {
			setWarning(true);
		}
	}, [onSubmit, selected]);

	useKeyBind(["Enter"], () => handleSubmit());

	return (
		<Modal>
			<div>
				{useMemo(
					() => (
						<Draggable handle=".handle">
							<div
								style={{
									borderRadius: "10px",
									boxShadow: "0px 0px 10px 2px gray",
								}}
							>
								<ModalHeader title={title} onClose={onClose} />

								<Column
									gaps="15px*"
									align="center"
									style={{
										width: "732px",
										height: "537px",
										padding: "15px 24px",
										backgroundColor: "white",
									}}
								>
									<StyledInputGroup sizes="32px auto">
										<SearchIconBorders>
											<Icon
												id="search"
												size={16}
												colors={[
													theme.colors.disabled_text,
												]}
											/>
										</SearchIconBorders>
										<SearchTextBox
											inputRef={(input) => {
												if (ref.current || !input)
													return;
												input.focus();
											}}
											style={{ width: "100%" }}
											value={query}
											onChange={(value) => {
												if (
													!value
														.trim()
														.includes("+") &&
													!value.trim().includes("-")
												) {
													setQuery(value);
													setOptions(
														options.filter(
															(option) =>
																option.name
																	.toLocaleLowerCase()
																	.includes(
																		value.toLocaleLowerCase(),
																	),
														),
													);
													setActiveOption(0);
												}
											}}
											placeholder="Введите текст..."
										/>
									</StyledInputGroup>
									<Row
										gaps="8px*"
										wrap="wrap"
										justify="start"
										style={{
											width: "100%",
											height: "24px",
										}}
									>
										{selected.map((item) => (
											<StyledChips key={item.value}>
												{item.name}
												<span
													style={{
														cursor: "pointer",
													}}
													onClick={() =>
														setSelected(
															selected.filter(
																(v) =>
																	v.value !==
																	item.value,
															),
														)
													}
												>
													<Icon
														id="close"
														size={8}
														colors={[
															theme.colors
																.disabled_text,
														]}
													/>
												</span>
											</StyledChips>
										))}
										{Boolean(selected.length) && (
											<StyledClearChips
												onClick={() => setSelected([])}
											>
												<Icon
													id="close"
													size={8}
													colors={[
														theme.colors.negative,
													]}
												/>
												Очистить
											</StyledClearChips>
										)}
									</Row>
									<StyledList justify="start">
										{actualOptions.map((item, i) => (
											<StyledItem
												active={activeOption === i}
												key={item.value}
												onClick={() => {
													handleSelect(item);
													setWarning(false);
												}}
											>
												<CheckBoxWithContent
													gap="10px"
													value={Boolean(
														selected.find(
															(option) =>
																option.value ===
																item.value,
														),
													)}
													onChange={(status) => {
														!status
															? setSelected(
																	selected.filter(
																		(v) =>
																			v.value !==
																			item.value,
																	),
															  )
															: setSelected([
																	...selected,
																	item,
															  ]);
														setWarning(false);
													}}
												>
													{item.name}
												</CheckBoxWithContent>
											</StyledItem>
										))}
									</StyledList>
									{warning && (
										<StyledWarning>
											Выбор обязателен
										</StyledWarning>
									)}
								</Column>
								<Footer
									save={() => handleSubmit()}
									cancel={onClose}
								/>
							</div>
						</Draggable>
					),
					[
						activeOption,
						actualOptions,
						handleSelect,
						handleSubmit,
						onClose,
						options,
						query,
						selected,
						title,
						warning,
					],
				)}
			</div>
		</Modal>
	);
};

export default ListSelectModal;
