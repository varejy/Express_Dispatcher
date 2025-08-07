/* eslint-disable react/style-prop-object */

import React, { useContext, useState, useEffect, useRef, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
	TwoLineList,
	Row,
	Flex,
	InputBorders,
	Select,
	InputBorder,
	Budge,
	GridDragArea,
	Grid,
	InputGroup,
	TextBox,
	theme,
} from "uikit";
import styled from "styled-components";
import { useDebouncedCallback } from "use-debounce/lib";
import { useTranslation } from "react-i18next";
import Map from "../../Map/Map";
import styles from "./index.module.css";
import PriceZoneService from "../../../services/PriceZone";
import search from "../../../redux/services/Map/search";

import { files } from "../../../pages/MainPage/pages/Orders/style/OrderSVG";
import { SVGgeneral } from "../../../utils/generalSprite";
import { InputWithTips } from "../../InputMapModal";
import orderPage from "../../../redux/reducers/OrdersPage";
import getValidCityName from "../../../utils/getValidCityName";
import useModelSubscribe from "../../../hooks/useModelSubscribe";
import ToggleBadge from "../../../pages/MainPage/pages/Archives/tabs/Orders/Table/InfoModal/components/ToggleBadge";

import Sectors from "../../../pages/MainPage/pages/Archives/tabs/Orders/Table/InfoModal/components/Map/components/Sectors";
import Parking from "../../../pages/MainPage/pages/Archives/tabs/Orders/Table/InfoModal/components/Map/components/Parkings";

const DragButtonRoot = styled(Flex)`
	flex-basis: 18px;

	cursor: grab;
`;

const StyledTip = styled.div`
	padding: 4px 7px;
	border-top: 1px solid rgba(0, 0, 0, 0.1);

	&[data-active="true"] {
		background: #ebebeb;
	}
	&:hover {
		background: #ebebeb;
	}
`;
const SearchIconBorders = styled(InputBorders.InputBorders)`
	.${InputBorders.classes.borders} {
		padding: 8px 5px 8px 10px;
	}
`;

const CloseIconBorders = styled(InputBorders.InputBorders)`
	.${InputBorders.classes.borders} {
		padding: 10px 7px 7px 10px;
		cursor: pointer;
	}
`;

const SearchTextBox = styled(TextBox.TextBox)`
	.${InputBorders.classes.borders} {
		padding: 7px 5px 7px 5px;
	}

	.${TextBox.classes.input} {
		font-size: 13px;
		line-height: 18px;
		height: 18px;
	}
`;

function DragButton() {
	const item = useContext(Grid.Item.ItemContext);

	return item?.indexes.length === 1 ? (
		<GridDragArea.GridDragArea indexes={item.indexes}>
			<DragButtonRoot align="center" justify="start">
				<SVGgeneral id="drag_icon" />
			</DragButtonRoot>
		</GridDragArea.GridDragArea>
	) : null;
}

export default function MainMap() {
	const searchInputRef = useRef(null);
	const [allTips, setAllTips] = useState([]);
	const [activeTipIndex, setActiveTipIndex] = useState(0);
	const [cityTipsVisible, setCityTipsVisible] = useState(false);
	const { inputRequestDelayMs } = useSelector((state) => state.settings.map);
	const mapLanguage = useSelector((state) => state.settings.map.mapLanguage);
	const { defaultCity } = useSelector((state) => state.mapReducer);
	const [mapCenter, setMapsCenter] = useState(false);
	const [point, setPoint] = useState({
		value: "",
		address: {
			value: "",
		},
		city: defaultCity,
	});

	const dispatch = useDispatch();

	function defaultSearch() {
		setPoint({
			address: {
				value: "",
			},
			city: defaultCity,
		});
	}

	const debounceRequestAddress = useDebouncedCallback(() => {
		const value = point.value.trim();

		if (value.length >= 3) {
			search(value, {
				country: "ua",
				searchType: "",
				near: {
					point: defaultCity.coordinates || null,
					radius: 9000000,
				},
				lang: mapLanguage,
			}).then((response) => {
				console.log(response, "TEST RESULT");
				const tips = [...response].sort(
					(x, y) => x.distanceMeters - y.distanceMeters,
				);

				if (tips.length >= 1) {
					setAllTips(tips);
					setActiveTipIndex(0);
				}

				setCityTipsVisible(true);
			});
		} else {
			setAllTips([]);
			setActiveTipIndex(0);
		}
	}, inputRequestDelayMs);
	//-----------------------------------------------------------------------------------------------

	const activeOrder = useSelector(
		(state) => state.ordersPageReducer.activeOrder,
	);
	const route = useSelector((state) => state.ordersPageReducer.route);
	const activePoint = useSelector(
		(state) => state.ordersPageReducer.activePoint,
	);
	const carsPosition = useSelector(
		(state) => state.ordersPageReducer.carsPosition,
	);

	const { points = [], distance = 0, hash } = activeOrder || {};

	const [allowBounding, setPermissionBounds] = useState(true);

	const handleSelect = (item) => {
		setPoint({
			...point,
			country: item.country,
			countryCode: item.countryCode,
			postalCode: item.postalCode || "",
			settlement: item.settlement,
			street: item.street || "",
			streetType: item.streetType,
			coordinates: item.coordinates,
			bbox: item.bbox,
			geometry:
				item.geometry.coordinates.length === 1
					? item.geometry.coordinates[0]
					: item.geometry?.coordinates,
			type: item.geometry.type,
			city: {
				value: `${item.settlementType} ${item.settlement} `,
			},
			address: {
				value:
					item?.address || item?.name || item?.street
						? `${item?.streetType}  ${item?.street} `
						: "Точка на карте",
			},
			house: item?.number || item?.house || "",
			value: "",
		});

		setCityTipsVisible(false);
		setMapsCenter(!mapCenter);
		setAllTips([]);
		setActiveTipIndex(0);
	};

	useEffect(() => {
		setPermissionBounds(true);
	}, [hash]);

	useEffect(() => {
		setPoint({
			address: {
				value: "",
			},
			city: defaultCity,
		});
	}, [activeOrder, activePoint, defaultCity]);

	useEffect(() => {
		if (!searchInputRef.current) return undefined;

		const refCurrent = searchInputRef.current;

		const handler = (event) => {
			if (event.key === "ArrowUp" || event.key === "ArrowDown") {
				event.stopPropagation();
				event.preventDefault();

				if (event.key === "ArrowDown") {
					const carry = activeTipIndex + 1 >= allTips.length;
					const nextIndex = carry ? 0 : activeTipIndex + 1;
					setActiveTipIndex(nextIndex);
				} else {
					const carry = activeTipIndex - 1 < 0;
					const nextIndex = carry
						? allTips.length - 1
						: activeTipIndex - 1;
					setActiveTipIndex(nextIndex);
				}

				const activeElement = document.querySelector(
					`.tips-option[data-active="true"]`,
				);

				if (activeElement) {
					activeElement.scrollIntoView();
				}
			}

			if (event.key === "Enter") {
				const inRange =
					activeTipIndex >= 0 && activeTipIndex <= allTips.length - 1;

				if (allTips.length && inRange)
					handleSelect(allTips[activeTipIndex]);
			}
		};

		refCurrent.addEventListener("keydown", handler);

		return function cleanup() {
			refCurrent.removeEventListener("keydown", handler);
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [allTips, activeTipIndex]);

	const pricesZoneData = useModelSubscribe({}, PriceZoneService);

	const pricesZoneItems = useMemo(
		() =>
			(pricesZoneData?.cache ?? []).map((item) => ({
				...item,
				name: item.name[mapLanguage],
			})),
		[pricesZoneData?.cache],
	);
	const [polygonsVisible, setPolygonsVisible] = useState(false);
	const [pricesZoneVisible, setPricesZoneVisible] = useState(false);
	const [sectorsVisible, setSectorsVisible] = useState(false);
	const [parkingVisible, setParkingVisible] = useState(false);
	const { t } = useTranslation();

	return (
		<div className={styles.mapContainer}>
			<div className={styles.mapHeader}>
				<Row maxedWidth justify="space-between">
					<Row gaps="4px*" align="center">
						<DragButton />
						<Budge.Budge
							circle={false}
							style="primary"
							icon={files}
							active={pricesZoneVisible}
							id="non_price"
							onClick={() =>
								setPricesZoneVisible((prev) => !prev)
							}
						/>
						<Budge.Budge
							circle={false}
							active={polygonsVisible}
							style="primary"
							onClick={() => setPolygonsVisible((prev) => !prev)}
							icon={files}
							id="polygon"
						/>
						<Budge.Budge
							circle={false}
							active={allowBounding}
							style="primary"
							onClick={() => {
								dispatch(orderPage.actions.setActivePoint(-1));
								setPermissionBounds((prev) => !prev);
							}}
							icon={files}
							id="route"
						/>
						<ToggleBadge
							icon="map"
							tooltip={
								t(
									"mainPage.archives.orders.modal.map.badges.sectors",
								) || `Sectors`
							}
							value={sectorsVisible}
							onChange={(sectors) => setSectorsVisible(sectors)}
						/>
						<ToggleBadge
							icon="parking"
							tooltip={
								t(
									"mainPage.archives.orders.modal.map.badges.parking",
								) || `Parking`
							}
							value={parkingVisible}
							onChange={(parking) => setParkingVisible(parking)}
						/>
					</Row>
					<Row gaps="4px*">
						<Budge.Budge circle={false} icon={files} id="refresh" />
						<Budge.Budge circle={false} icon={files} id="gear" />
						<Budge.Budge
							circle={false}
							icon={files}
							id="filtered"
						/>
					</Row>
				</Row>
				<div className={styles.search}>
					<InputGroup.InputGroup sizes={"1fr 100% 1px 200px"}>
						<SearchIconBorders>
							<SVGgeneral
								id="search"
								fill={theme.colors.disabled_text}
							/>
						</SearchIconBorders>
						<SearchTextBox
							inputRef={searchInputRef}
							placeholder="Поиск..."
							value={point?.value}
							onChange={(value) => {
								setPoint({ ...point, value });
								debounceRequestAddress();
							}}
						/>
						<CloseIconBorders
							onClick={(e) => {
								defaultSearch();
								e.stopPropagation();
							}}
						>
							<SVGgeneral
								id="cancelbuttonicon"
								fill={theme.colors.disabled_text}
							/>
						</CloseIconBorders>
						<InputBorder.InputBorder />
						<Select
							value="mr"
							options={[
								{
									key: "vd",
									label: "Водители",
									value: "vd",
								},
								{
									key: "mr",
									label: "Маршруты",
									value: "me",
								},
							]}
						/>
					</InputGroup.InputGroup>
					<InputWithTips
						isOpen={cityTipsVisible}
						query={point?.value}
						selectedOptions={[]}
						options={allTips}
						onSelect={([option]) => handleSelect(option)}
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
								option?.value?.name || option?.value?.title;

							// TODO: Need refactoring.
							if (name) {
								value = {
									header:
										name ||
										district ||
										region ||
										"Точка на карте",
									// eslint-disable-next-line no-nested-ternary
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
									<TwoLineList.TwoLineList items={[value]} />
								</StyledTip>
							);
						}}
						searchFilter={() => true}
					/>
				</div>
			</div>
			<Map
				cars={carsPosition}
				checkActiveGeometry={mapCenter}
				geometry={point.geometry}
				polygonsVisible={pricesZoneVisible}
				polygons={pricesZoneItems}
				searchType={point.type}
				search={point.coordinates}
				activePoint={activePoint}
				isSetBounding={allowBounding}
				setAllowBounding={() => setPermissionBounds(false)}
				allowControlledBounding
				points={points}
				setCenter={(newCenter) =>
					dispatch(orderPage.actions.setMapCenter(newCenter))
				}
				distance={distance}
				route={route?.segments || []}
				centroid={defaultCity.coordinates}
				readOnly
			>
				{sectorsVisible && <Sectors />}
				{parkingVisible && <Parking />}
			</Map>
		</div>
	);
}
