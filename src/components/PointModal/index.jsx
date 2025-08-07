/* eslint-disable no-nested-ternary */
import React, { memo, useCallback, useEffect, useMemo, useState } from "react";
import classNames from "classnames";

import Draggable from "react-draggable";

import { useTranslation } from "react-i18next";
import {
	theme,
	InputWithTips,
	InputBorders,
	Button as UikitButton,
	TwoLineList,
} from "uikit";
import { useSelector } from "react-redux";
import { useDebouncedCallback } from "use-debounce/lib";
import styled from "styled-components";
import { Table } from "semantic-ui-react";
import { cloneDeep } from "lodash";
import search from "../../redux/services/Map/search";
import SearchFilter from "../SearchFilter/SearchFilter";
import Map from "../Map/Map";
import { Button } from "../OrderButton/OrderButton";
import { SVGgeneral } from "../../utils/generalSprite";
import styles from "./index.module.css";
import getReveal from "../../redux/services/Map/getReveal";
import useKeyBind from "../../hooks/useKeyBind";
import getValidCityName from "../../utils/getValidCityName";
import {
	createOrderPoint,
	createOrderPointFromQuery,
	stringifyPoint,
	STRINGIFY_POINT_TYPES,
} from "../../redux/constants/OrdersPage/order";
import getSectorByPoint from "../../redux/services/Sector/getSectorByPoint";
import { formatTableOrderPoint, pointTableSchema } from "../PointsTable/schema";
import PointsTableOrderModal from "../PointsTable/components/PointsTableOrderModal";
import schemaPointsModalTable from "./schemaPointsModalTable";

const StyledInputTips = styled(InputWithTips.InputWithTips)`
	height: 32px;
	width: 100% !important;
	border-radius: 5px;
	box-shadow: 0px 2px 6px rgba(0, 0, 0, 0.15);
`;

const StyledTableOrder = styled.div`
	display: flex;
	flex: 1 1 0;
	flex-direction: column;
	height: 100%;
	position: relative;
	justify-content: space-between;
`;

const StyledTip = styled.div`
	padding: 4px 7px;
	border-top: 1px solid rgba(0, 0, 0, 0.1);
	&:hover {
		background: #ebebeb;
	}
	${(props) =>
		props.isActive
			? `
		background: #EBEBEB;
	`
			: ""}
`;

const StyledInput = styled(InputBorders.InputBorders)`
	height: 32px;
	width: 100%;
	border-radius: 5px;

	.input-textfield {
		width: 100%;
		height: 100%;
		font-family: ${theme.font.n};
		font-weight: 400;
		line-height: 18px;
		font-size: 14px;
	}
`;

const isValidPointTemplate = (point) => {
	if (!point) return false;
	const plain = createOrderPoint(point);
	return Object.keys(plain).every((key) => key in point);
};

const createPointTemplate = (options) => {
	if (isValidPointTemplate(options.defaultPoint)) {
		const point = options.defaultPoint;
		return {
			coordinates: point.coordinates,
			street: {
				index: 0,
				data: point,
				value: stringifyPoint(point, STRINGIFY_POINT_TYPES.STREET),
			},
			settlement: {
				index: 0,
				data: point,
				value: getValidCityName(point.settlementType, point.settlement),
			},
			house: {
				index: 0,
				data: point,
				value: point.customHouse || point.house,
			},
			entrance: point.entrance,
			flat: point.flat,
		};
	}

	return {
		coordinates: null,
		street: {
			index: 0,
			data: null,
			value: "",
		},
		settlement: {
			index: 0,
			data: options.defaultSettlement,
			value: options.defaultSettlement?.value || "",
		},
		house: {
			index: 0,
			data: null,
			value: "",
		},
		entrance: "",
		flat: "",
	};
};

const LIST_VERTICAL_KEYS = ["ArrowUp", "ArrowDown"];

const formatStreet = (orderPointObject) => {
	if (orderPointObject.streetType && orderPointObject.street) {
		let buffer = `${orderPointObject.streetType} ${orderPointObject.street}`;
		if (orderPointObject.district) {
			buffer += `(${orderPointObject.district})`;
		}
		return buffer;
	}
	return "Точка на карте";
};

const searchHouse = (house, options = []) => {
	const searchedItems = options.filter((e) => e.number === house);
	const selectedHouse = searchedItems.length
		? searchedItems[0]
		: options.filter((e) => e.number.includes(house))[0] || options[0];
	return selectedHouse;
};

function PointModal(props) {
	const {
		popularAddresses,
		onClose,
		onSubmit,
		isFirstPoint = true,
		editPoint,
		defaultCity,
		taxiServiceId,
	} = props;
	const { t } = useTranslation();

	const defaultSearchTypes = useSelector(
		(state) => state.ordersPageReducer.searchTypes,
	);
	const carsPosition = useSelector(
		(state) => state.ordersPageReducer.carsPosition,
	);

	const {
		mapLanguage,
		inputRequestDelayMs,
		searchRadiusMeters,
		minSearchQueryLength,
	} = useSelector((state) => state.settings.map);

	const validEditablePoint = isValidPointTemplate(editPoint);

	const [title, setTitle] = useState(
		validEditablePoint
			? [
					getValidCityName(
						editPoint.settlementType,
						editPoint.settlement,
					),
					stringifyPoint(editPoint),
			  ]
					.filter((item) => item)
					.join(", ")
			: "",
	);
	const [searchTypes, setSearchTypes] = useState(
		defaultSearchTypes || ["streets"],
	);
	const [enterKeyActivated, setEnterKeyActivated] = useState(false);
	const [mapCenter, setMapCenter] = useState(defaultCity.coordinates);
	const [allowMapCentralization, setAllowMapCentralization] = useState(true);
	const [settlementTips, setSettlementTips] = useState([]);
	const [streetTips, setStreetTips] = useState([]);
	const [houseTips, setHouseTips] = useState([]);
	const [settlementTipsVisible, setSettlementTipsVisible] = useState(true);
	const [streetTipsVisible, setStreetTipsVisible] = useState(true);
	const [houseTipsVisible, setHouseTipsVisible] = useState(true);

	const [point, setPoint] = useState(
		createPointTemplate({
			defaultPoint: editPoint,
			defaultSettlement: defaultCity,
		}),
	);

	const handleSetCenter = useCallback((center) => {
		setMapCenter(center);
	}, []);

	function eventHandler(event) {
		event.preventDefault();
		event.stopPropagation();
	}

	function inputHandler(key, event) {
		eventHandler(event);
		setPoint({
			...point,
			[key]: event.target.value,
		});
	}

	const handleSubmit = useCallback(
		(immediatePoint) => {
			const local = immediatePoint || point;
			if (local.coordinates) {
				const template = createOrderPoint({
					coordinates: local.coordinates,
					flat: local.flat.trim(),
					entrance: local.entrance.trim(),
					customStreet: "",
					customHouse: local.house.value.trim(),
				});

				let submitPoint;

				if (local.house.data) {
					submitPoint = createOrderPoint({
						...template,
						type: local.house.data.type,
						name: local.house.data.name || local.house.data.title,
						country: local.house.data.country,
						countryCode: local.house.data.countryCode,
						settlement: local.settlement.data.settlement,
						settlementType: local.settlement.data.settlementType,
						street: local.house.data.street,
						streetType: local.house.data.streetType,
						district:
							local.street.data?.district ||
							local.house.data?.district,
						house:
							local.house.data.number?.trim() ||
							local.house.data.house?.trim(),
					});
				} else {
					submitPoint = createOrderPoint({
						...template,
						type: local.street.data.type,
						name: local.street.data.name || local.street.data.title,
						country: local.street.data.country,
						countryCode: local.street.data.countryCode,
						settlement:
							local.street.data.settlement ||
							local.settlement.data.settlement,
						settlementType:
							local.street.data.settlementType ||
							local.settlement.data.settlementType,
						street: local.street.data.street,
						streetType: local.street.data.streetType,
						district: local.street.data.district,
						house:
							local.street.data.number?.trim() ||
							local.street.data.house?.trim(),
					});
				}

				getSectorByPoint(local.coordinates).then((response) => {
					onSubmit({
						...submitPoint,
						sector: response
							? { id: response.id, name: response.name }
							: null,
					});
				});
			}

			onClose();
		},
		[onClose, onSubmit, point],
	);

	const debounceRequestSettlement = useDebouncedCallback((value) => {
		const canRequest = value.trim();

		if (canRequest) {
			search(value, {
				country: "ua",
				searchType: "settlement",
				lang: mapLanguage,
			}).then((tips) => setSettlementTips(tips));
		} else {
			setSettlementTips([]);
		}
	}, inputRequestDelayMs);

	const debounceRequestStreet = useDebouncedCallback((value) => {
		const canRequest = value && value.trim();
		const nearCoord =
			point.settlement.data?.coordinates || point.coordinates;

		if (canRequest) {
			search(value, {
				country: "ua",
				searchType:
					(searchTypes.length > 1 ? searchTypes : searchTypes[0]) ||
					"street",
				near: {
					point: nearCoord,
					radius: searchRadiusMeters,
				},
				lang: mapLanguage,
				taxiServiceId,
			}).then((tips) => {
				if (tips.length) {
					setStreetTips(tips);
					setHouseTips(tips[0].streetHouses || []);
				}
			});
		} else {
			setStreetTips([]);
		}
	}, inputRequestDelayMs);

	const requestHouseCoordinates = async (house) => {
		const canRequest = point && house?.trim();

		if (canRequest) {
			return search(`${point.street?.value}, ${house}`, {
				country: "ua",
				searchType: "address",
				near: {
					point:
						point.settlement.data?.coordinates ||
						point?.coordinates,
					radius: searchRadiusMeters,
				},
				limit: 1,
				lang: mapLanguage,
			}).then((result) => {
				const selectedHouse = searchHouse(house, result);
				const updatedPoint = {
					...point,
					coordinates: selectedHouse?.coordinates,
					house: {
						data: selectedHouse,
						index: houseTips.findIndex(
							(e) => e.number === (house || selectedHouse.number),
						),
						value: house || selectedHouse.number,
					},
				};
				setPoint(updatedPoint);
				setMapCenter(selectedHouse?.coordinates);
				setTitle(
					[point?.settlement?.value, point.street?.value, house]
						.filter((a) => a?.trim())
						.join(", "),
				);
				setEnterKeyActivated(true);

				return updatedPoint;
			});
		}
		return null;
	};

	const handleSettlementClose = (visible) => {
		if (visible) {
			setStreetTipsVisible(false);
			setHouseTipsVisible(false);
		}
	};

	const onPointChange = (response, coordinates) => {
		// BUG: If we move the point to a district or another object type like road, admLevel1, etc, we get undefined behavior.
		if (response.objects?.length) {
			const newPoint = cloneDeep(point);
			const result = createOrderPointFromQuery(
				{
					...response.objects[0],
					coordinates,
				},
				mapLanguage,
			);

			newPoint.coordinates = coordinates;
			newPoint.settlement.data = result;
			newPoint.settlement.value = result.settlement;
			newPoint.street.data = result;
			newPoint.street.value = formatStreet(result);

			if (result.type === "address") {
				newPoint.house.data = result;
				newPoint.house.value = result.house;
			} else {
				newPoint.house.value = "";
			}

			setMapCenter(coordinates);
			setStreetTips(
				response.objects.map((item) => ({
					...item.properties.language[mapLanguage],
					coordinates: item.properties?.geoCentroid,
				})),
			);
			setHouseTips([]);
			setSettlementTips([]);
			setPoint(newPoint);
		} else {
			setPoint({
				...point,
				coordinates,
				settlement: {
					value: "",
					data: null,
					index: 0,
				},
				street: {
					index: 0,
					data: null,
					value: "",
				},
				house: {
					index: 0,
					data: null,
					value: "",
				},
			});
		}
		setEnterKeyActivated(true);
	};

	const selectSettlement = useCallback(
		(option) => {
			setPoint({
				...point,
				settlement: {
					data: option,
					value: stringifyPoint(
						option,
						STRINGIFY_POINT_TYPES.SETTLEMENT,
					),
					index: settlementTips.findIndex(
						(e) => e.settlement === option.settlement,
					),
				},
				street: { value: "", index: 0 },
				house: { value: "", index: 0 },
			});
			setStreetTipsVisible(true);
			setHouseTipsVisible(true);
			setSettlementTipsVisible(true);
			setAllowMapCentralization(true);
			setMapCenter(option.coordinates);
			setStreetTips([]);
			setHouseTips([]);
			setSettlementTips([]);
		},
		[point, settlementTips],
	);

	const stopKeyEvents = (event) => {
		event.preventDefault();
		event.stopPropagation();
	};

	const selectStreet = useCallback(
		(option) => {
			const value = stringifyPoint(option, STRINGIFY_POINT_TYPES.STREET);

			if (option.streetHouses?.length) {
				setPoint({
					...point,
					coordinates: option.coordinates,
					settlement: {
						data: point.settlement.data,
						value: getValidCityName(
							option?.settlementType,
							option?.settlement,
						),
						index: 0,
					},
					street: {
						data: option,
						value,
						index: streetTips.findIndex(
							(e) => e.street === option.street,
						),
					},
					house: {
						data: null,
						value: "",
						index: 0,
					},
				});
				setHouseTips(option.streetHouses);
				setHouseTipsVisible(true);
			} else {
				setPoint({
					...point,
					coordinates: option.coordinates,
					settlement: {
						data: point.settlement.data,
						value: getValidCityName(
							option?.settlementType,
							option?.settlement,
						),
						index: 0,
					},
					street: {
						data: option,
						value,
						index: streetTips.findIndex(
							(e) => e.street === option.street,
						),
					},
					house: {
						value: option.number || "",
						number: option.number,
						index: 0,
					},
				});

				setHouseTips(option.streetHouses);
				setHouseTipsVisible(true);
			}

			setEnterKeyActivated(true);
		},
		[point, streetTips],
	);

	const onSettlementKeyboardEvent = useCallback(
		(event) => {
			event.stopPropagation();
			if (!settlementTips.length) return false;

			if (LIST_VERTICAL_KEYS.includes(event.key)) {
				const oldIndex = point.settlement.index;
				const newActiveOption =
					event.key === "ArrowUp"
						? oldIndex - 1 < 0
							? settlementTips.length - 1
							: oldIndex - 1
						: oldIndex + 1 > settlementTips.length - 1
						? 0
						: oldIndex + 1;
				const newPoint = { ...point };
				const { settlement = "" } = settlementTips[newActiveOption];
				newPoint.settlement = {
					data: settlementTips[newActiveOption],
					value: point.settlement.value,
					index: newActiveOption,
				};
				setTitle(settlement);
				setPoint(newPoint);
				stopKeyEvents(event);
			} else if (event.key === "Enter") {
				if (settlementTips.length) {
					selectSettlement(settlementTips[point.settlement.index]);
				}
				stopKeyEvents(event);
			} else if (event.key === "Tab") {
				selectSettlement(settlementTips[point.settlement.index]);
			}

			return true;
		},
		[point, selectSettlement, settlementTips],
	);

	const onStreetKeyboardEvent = useCallback(
		(event) => {
			event.stopPropagation();

			if (LIST_VERTICAL_KEYS.includes(event.key) && streetTips.length) {
				const prevActiveOption = point.street?.index || 0;
				const newActiveOptionIndex =
					event.key === "ArrowUp"
						? prevActiveOption - 1 < 0
							? streetTips.length - 1
							: prevActiveOption - 1
						: prevActiveOption + 1 > streetTips.length - 1
						? 0
						: prevActiveOption + 1;
				const newPoint = point;
				const activeOption = streetTips[newActiveOptionIndex];
				const {
					street = "",
					streetType = "",
					name = "",
					address = "",
					streetHouses = [],
				} = activeOption;
				const value = address || name || `${streetType}  ${street} `;
				const houseValue = streetHouses.length
					? streetHouses[0]?.number
					: "";
				newPoint.street = {
					data: activeOption,
					value: point.street.value,
					index: newActiveOptionIndex,
				};
				newPoint.house = {
					value: houseValue,
					number: houseValue,
					index: 0,
				};
				setTitle(
					`${point?.settlement?.value}, ${value}${
						streetHouses[0]?.number
							? `, ${streetHouses[0]?.number}`
							: ""
					}`,
				);
				setPoint(newPoint);
				setHouseTips(streetHouses);
				stopKeyEvents(event);
			} else if (event.key === "Enter") {
				if (streetTips.length) {
					selectStreet(point.street.data);

					const street = {
						...point.street,
						data: streetTips[point.street.index],
					};

					if (street.data?.coordinates) {
						selectStreet(street.data);
					}
				}

				if (!point.street.data?.streetHouses?.length)
					setEnterKeyActivated(true);

				if (
					enterKeyActivated &&
					!point.street.data?.streetHouses?.length
				) {
					handleSubmit();
				}
				stopKeyEvents(event);
			} else if (event.key === "Tab") {
				if (streetTips.length) {
					const street = {
						...point.street,
						data: streetTips[point.street.index],
					};
					const value =
						street.data?.address ||
						street.data?.name ||
						`${street.data?.streetType} ${street.data.street}`;

					if (street.data?.coordinates) {
						selectStreet(street.data);
					}

					setTitle(
						`${point.settlement.value}, ${value}${
							street.data?.streetHouses[0]?.number
								? `, ${street.data?.streetHouses[0]?.number}`
								: ""
						}`,
					);

					if (!street?.streetHouses?.length) {
						setEnterKeyActivated(true);
					}
				}
			}
		},
		[point, selectStreet, streetTips, enterKeyActivated, handleSubmit],
	);

	const onHouseKeyboardEvent = useCallback(
		(event) => {
			event.stopPropagation();
			if (LIST_VERTICAL_KEYS.includes(event.key) && houseTips.length) {
				const prevActiveOption = point.house?.index || 0;
				const newActiveOption =
					event.key === "ArrowUp"
						? prevActiveOption - 1 < 0
							? houseTips.length - 1
							: prevActiveOption - 1
						: prevActiveOption + 1 > houseTips.length - 1
						? 0
						: prevActiveOption + 1;
				const newPoint = { ...point };
				const { number = "" } = houseTips[newActiveOption];
				newPoint.house = {
					data: houseTips[newActiveOption],
					value: point?.house?.value,
					index: newActiveOption,
				};
				setTitle(
					`${point?.settlement?.value}, ${point?.street?.value}, ${number}`,
				);
				setPoint(newPoint);
				stopKeyEvents(event);
			} else if (event.key === "Enter") {
				if (houseTips.length) {
					const value =
						houseTips[point?.house?.index]?.number ||
						point?.house?.value;

					if (enterKeyActivated) {
						requestHouseCoordinates(value).then(handleSubmit);
					} else {
						requestHouseCoordinates(value);
					}
				}
				if (!houseTips.length && enterKeyActivated) {
					handleSubmit();
				}
				stopKeyEvents(event);
			} else if (event.key === "Tab") {
				if (houseTips.length) {
					if (point?.house?.value.length) {
						requestHouseCoordinates(point?.house?.value);
					} else {
						const house = {
							...point.house,
							data: houseTips[point?.house?.index || 0],
							value: houseTips[point?.house?.index || 0].number,
							index: point?.house?.index || 0,
						};
						requestHouseCoordinates(house.value);
					}
				}
			}
		},
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[enterKeyActivated, point, handleSubmit, houseTips],
	);

	useEffect(() => {
		if (editPoint) {
			const template = createPointTemplate({
				defaultPoint: editPoint,
				defaultSettlement: defaultCity,
			});
			setPoint(template);
			const street = template.street.value || "";
			if (street?.length >= minSearchQueryLength)
				debounceRequestStreet(street);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [editPoint, debounceRequestStreet, minSearchQueryLength]);

	useKeyBind(["Enter"], () => {
		if (houseTips.length) {
			const value =
				houseTips[point?.house?.index]?.number || point?.house?.value;
			requestHouseCoordinates(value).then(handleSubmit);
		} else handleSubmit();
	});

	useKeyBind(["Escape"], () => {
		onClose();
	});

	const preparePopularAddresses = (popularAddresses || []).map((item) => ({
		...item.address,
		rideNumber: item.rideNumber,
	}));
	const globalLang = useSelector((state) => state.language.current);

	const tableData = useMemo(
		() =>
			preparePopularAddresses.map((item, index) => {
				const {
					street,
					streetType,
					number,
					house,
					settlement,
					settlementType,
				} = item;
				return {
					...item,
					id: index + 1,
					address: street
						? `${getValidCityName(
								settlementType,
								settlement,
						  )}, ${streetType} ${street} ${number || house || ""}`
						: settlementType + settlement,
				};
			}),
		[preparePopularAddresses, globalLang],
	);

	console.log(tableData, "ADDRESSES");

	const [activeRow, setActivePopularAddress] = useState(-1);
	return (
		<Draggable handle="#dragButton">
			<div className={styles.wrapper}>
				<div
					style={{
						background: "theme.headerBgColor",
					}}
					className={classNames(
						styles.header,
						styles.displayFlexSpaceB,
					)}
				>
					<div id="dragButton">
						<SVGgeneral
							className={styles.dropButton}
							id="drag_icon"
						/>
					</div>
					<span
						className={classNames(
							styles.displayFlexSpaceB,
							styles.headerContent,
						)}
					>
						<div className={styles.title}>
							{editPoint
								? `${t([
										`order_page.point_modal.edit_title`,
										"Редактирование точки",
								  ])}: ${title} `
								: `${t([
										`order_page.point_modal.create_title`,
										"Создание точки",
								  ])}: ${title} `}
						</div>
					</span>
					<div
						aria-hidden
						onClick={onClose}
						className={classNames(
							styles.closeButton,
							styles.button,
						)}
					>
						<SVGgeneral id="cancelbuttonicon" />
					</div>
				</div>
				<div className={styles.content}>
					<div className={styles.fieldsContainer}>
						<div className={styles.row}>
							<StyledInputTips
								isOpen={settlementTipsVisible}
								setTipsVisible={handleSettlementClose}
								placeholder="Поиск..."
								query={point.settlement.value}
								onKeyDown={onSettlementKeyboardEvent}
								setQuery={(value) => {
									setPoint({
										...point,
										settlement: {
											...point.settlement,
											value,
										},
									});
									if (value.length >= minSearchQueryLength)
										debounceRequestSettlement(value);
								}}
								activeOption={point.settlement.index}
								options={settlementTips}
								onSelect={(selectedOptions) =>
									selectSettlement(
										selectedOptions[
											selectedOptions.length - 1
										],
									)
								}
								displaySelected={(selected) => (
									<div className={styles.selectedItem}>
										{selected.map((option, i) => (
											<div key={`${i + 1}`}>
												{stringifyPoint(
													option,
													STRINGIFY_POINT_TYPES.SETTLEMENT,
												)}
											</div>
										))}
									</div>
								)}
								optionRender={(option, toggleSelect) => {
									let header = option.value.settlement;

									if (option.value.region) {
										header += header
											? ` (${option.value.region})`
											: option.value.region;
									}

									return (
										<StyledTip
											isActive={option.selected}
											onClick={toggleSelect}
										>
											<TwoLineList.TwoLineList
												items={[
													{
														header,
														footer: option.value
															?.settlementType,
													},
												]}
											/>
										</StyledTip>
									);
								}}
							/>
							<div>
								<SearchFilter
									setSearchType={(types) => {
										setSearchTypes(types);
										if (
											point.street.value.length >=
											minSearchQueryLength
										) {
											debounceRequestStreet(
												point?.street?.value,
											);
										}
									}}
									activeSearchTypes={searchTypes}
								/>
							</div>
						</div>
						<div
							className={classNames(styles.row, styles.streetRow)}
						>
							<StyledInputTips
								isOpen={
									!settlementTips.length && streetTipsVisible
								}
								setTipsVisible={(visible) =>
									visible && setStreetTipsVisible(visible)
								}
								query={point.street.value}
								autoFocus
								onKeyDown={onStreetKeyboardEvent}
								placeholder="Поиск..."
								activeOption={point.street.index}
								setQuery={(value) => {
									setPoint({
										...point,
										street: {
											...point.street,
											value,
										},
									});
									if (value.length >= minSearchQueryLength)
										debounceRequestStreet(value);
								}}
								options={streetTips}
								onSelect={(selectedOptions) =>
									selectStreet(
										selectedOptions[
											selectedOptions.length - 1
										],
									)
								}
								displaySelected={(selected) => (
									<div className={styles.selectedItem}>
										{selected.map((option, i) => {
											const {
												address,
												name,
												streetType,
												street,
											} = option;
											return (
												<div key={`${i + 1}`}>
													{address ||
														name ||
														`${streetType}  ${street} ` ||
														"Точка на карте"}
												</div>
											);
										})}
									</div>
								)}
								optionRender={(option, toggleSelect) => {
									const {
										streetType,
										street,
										settlementType,
										settlement,
										number,
										house,
										district,
										region,
									} = option?.value || {};

									let value = { header: "", footer: "" };

									// 'title' is for 'localObject' type
									const name =
										option?.value?.name ||
										option?.value?.title;

									// TODO: Need refactoring.
									if (name) {
										value = {
											header:
												name ||
												district ||
												region ||
												"Точка на карте",
											footer: street
												? `${streetType} ${street} ${
														number || house || ""
												  }`
												: settlementType + settlement
												? getValidCityName(
														settlementType,
														settlement,
												  )
												: district || region || "",
										};
									} else {
										const districtString = district
											? `(${district})`
											: "";

										value = {
											header:
												name || streetType + street
													? `${streetType} ${street} ${districtString}`.trim()
													: district ||
													  region ||
													  "Точка на карте",
											footer:
												settlementType + settlement
													? getValidCityName(
															settlementType,
															settlement,
													  )
													: district || region || "",
										};
									}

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
							/>
							<StyledInputTips
								isOpen={
									!settlementTips.length && houseTipsVisible
								}
								setTipsVisible={(visible) =>
									visible && setHouseTipsVisible(visible)
								}
								query={point?.house?.value}
								onlyShowTips
								onKeyDown={onHouseKeyboardEvent}
								placeholder="Поиск..."
								activeOption={point?.house?.index}
								setQuery={(value) => {
									let index;
									if (houseTips.length) {
										const searchedItems = houseTips.filter(
											(e) =>
												e.number
													.trim()
													.toLowerCase() ===
												value.trim().toLowerCase(),
										);
										const selectedHouse =
											searchedItems.length
												? searchedItems[0]
												: houseTips.filter((e) =>
														e.number.includes(
															value
																.trim()
																.toLowerCase(),
														),
												  )[0] || point?.house;
										index = houseTips.findIndex(
											(item) =>
												item.number ===
												selectedHouse.number,
										);
									}

									setPoint({
										...point,
										house: {
											...point?.house,
											value,
											index,
										},
									});
								}}
								options={houseTips}
								onSelect={(selectedOptions) => {
									requestHouseCoordinates(
										selectedOptions[
											selectedOptions.length - 1
										].number,
									);
								}}
								displaySelected={(selected) => (
									<div className={styles.selectedItem}>
										{selected.map((option, i) => (
											<div key={`${i + 1}`}>
												{option.number}
											</div>
										))}
									</div>
								)}
								optionRender={(option, toggleSelect) => (
									<StyledTip
										isActive={option.selected}
										onClick={toggleSelect}
									>
										<TwoLineList.TwoLineList
											items={[
												{
													header: option?.value
														?.number,
													footer: "",
												},
											]}
										/>
									</StyledTip>
								)}
							/>
						</div>
						<div className={styles.historyTable}>
							<StyledTableOrder>
								<PointsTableOrderModal
									disabled={false}
									handleRowClick={async (data) => {
										const option = data.rowData;

										console.log(option, "OPTION");

										const valueStreet = stringifyPoint(
											option,
											STRINGIFY_POINT_TYPES.STREET,
										);

										const updatedPoint = {
											...point,
											coordinates: option?.coordinates,
											settlement: {
												data: option,
												value: getValidCityName(
													option?.settlementType,
													option?.settlement,
												),
												index: -1,
											},
											street: {
												data: option,
												value: valueStreet,
												index: -1,
											},
											house: {
												data: option,
												index: -1,
												value:
													option.house ||
													option.number,
											},
										};
										setPoint(updatedPoint);
										setMapCenter(option?.coordinates);
										setTitle(
											[
												point?.settlement?.value,
												point.street?.value,
												option?.house || option?.number,
											]
												.filter((a) => a?.trim())
												.join(", "),
										);
										setEnterKeyActivated(true);
										setActivePopularAddress(option.id);
									}}
									activeClass
									headerHeight={26}
									rowHeight={40}
									defaultColumns={schemaPointsModalTable}
									setData={() => {}}
									data={tableData}
									tableLoading={false}
									activeRow={activeRow}
								/>
							</StyledTableOrder>
						</div>
						{isFirstPoint ||
						editPoint?.entrance ||
						editPoint?.flat ? (
							<div className={styles.fullSizeRow}>
								<StyledInput>
									<input
										className="input-textfield"
										type="text"
										placeholder="Подъезд..."
										onChange={(e) =>
											inputHandler("entrance", e)
										}
									/>
								</StyledInput>
								<StyledInput>
									<input
										className="input-textfield"
										tabIndex={-3}
										type="text"
										placeholder="Квартира"
										onChange={(e) =>
											inputHandler("flat", e)
										}
									/>
								</StyledInput>
							</div>
						) : (
							false
						)}
					</div>
					<div className={styles.mapContainer} tabIndex={-3}>
						<div className={styles.mapHeader} tabIndex={-3}>
							<Button
								type="primary"
								tabIndex={-3}
								onClick={() => {
									getReveal(mapCenter).then((result) => {
										onPointChange(result, mapCenter);
									});
								}}
								icon
							>
								<SVGgeneral
									tabIndex={-3}
									id="plus"
									style={{
										fill: "#fff",
									}}
								/>
							</Button>
						</div>
						<Map
							cars={carsPosition}
							tabIndex={-3}
							allowMapCentralization={allowMapCentralization}
							setAllowMapCentralization={(value) =>
								setAllowMapCentralization(value)
							}
							points={point.coordinates ? [point] : []}
							setPoint={(index, newCoordinates, result) => {
								onPointChange(result, newCoordinates);
							}}
							setCenter={(newCenter) => {
								handleSetCenter(newCenter);
							}}
							centroid={mapCenter}
						/>
					</div>
				</div>
				<div className={styles.footer}>
					<UikitButton.Button
						text={t([`cancel`, "Отмена"]) ?? ""}
						variant="secondary"
						onClick={onClose}
					/>
					<UikitButton.Button
						text={t([`save`, "Сохранить"]) ?? ""}
						variant="primary"
						onClick={() => {
							if (houseTips.length) {
								const value =
									houseTips[point?.house?.index]?.number ||
									point?.house?.value;

								requestHouseCoordinates(value).then(
									handleSubmit,
								);
							} else {
								handleSubmit();
							}
						}}
					/>
				</div>
			</div>
		</Draggable>
	);
}

export default PointModal;
