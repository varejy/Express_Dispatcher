/* eslint-disable no-shadow */
/* eslint-disable react/require-default-props */
/* eslint-disable no-nested-ternary */

import React, { FC, useCallback, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Table as RTable, Tooltip, Whisper } from "rsuite";
import Popper from "@mui/material/Popper";

import styled from "styled-components";

import { TwoLineList, theme } from "uikit";
import { useDebouncedCallback } from "use-debounce/lib";
import { Paper } from "@mui/material";
import { isEqual } from "lodash";
import search from "../../../../redux/services/Map/search";
import editOrder from "../../../../redux/services/Order/editOrder";
import useKeyBind from "../../../../hooks/useKeyBind";
import { useTypedSelector } from "../../../../redux/store";
import {
	createOrderPoint,
	formatOrder,
} from "../../../../redux/constants/OrdersPage/order";
import orderPage from "../../../../redux/reducers/OrdersPage";

const { Column, HeaderCell, Cell } = RTable;

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const StyledRow2 = styled.button`
	width: 100%;
	height: 100%;
	font-family: Lato;
	font-size: 14px;
	font-weight: 400;
	line-height: 14.4px;
	text-align: left;
`;

const StyledRow = styled.button`
	width: 100%;
	height: 100%;
	font-family: Lato;
	font-size: 14px;
	font-weight: 400;
	line-height: 14.4px;
	text-align: left;
`;

const StyledTable = styled(RTable as any)`
	height: 100% !important;

	.active {
		background-color: #f2faff;
	}

	.basic {
		background-color: white;
	}

	&.test {
		background-color: #ffd8d8;
	}

	.Test2 {
		background-color: rgb(235, 235, 235);
		color: rgb(33, 51, 63);
	}

	.Test2:hover::after {
		content: attr(data-title);
		position: absolute;
		left: 20%;
		top: 30%;
		z-index: 1;
		background: rgba(255, 255, 230, 0.9);
		font-family: Arial, sans-serif;
		font-size: 11px;
		padding: 5px 10px;
		border: 1px solid #333;
	}
`;

const StyledCell = styled(Cell)`
	:hover {
		background-color: #ffd8d8;
	}

	.rs-input {
		height: 100%;
		width: 100%;
	}
`;

const StyledInput = styled.input`
	height: 100%;
	width: 100%;
`;

interface ITipProps {
	isActive: boolean;
}
interface IField extends HTMLDivElement {
	scrollIntoViewIfNeeded?: any;
}

const StyledTip = styled.div<ITipProps>`
	padding: 4px 7px;
	border-top: 1px solid rgba(0, 0, 0, 0.1);

	&:hover {
		background: #ebebeb;
	}

	${(props) => (props.isActive ? `background: #EBEBEB;` : "")}
`;

const StyledOptionList = styled.div`
	display: flex;
	border-radius: 5px;
	flex-direction: column;
	overflow-x: hidden;
	overflow-y: overlay;

	&::-webkit-scrollbar {
		width: 3px;
	}

	&::-webkit-scrollbar-thumb {
		background-color: ${`${theme.colors.primary}33`};
	}

	&::-webkit-scrollbar-track {
		background-color: transparent;
	}
`;

interface IPoint {
	name?: string;
	address?: string;
	settlement?: string;
	settlementType?: string;
	district?: string;
	street?: string;
	streetType?: string;
	region?: string;
	number?: string;
	id?: string;
}
const CompactCell = ({
	rowData,
	setData,
	dataKey,
	inputTips,
	setInputTips,
	activeClass,
	activeRow,
	editableRow,
	defaultColumns,
	setRowEdit,
	handleRowClick,
	...props
}) => {
	const searchTypes = useTypedSelector(
		(state) => state.ordersPageReducer.searchTypes,
	);
	const {
		inputRequestDelayMs: delaySearchRequest,
		searchRadiusMeters: searchRadius,
		mapLanguage: mapLang,
	} = useTypedSelector((state) => state.settings.map);

	const [inputValue, onChangeInputValue] = useState("");
	const onChange = useCallback(
		(value) => onChangeInputValue(value),
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[rowData[dataKey]],
	);
	const [activeOptionId, setActiveOption] = useState(0);
	const dispatch = useDispatch();
	const specialsFields = ["house", "street", "city"];

	useEffect(() => {
		setInputTips([]);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [rowData]);

	useKeyBind(["Escape"], (e) => {
		if (editableRow) {
			setRowEdit(false);
			e.stopPropagation();
			e.preventDefault();
		}
	});

	const debounceRequestSettlement = useDebouncedCallback((value) => {
		value.replaceAll(" ", "").length
			? search(value, {
					country: "ua",
					searchType: ["settlement"],
					lang: mapLang,
			  })?.then((tips) => {
					setInputTips(tips.map((item, i) => ({ ...item, id: i })));
			  })
			: setInputTips([]);
	}, delaySearchRequest);

	const debounceRequestAddress = useDebouncedCallback((value, point) => {
		value.replaceAll(" ", "").length
			? search(value, {
					country: "ua",
					searchType:
						(Array.isArray(searchTypes)
							? searchTypes.length > 1
								? searchTypes
								: searchTypes[0]
							: searchTypes) || "street",
					near: {
						point: point?.city?.coordinates || point?.coordinates,
						radius: searchRadius,
					},
					lang: mapLang,
			  })?.then((tips) => {
					setInputTips(tips.map((item, i) => ({ ...item, id: i })));
			  })
			: setInputTips([]);
	}, delaySearchRequest);

	const getHouses = (fullAddress, point, house = 1) => {
		search(fullAddress, {
			country: "ua",
			searchType: ["address"],
			near: {
				point: point?.city?.coordinates || point?.coordinates,
				radius: searchRadius,
			},
			lang: mapLang,
		})?.then((result) => {
			if (result.length) {
				const searchedItems = result.filter((e) => e.number === house);
				const selectedHouse = searchedItems.length
					? searchedItems[0]
					: result.filter((e) => e.number.includes(house))[0] ||
					  result[0];
				setInputTips(selectedHouse.streetHouses);
			}
		});
	};

	const getHousesWithoutHouse = (street, point) => {
		search(street, {
			country: "ua",
			searchType: ["street"],
			near: {
				point: point?.city?.coordinates || point?.coordinates,
				radius: searchRadius,
			},
			lang: mapLang,
		})?.then((result) => {
			if (result.length) {
				const values =
					result.find((item) => item.street.includes(street)) ||
					result[0];
				setInputTips(values.streetHouses);
			}
		});
	};

	const getCoordinates = (fullAddress, house, point) => {
		search(fullAddress, {
			country: "ua",
			searchType: ["address"],
			near: {
				point: point?.city?.coordinates || point?.coordinates,
				radius: searchRadius,
			},
			lang: mapLang,
		})?.then((result) => {
			if (result) {
				const searchedItems = result.filter((e) => e.number === house);
				const selectedHouse = searchedItems.length
					? searchedItems[0]
					: result.filter((e) => e.number.includes(house))[0] ||
					  result[0];

				if (selectedHouse) {
					setData({
						...point,
						raw: createOrderPoint({
							...point.raw,
							house,
							customHouse: house,
							coordinates: selectedHouse?.coordinates,

							// TODO: Take data from editable input value
							flat: "",
							entrance: "",
						}),
						house,
						coordinates: selectedHouse?.coordinates,
					});
					dispatch(
						orderPage.actions.setMapCenter(
							selectedHouse?.coordinates,
						),
					);
				} else {
					setData({
						...point,
						raw: createOrderPoint({
							...point.raw,
							customHouse: house,

							// TODO: Take data from editable input value
							flat: "",
							entrance: "",
						}),
						house,
					});
					dispatch(
						orderPage.actions.setMapCenter(point.raw.coordinates),
					);
				}
			} else {
				setData({
					...point,

					house,
				});
			}
		});
	};

	const handleSetEditCellStatus = (e, status) => {
		setRowEdit(status);
		e.stopPropagation();
	};

	const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

	const open = Boolean(anchorEl);

	const handleOpenTips = useCallback((event) => {
		if (event.currentTarget) {
			setAnchorEl(event.currentTarget);
		} else {
			const editableField = document.getElementById(dataKey);
			setAnchorEl(editableField);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const handleDoubleClick = (e) => {
		if (specialsFields.includes(dataKey)) {
			if (dataKey === "house") {
				rowData.number
					? getHouses(
							`${rowData.street}, ${rowData.number}`,
							rowData,
							rowData.number,
					  )
					: getHousesWithoutHouse(rowData.street, rowData);
			}
			if (!open) handleOpenTips(e);
		}
		if (editableRow === dataKey) {
			handleSetEditCellStatus(e, false);
		} else {
			handleSetEditCellStatus(e, dataKey + rowData.id);
		}
	};

	const handleSelect = (option) => {
		if (dataKey === "city") {
			setData({
				...rowData,
				raw: createOrderPoint({
					type: option.type,
					name: option.name,
					country: option.country,
					countryCode: option.countryCode,
					settlement: option.settlement,
					settlementType: option.settlementType,
					street: "",
					streetType: "",
					district: option.district,
					region: option.region,
					house: "",

					coordinates: option.coordinates,
					customStreet: "",
					customHouse: "",

					// TODO: Take data from editable input value
					flat: "",
					entrance: "",
				}),
				city: option.settlement,
				street: "",
				house: "",
				coordinates: option.coordinates,
			});
			onChange(option.settlement);
			setInputTips([]);
		} else if (dataKey === "street") {
			const {
				name = null,
				streetType = "",
				street = "",
				district,
				region,
				streetHouses,
			} = option;
			const value =
				name || streetType + street
					? `${streetType} ${street}`
					: district || region || "Точка на карте";
			setData({
				...rowData,
				raw: createOrderPoint({
					type: option.type,
					name: option.name,
					country: option.country,
					countryCode: option.countryCode,
					settlement: option.settlement,
					settlementType: option.settlementType,
					street: option.street,
					streetType: option.streetType,
					district: option.district,
					region: option.region,
					house: option.number?.trim() || option.house?.trim(),
					coordinates: option.coordinates,
					customStreet: "",
					customHouse: "",

					// TODO: Take data from editable input value
					flat: "",
					entrance: "",
				}),
				street: value,
				house: "",
				coordinates: option.coordinates,
			});
			onChange(value);
			setInputTips(
				streetHouses.map((item, i) => ({ ...item, id: i })) || [],
			);
		} else if (dataKey === "house") {
			getCoordinates(
				`${rowData.street}, ${option.number}`,
				option.number,
				rowData,
			);
			onChange(option.number);
			setInputTips([]);
		}
		setRowEdit(false);
		dispatch(orderPage.actions.setMapCenter(option?.coordinates));
	};

	const data = {
		rowData,
		defaultColumns,
		data: props,
		dataKey,
	};

	const Overlay = ({ activeId }) => {
		const fieldRef = React.useRef<IField | null>(null);
		useEffect(() => {
			if (fieldRef.current) {
				fieldRef.current.scrollIntoViewIfNeeded(true);
			}
		}, [activeId]);
		return (
			<StyledOptionList>
				{inputTips.map((option, i) => {
					const {
						name,
						streetType = "",
						street = "",
						settlementType = "",
						number,
						settlement,
						district,
						region,
					} = option as IPoint;

					switch (dataKey) {
						case "city": {
							return (
								<StyledTip
									ref={activeId === i ? fieldRef : null}
									key={`${i + 1}`}
									isActive={activeId === i}
									onClick={() => {
										handleSelect(option);
									}}
								>
									<TwoLineList.TwoLineList
										items={[
											{
												header:
													name || streetType + street
														? `${streetType} ${street}`
														: settlementType +
														  settlement
														? `${settlementType} ${settlement}`
														: district ||
														  region ||
														  "Точка на карте",
												footer:
													district || region || " ",
											},
										]}
									/>
								</StyledTip>
							);
						}
						case "street": {
							return (
								<StyledTip
									ref={activeId === i ? fieldRef : null}
									key={`${i + 1}`}
									isActive={activeId === i}
									onClick={() => handleSelect(option)}
								>
									<TwoLineList.TwoLineList
										items={[
											name
												? {
														header:
															name ||
															streetType + street
																? `${streetType} ${street}`
																: district ||
																  region ||
																  "Точка на карте",
														footer:
															streetType + street
																? `${streetType} ${street}`
																: settlementType +
																  settlement
																? `${settlementType} ${settlement}`
																: district ||
																  region ||
																  " ",
												  }
												: {
														header:
															name ||
															streetType + street
																? `${streetType} ${street}`
																: district ||
																  region ||
																  "Точка на карте",
														footer:
															settlementType +
															settlement
																? `${settlementType} ${settlement}`
																: district ||
																  region ||
																  " ",
												  },
										]}
									/>
								</StyledTip>
							);
						}
						case "house": {
							return (
								<StyledTip
									ref={activeId === i ? fieldRef : null}
									key={`${i + 1}`}
									style={{ width: "150px" }}
									isActive={activeId === i}
									onClick={() => handleSelect(option)}
								>
									<TwoLineList.TwoLineList
										items={[
											{
												header: number || "",
												footer: "",
											},
										]}
									/>
								</StyledTip>
							);
						}
						default: {
							return (
								<StyledTip
									ref={activeId === i ? fieldRef : null}
									key={`${i + 1}`}
									isActive={activeId === i}
									onClick={() => handleSelect(option)}
								>
									<TwoLineList.TwoLineList
										items={[
											{
												header:
													streetType + street
														? `${streetType} ${street}`
														: district ||
														  region ||
														  "Точка на карте",
												footer:
													streetType + street
														? `${streetType} ${street}`
														: settlementType +
														  settlement
														? `${settlementType} ${settlement}`
														: district ||
														  region ||
														  "",
											},
										]}
									/>
								</StyledTip>
							);
						}
					}
				})}
			</StyledOptionList>
		);
	};

	const EditableField = () => {
		const handleHouseSearch = (value) => {
			const searchedItems = inputTips.filter((e) => e.number === value);
			const selectedHouse = searchedItems.length
				? searchedItems[0]
				: inputTips.filter((e) => e.number.includes(value))[0] || {};
			setActiveOption(inputTips.indexOf(selectedHouse));
		};

		useEffect(() => {
			const editableField = document.getElementById(dataKey);

			if (!editableField) return;

			editableField.addEventListener(
				"keydown",
				(e) => {
					if (specialsFields.includes(dataKey)) {
						if (e.key === "ArrowUp") {
							e.preventDefault();
							e.stopPropagation();
							setActiveOption((prev) =>
								prev - 1 < 0 ? inputTips.length - 1 : prev - 1,
							);
						} else if (e.key === "ArrowDown") {
							e.preventDefault();
							e.stopPropagation();
							setActiveOption((prev) =>
								prev + 1 > inputTips.length - 1 ? 0 : prev + 1,
							);
						} else if (e.key === "Enter") {
							if (
								inputValue.length &&
								dataKey === "house" &&
								activeOptionId === -1
							) {
								handleSelect({ number: inputValue });
							} else {
								handleSelect(inputTips[activeOptionId]);
							}
							e.preventDefault();
							e.stopPropagation();
						}
					} else if (e.key === "Enter") {
						setData({
							...rowData,
							raw: {
								...rowData.raw,
								[dataKey]: inputValue,
							},
							[dataKey]: inputValue,
						});
						setRowEdit(false);
						e.preventDefault();
						e.stopPropagation();
					} else if (e.key === "Escape") {
						setRowEdit(false);
						setInputTips([]);
					}
				},
				{ once: true },
			);
			// eslint-disable-next-line react-hooks/exhaustive-deps
		}, [activeOptionId]);

		return specialsFields.includes(dataKey) ? (
			<div style={{ height: "100%" }} aria-describedby={dataKey}>
				<StyledInput
					className="rs-input"
					id={dataKey}
					onDoubleClick={handleDoubleClick}
					placeholder={rowData[dataKey]}
					defaultValue={inputValue}
					autoFocus
					autoComplete="off"
					onChange={(event) => {
						const { value } = event.target;
						switch (dataKey) {
							case "city":
								debounceRequestSettlement(value);
								break;
							case "street":
								debounceRequestAddress(value, rowData);
								break;
							case "house":
								handleHouseSearch(value);
								break;
							default:
								handleHouseSearch(value);
						}
						onChange(value);
					}}
				/>
				<Popper
					placement="bottom-start"
					style={{ zIndex: 99999 }}
					open={open}
					anchorEl={anchorEl}
				>
					<Paper>
						<Overlay activeId={activeOptionId} />
					</Paper>
				</Popper>
			</div>
		) : (
			<StyledInput
				className="rs-input"
				id={dataKey}
				autoFocus
				autoComplete="off"
				placeholder={rowData[dataKey]}
				value={inputValue}
				onDoubleClick={handleDoubleClick}
				onChange={(event) => {
					onChange(event.target.value);
				}}
			/>
		);
	};

	return (
		<StyledCell
			{...props}
			onDoubleClick={handleDoubleClick}
			style={{ padding: 0 }}
			className={
				activeClass && activeRow === rowData.id
					? "active"
					: activeClass && rowData.id === 4
					? "test"
					: "basic"
			}
		>
			{editableRow === dataKey + rowData.id ? (
				<EditableField />
			) : (
				<StyledRow
					onClick={() => {
						setRowEdit(false);
						onChange("");
						setInputTips([]);
						handleRowClick(data);
					}}
				>
					{!rowData[dataKey] && dataKey === "street"
						? "Точка на карте"
						: rowData[dataKey]}
				</StyledRow>
			)}
		</StyledCell>
	);
};

const CompactHeaderCell = (props) =>
	props.width / props.children.length <= 9 ||
	(props.children.length > 10 && props.width < 100) ? (
		<Whisper
			followCursor
			placement="bottom"
			speaker={<Tooltip>{props.children}</Tooltip>}
		>
			<HeaderCell
				{...props}
				style={{
					padding: 3,
					paddingLeft: 6,
					backgroundColor: "#EBEBEB",
					color: "#21333F",
				}}
			/>
		</Whisper>
	) : (
		<HeaderCell
			{...props}
			style={{
				padding: 3,
				paddingLeft: 6,
				backgroundColor: "#EBEBEB",
				color: "#21333F",
			}}
		/>
	);

export interface Props {
	disabled?: boolean;
	activeRow?: any;
	data?: any;
	headerHeight?: number;
	rowHeight?: number;
	defaultColumns?: any;
	activeClass?: boolean;
	tableLoading?: boolean;
	handleRowClick?: (data) => void;
}

const Table: FC<Props> = ({
	disabled,
	activeRow,
	tableLoading,
	data: globalData,
	headerHeight,
	rowHeight,
	defaultColumns,
	activeClass = true,
	handleRowClick = () => {},
}) => {
	const [editing, setEditing] = useState(false);
	const [data, setData] = useState(globalData);
	const activeOrder = useTypedSelector(
		(state) => state.ordersPageReducer.activeOrder,
	);
	const [inputTips, setInputTips] = useState([]);
	const dispatch = useDispatch();

	const handleChangeData = useCallback((newData) => setData(newData), []);

	useEffect(() => {
		if (!isEqual(globalData, data)) {
			setEditing(false);
			handleChangeData(globalData);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [globalData]);

	const handleEditState = (updatedRow) => {
		const newList = data.map((o) => {
			if (o.id === updatedRow.id) {
				return updatedRow;
			}
			return o;
		});
		handleChangeData(newList);

		const updatedPoints = newList.map((item) => item.raw);

		if (updatedPoints.length) {
			const newData = {
				additionalParams: {
					...activeOrder.additionalParameters,
					points: updatedPoints,
				},
				passengers: [
					{
						customer: activeOrder.passengers?.[0].customer.id,
						location: updatedPoints[0]?.coordinates,
						points: updatedPoints.map((item) => item?.coordinates),
					},
				],
			};
			const promise: any = dispatch(editOrder(activeOrder.id, newData));

			promise.then((response) => {
				if (response.id) {
					dispatch(
						orderPage.actions.setActiveOrder(formatOrder(response)),
					);
				}
			});
		}
	};

	return (
		<StyledTable
			activeRow={activeRow}
			loading={tableLoading}
			hover
			showHeader
			data={data}
			bordered
			cellBordered
			headerHeight={headerHeight}
			rowHeight={rowHeight}
			fillHeight
		>
			{defaultColumns.map((column) => {
				const { key, label, width, ...rest } = column;
				return (
					<Column {...rest} key={key} width={width}>
						<CompactHeaderCell>{label}</CompactHeaderCell>
						<CompactCell
							inputTips={inputTips}
							setInputTips={setInputTips}
							setData={handleEditState}
							setRowEdit={(key) => setEditing(key)}
							handleRowClick={handleRowClick}
							editableRow={!disabled && editing}
							dataKey={key}
							rowData={data}
							activeClass={activeClass}
							activeRow={activeRow}
							defaultColumns={defaultColumns}
							fullText
						/>
					</Column>
				);
			})}
		</StyledTable>
	);
};

export default Table;
