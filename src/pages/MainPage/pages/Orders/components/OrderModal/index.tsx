/* eslint-disable react/style-prop-object */
/* eslint-disable no-shadow */
/* eslint-disable import/prefer-default-export */

import React, { useEffect, useState, useMemo, useCallback } from "react";

import {
	Budge,
	Column,
	InputBorder,
	InputBorders,
	InputGroup,
	Option,
	OrderTabs,
	Row,
	Select,
	Tabs,
	TwoLineList,
	theme,
} from "uikit";
import _, { cloneDeep, isEqual } from "lodash";
import styled from "styled-components";
import { LatLngLiteral } from "leaflet";
import { useDebouncedCallback } from "use-debounce/lib";
import { useTranslation } from "react-i18next";
import { Footer } from "./components/Footer";
import { Button } from "../../../../../../components/OrderButton/OrderButton";
import calcRoute from "../../../../../../redux/services/Map/calcRoute";
import Map from "../../../../../../components/Map/Map";
import { SVGgeneral } from "../../../../../../utils/generalSprite";
import reveal from "../../../../../../redux/services/Map/getReveal";
import search from "../../../../../../redux/services/Map/search";

import editOrder from "../../../../../../redux/services/Order/editOrder";
import createEmptyForm, {
	IOrderPoint,
	Schema,
	createOrderPointFromQuery,
	formatOrder,
	stringifyPoint,
} from "../../../../../../redux/constants/OrdersPage/order";
import OrderForm from "./OrderForm";
import createEmptyTab from "../../../../../../redux/constants/OrdersPage/createEmptyTab";
import prepareValues from "./utils/prepareValues";
import PointModal from "../../../../../../components/PointModal";
import useKeyBind from "../../../../../../hooks/useKeyBind";
import Modal from "../../../../../../components/ModalController/Modal";
import { files } from "../../style/OrderSVG";
import {
	store,
	useTypedDispatch,
	useTypedSelector,
} from "../../../../../../redux/store";
import { Tab } from "./types/Tab";
import createUIDMaker from "../../../../../../utils/createUIDMaker";
import ModalController from "../../../../../../components/ModalController/Controller";
import openOrderCard from "../../../../../../redux/services/Order/card/openOrderCard";
import closeOrderCard from "../../../../../../redux/services/Order/card/closeOrderCard";
import focusOrderCard from "../../../../../../redux/services/Order/card/focusOrderCard";
import orderPage from "../../../../../../redux/reducers/OrdersPage";
import { validateOrderForm } from "../../../../../../utils/validateOrderForm";
import SearchTextBox from "../../../../../../components/SearchTextBox";
import { InputWithTips } from "../../../../../../components/InputMapModal";
import getValidCityName from "../../../../../../utils/getValidCityName";
import getOrderHistory, {
	History,
} from "../../../../../../redux/services/Order/getHistory";
import InfoModalHistory from "../../../Archives/tabs/Orders/Table/InfoModal/components/InfoModalHistory";
import FilesWidget from "./components/FilesWidget";

const StyledModal = styled.div`
	width: 80%;
	position: absolute;
	background: white;
	/* margin-inline: 50px; */
	z-index: 1;
	border-radius: 5px;
`;

const StyledGrid = styled.div`
	position: relative;
	display: grid;
	grid-template-columns: 2fr 1fr;
`;

const StyledTip = styled.div<{ [key: string]: any }>`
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

const StyledMapContainer = styled.div`
	position: relative;
	overflow: hidden;

	.map-tips-wrapper {
		position: absolute;
		padding: 50px 10px;
		z-index: 401;
		width: 100%;

		.map-tips-container {
			overflow: hidden;
			overflow-y: auto;
			max-height: 140px;
			display: flex;
			flex-direction: column;
			border-radius: 3px;
			border: 1px solid #dee0e2;
			box-shadow: 0px 3px 6px rgba(0, 0, 0, 0.05);

			::-webkit-scrollbar {
				width: 5px;
			}

			.map-tip-item {
				background: rgba(255, 255, 255, 0.9);
				color: #647079;
				padding: 4px;
				cursor: pointer;

				&.active {
					background: #ebebeb;
				}

				&:hover {
					background: #ebebeb;
				}

				:not(:last-child) {
					border-bottom: 1px solid #dee0e2;
				}
			}
		}
	}

	.map-content {
		height: 100%;
	}
`;

const StyledMapHeader = styled.div`
	height: 50px;
	width: 100%;
	background: #ffffff;
	padding: 4px 12px;
	display: flex;
	border-radius: 0 5px 0 0;
	overflow: hidden;
`;

const StyledSearch = styled.div`
	opacity: 0.6;
	width: calc(100% - 24px);
	height: 35px;
	position: absolute;
	top: 50px;
	left: 10px;
	z-index: 999;
	border-top: none;
	display: block;

	&:focus-within {
		opacity: 0.9;
	}

	.searchBlock {
		width: 100%;
		position: relative;
		/* top: 127px; */
		box-shadow: 0px 4px 14px rgba(0, 0, 0, 0.1);
	}

	.searchMainBlock {
		display: flex;
		flex-direction: row;
		flex-wrap: nowrap;
		justify-content: flex-start;
	}

	.selectBlock {
		height: 35px;
	}
`;

type ITab = "map" | "events" | "files" | "notes";
const OPTIONS: Option<ITab>[] = [
	{
		key: "map",
		label: "mainPage.archives.orders.modal.tabs.map",
		value: "map",
	},
	{
		key: "events",
		label: "mainPage.archives.orders.modal.tabs.events",
		value: "events",
	},
	{
		key: "files",
		label: "mainPage.archives.orders.modal.tabs.files",
		value: "files",
	},
	{
		key: "notes",
		label: "mainPage.archives.orders.modal.tabs.notes",
		value: "notes",
	},
];

interface Props {
	close: (ids: number[]) => void;
	activePoint: number;
	setActivePoint: (index: number) => void;
	pointModal: { visible: boolean; isEdit: boolean };
	setPointModal: (data) => void;
}

export function OrderModal({
	close,
	activePoint,
	setActivePoint,
	pointModal,
	setPointModal,
}: Props) {
	const dispatch = useTypedDispatch();

	const modal = useTypedSelector((state) => state.ordersPageReducer.modal);
	const carsPosition = useTypedSelector(
		(state) => state.ordersPageReducer.carsPosition,
	);

	const { user } = useTypedSelector((state) => state.account);
	const { defaultCity } = useTypedSelector((state) => state.mapReducer);
	const { mapLanguage, inputRequestDelayMs } = useTypedSelector(
		(state) => state.settings.map,
	);
	const { services } = useTypedSelector(
		(state) => state.preferencesReducer.services,
	);
	const { classes } = useTypedSelector(
		(state) => state.preferencesReducer.classesReducer,
	);
	const [allowMapFocusing, setPermissionBounds] = useState(true);
	const [allowMapCentralization, setAllowMapCentralization] = useState(false);
	const [polygonsVisible, setPolygonsVisible] = useState(false);
	const [activeTabIndex, setActiveTabIndex] = useState(0);
	const [tabs, setTabs] = useState<Tab[]>([]);
	const [route, setRoute] = useState<any>(null);
	const [points, setPoints] = useState<IOrderPoint[]>([]);
	const distance = 0;
	const polygons = useTypedSelector((state) => state.mapReducer.polygons);
	const [revealPoints, setRevealPoints] = useState<any>([]);
	const [mapRevealTipsState, setMapRevealTipsState] = useState({
		visible: false,
		data: [],
		activeIndex: -1,
	});
	const [acceptTapOpenModalEvent, setTabAccept] = useState(true);
	const [firstTabEvent, setTabEvent] = useState(false);
	const [centroid, setCentroid] = useState<number[] | LatLngLiteral>(
		defaultCity.coordinates,
	);
	const nextUID = useMemo(() => createUIDMaker(), []);
	const { mapCenter } = store.getState().ordersPageReducer;

	const activeCard = useMemo(() => {
		if (modal.data.cards.length) {
			const card = modal.data.cards.find(
				(item) => item.id === modal.data.activeCardId,
			);
			return {
				...card,
				order: formatOrder(card.order),
			};
		}
		return null;
	}, [modal.data]);

	const saveRevealPoint = useCallback(
		(data) => {
			const revealPointsCopy = _.cloneDeep(revealPoints);
			const revealPointIndex = revealPointsCopy.findIndex(
				(item) => item.index === data.index,
			);
			if (revealPointIndex !== -1) {
				revealPointsCopy[revealPointIndex] = data;
				setRevealPoints(revealPointsCopy);
			} else {
				setRevealPoints([...revealPointsCopy, data]);
			}

			return data;
		},
		[revealPoints],
	);

	const defaultFormValues = useCallback<() => Schema>(() => {
		const taxiClass = classes.find((item) => item.default);
		return {
			...createEmptyForm(),
			companyID: user?.defaultTaxiService?.company?.id,
			taxiServiceId: user?.defaultTaxiService?.id,
			taxiClass: [{ name: taxiClass?.name?.ru, value: taxiClass.id }],
			createdAt: Date.now(),
			city: tabs[activeTabIndex]?.state?.defaultCity?.value,
		};
	}, [classes, activeTabIndex, tabs, user]);

	const createTab = useCallback(
		(form: any = defaultFormValues()): Tab => {
			const uid = nextUID();
			const taxiService =
				activeCard.order.taxiService || user?.defaultTaxiService;

			const validator: any = Object.keys(form).reduce((acc, key) => {
				acc[key] = true;
				return acc;
			}, {});

			const data = createEmptyTab();

			data.label = form.orderNumber
				? `Order №${form.orderNumber}`
				: "New order";

			return {
				uid,
				data,
				form,
				validator,
				state: {
					customerId: null,
					defaultCity: taxiService?.settlement
						? {
								value: taxiService?.settlement.ru,
								settlement: taxiService?.settlement.ru,
								coordinates: taxiService?.settlementPoint,
						  }
						: defaultCity,
					popularAddresses: [],
					services: [],
					classes: [],
					additionalNumbers: Math.max(
						1,
						form?.additionalPhones?.length || 0,
					),
					modals: {
						time: false,
						classes: false,
						services: false,
					},
				},
				setState(state) {
					setTabs((prev) => {
						const newTabs = _.cloneDeep(prev);
						const index = newTabs.findIndex(
							(tab) => tab.uid === uid,
						);

						if (index !== -1) {
							newTabs[index] = {
								...newTabs[index],
								state:
									typeof state === "function"
										? state(newTabs[index].state)
										: state,
							};

							return newTabs;
						}

						return prev;
					});
				},
			};
		},
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[defaultFormValues, nextUID],
	);

	const handleCloseActiveCard = useCallback(() => {
		setMapRevealTipsState({
			visible: false,
			data: [],
			activeIndex: -1,
		});
		close([activeCard.id]);
	}, [activeCard, close]);

	const handleCloseModal = useCallback(() => {
		setMapRevealTipsState({
			visible: false,
			data: [],
			activeIndex: -1,
		});
		close(modal.data.cards.map((card) => card.id));
	}, [close, modal.data.cards]);

	const prepareFormData = useCallback(() => {
		const values = prepareValues(tabs[activeTabIndex].form);
		const { customerId } = tabs[activeTabIndex].state;

		const data = {
			orderNote: values.driverNote || "",
			orderDate: values.scheduledTime
				? new Date(values.scheduledTime)
				: new Date(),
			taxiServiceId: values.taxiServiceId,
			additionalParams: {
				...values,
				points: (values.points ?? []).map((a) => ({
					...a,
					coordinates: {
						lng: a.coordinates.lng,
						lat: a.coordinates.lat,
					},
				})),
				orderDateTouched: Boolean(values.scheduledTime),
			},
			passengers: [
				{
					customer: {
						companyId: values.companyID,
						id: customerId,
						name: values.fullName,
						phones: [
							values.phone,
							...(values.additionalPhones || []),
						].map((number) => ({ number, group: 0 })),
						emails: [],
					},
					location: points.length
						? {
								lng: points[0].coordinates.lng,
								lat: points[0].coordinates.lat,
						  }
						: null,
					points: points.map((item) => ({
						lng: item.coordinates.lng,
						lat: item.coordinates.lat,
					})),
				},
			],
		};

		const { id } = tabs[activeTabIndex].form;

		return {
			id,
			params: {
				...data,
				passengers: [
					{
						...data.passengers[0],
						customer: {
							...data.passengers[0].customer,
							id:
								customerId ||
								activeCard.order?.passengers?.[0]?.customer?.id,
						},
					},
				],
			},
		};
	}, [tabs, activeTabIndex, points, activeCard]);

	const silentSubmit = useCallback(() => {
		if (!tabs.length) return;
		const validator = validateOrderForm(tabs[activeTabIndex].form);
		const valid = Object.values(validator).every(Boolean);

		if (valid) {
			const preparedData = prepareFormData();
			const promise: any = dispatch(
				editOrder(preparedData.id, preparedData.params),
			);
			promise.catch((error) => {
				console.error("[OrderModal]: update order error:", error);
			});
		}
	}, [tabs, activeTabIndex, prepareFormData, dispatch]);

	const handleSubmit = useCallback(() => {
		const validator = validateOrderForm(tabs[activeTabIndex].form);

		const valid = Object.values(validator).every(Boolean);
		if (valid) {
			const { id, params: updatableParams } = prepareFormData();

			const promise: any = dispatch(editOrder(id, updatableParams));

			promise.then((response) => {
				if (response.id) {
					orderPage.actions.setFocusableOrder({
						id: response.id,
						createdAt: Date.now(),
					});
					dispatch(
						orderPage.actions.setActiveOrder(formatOrder(response)),
					);
					dispatch(closeOrderCard(response.id));
				}
			});
		} else {
			setTabs((prev) => {
				const newTabs = _.cloneDeep(prev);
				const activeTab = newTabs[activeTabIndex];
				activeTab.validator = validator;
				return newTabs;
			});
		}
	}, [tabs, activeTabIndex, prepareFormData, dispatch]);

	const handleClosePointModal = useCallback(() => {
		setPointModal({ visible: false, isEdit: false });
		setTabAccept(false);
		setTabEvent(false);
		setMapRevealTipsState({
			visible: false,
			data: [],
			activeIndex: -1,
		});
	}, [setPointModal]);

	const handleAddTab = useCallback(() => {
		silentSubmit();
		setMapRevealTipsState({
			visible: false,
			data: [],
			activeIndex: -1,
		});
		dispatch(openOrderCard());
	}, [dispatch, silentSubmit]);

	const handleChangeTab = useCallback(
		(index) => {
			if (index === activeTabIndex) return;
			silentSubmit();
			setActiveTabIndex(Number(index));
			dispatch(focusOrderCard(modal.data.cards[+index].id));
		},
		[dispatch, silentSubmit, activeTabIndex, modal.data],
	);

	const handleCloseTab = useCallback(
		(index) => {
			if (typeof index !== "number") return;
			dispatch(closeOrderCard(modal.data.cards[index].id));
			setMapRevealTipsState({
				visible: false,
				data: [],
				activeIndex: -1,
			});
		},
		[dispatch, modal.data.cards],
	);

	const handleChangePoint = useCallback(
		(index, coordinates, response) => {
			if (activeCard?.lockedBy) return null;
			setActivePoint(index);

			if (!response?.objects?.length) return null;

			const convertedObjects: any = _.uniqBy(
				response.objects.map((object) =>
					createOrderPointFromQuery(object, mapLanguage),
				),
				(item: any) => stringifyPoint(item, "full"),
			);

			const firstAddressIndex = convertedObjects.findIndex(
				(item) => item.type === "address",
			);
			const activeIndex =
				firstAddressIndex === -1 ? 0 : firstAddressIndex;

			const object = convertedObjects[activeIndex];

			saveRevealPoint({
				index,
				tips: convertedObjects,
				activeIndex,
			});
			setMapRevealTipsState({
				visible: true,
				data: convertedObjects,
				activeIndex,
			});

			return setTabs((tabs) => {
				const newTabs = [...tabs];
				const newPoints = [...newTabs[activeTabIndex].form.points];
				newPoints[index] = {
					...object,
					customStreet:
						`${object.streetType} ${object.street}`.trim(),
					customHouse: `${object.house}`,
					coordinates,
				};
				newTabs[activeTabIndex] = {
					...newTabs[activeTabIndex],
					form: {
						...newTabs[activeTabIndex].form,
						points: newPoints,
					},
				};

				return newTabs;
			});
		},
		[
			setActivePoint,
			saveRevealPoint,
			activeTabIndex,
			mapLanguage,
			activeCard,
		],
	);

	const handleAddPoint = useCallback(() => {
		if (activeCard?.lockedBy) return;

		reveal(mapCenter, {}).then((response) => {
			if (!response?.objects?.length) return null;

			const convertedObjects: any = _.uniqBy(
				response.objects.map((object) =>
					createOrderPointFromQuery(object, mapLanguage),
				),
				(item: any) => stringifyPoint(item, "full"),
			);

			const firstAddressIndex = convertedObjects.findIndex(
				(item) => item.type === "address",
			);
			const activeIndex =
				firstAddressIndex === -1 ? 0 : firstAddressIndex;

			const object = convertedObjects[activeIndex];

			saveRevealPoint({
				index: points.length,
				tips: convertedObjects,
				activeIndex,
			});
			setMapRevealTipsState({
				visible: true,
				data: convertedObjects,
				activeIndex,
			});

			setTabs((tabs) => {
				const newTabs = _.cloneDeep(tabs);
				newTabs[activeTabIndex].form = {
					...newTabs[activeTabIndex].form,
					points: [
						...newTabs[activeTabIndex].form.points,
						{
							...object,
							customStreet:
								`${object.streetType} ${object.street}`.trim(),
							customHouse: `${object.house}`,
							coordinates: mapCenter,
						},
					],
				};
				return newTabs;
			});
			setActivePoint(points.length);

			return null;
		});
	}, [
		saveRevealPoint,
		mapLanguage,
		mapCenter,
		activeTabIndex,
		setActivePoint,
		points.length,
		activeCard,
	]);

	const selectRevealTip = useCallback(
		(object, index) => {
			setMapRevealTipsState({
				...mapRevealTipsState,
				activeIndex: index,
			});

			setTabs((tabs) => {
				const newTabs = [...tabs];
				const newPoints = [...newTabs[activeTabIndex].form.points];

				newPoints[activePoint] = { ...object };
				newTabs[activeTabIndex] = {
					...newTabs[activeTabIndex],
					form: {
						...newTabs[activeTabIndex].form,
						points: newPoints,
					},
				};

				return newTabs;
			});
		},
		[activeTabIndex, activePoint, mapRevealTipsState],
	);

	useEffect(() => {
		if (!modal.open) return;
		if (modal.data.activeCardId) {
			console.log("[OrderModal]: modal.data.cards", modal.data.cards);
			setTabs(
				modal.data.cards.map((item) => {
					const [firstPassenger] = item?.order?.passengers || [];
					return createTab({
						...defaultFormValues(),
						...item.order.additionalParameters,
						id: item.id,
						orderNumber: item.order.orderNumber,
						rideNumber: firstPassenger?.rideNumber,
						totalRideCount: firstPassenger?.customer.ordersCount,
						points: formatOrder(item.order)?.points || [],
					});
				}),
			);

			setActiveTabIndex(
				modal.data.cards.findIndex(
					(card) => card.id === modal.data.activeCardId,
				),
			);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [modal]);

	useEffect(() => {
		const revealPointTips = revealPoints.find(
			(item) => +item.index === +activePoint,
		);
		if (revealPointTips) {
			setMapRevealTipsState({
				visible: true,
				data: revealPointTips.tips,
				activeIndex: revealPointTips.activeIndex,
			});
		} else {
			setMapRevealTipsState({
				visible: false,
				data: [],
				activeIndex: -1,
			});
		}
	}, [revealPoints, activePoint]);

	useEffect(() => {
		const newTabs = cloneDeep(tabs);
		const activeTab = newTabs[activeTabIndex];
		if (activeTab)
			activeTab.setState({
				...activeTab.state,
				services: services
					.filter((service) =>
						service.serviceToTaxiServices.some(
							(item) =>
								item.taxiService.id ===
								activeTab.form.taxiServiceId,
						),
					)
					.map((item) => ({
						...item,
						name: item.name.ru,
					})),
				classes: classes
					.filter((service) =>
						service.taxiServiceToCarClasses.some(
							(item) =>
								item.taxiService.id ===
								activeTab.form.taxiServiceId,
						),
					)
					.map((item) => ({
						...item,
						name: item.name.ru,
					})),
			});
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [services, classes, tabs[activeTabIndex]?.form?.taxiServiceId]);

	useEffect(() => {
		setCentroid(
			activeCard?.order?.taxiService?.settlementPoint ||
				user?.defaultTaxiService?.settlementPoint ||
				defaultCity.coordinates,
		);
	}, [activeCard, defaultCity, user]);

	useEffect(() => {
		let cancel = false;

		if (points.length > 1) {
			dispatch(
				calcRoute(
					points.map((item) => item.coordinates),
					(result) => {
						if (cancel) return;
						setRoute(result);
					},
				),
			);
		} else {
			setRoute(null);
		}

		if (points.length >= 1) {
			// validate again if points changed
			setTabs((prev) => {
				const newTabs = _.cloneDeep(prev);
				const activeTab = newTabs[activeTabIndex];
				if (!activeTab.validator.points) {
					activeTab.validator.points = true;
				}
				return newTabs;
			});
		}

		return function cleanup() {
			cancel = true;
		};
	}, [dispatch, points, activeTabIndex]);

	useEffect(() => {
		if (!tabs[activeTabIndex]?.state?.defaultCity?.coordinates) return;
		if (
			!isEqual(
				centroid,
				tabs[activeTabIndex]?.state?.defaultCity?.coordinates,
			)
		) {
			setCentroid(
				tabs[activeTabIndex]?.state?.defaultCity?.coordinates ||
					defaultCity.coordinates,
			);
			setAllowMapCentralization(true);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [tabs[activeTabIndex]?.state?.defaultCity?.coordinates]);

	// Update points if tab was changed
	useEffect(() => {
		const comparisonPoint = tabs[activeTabIndex]?.form?.points;

		if (!comparisonPoint) {
			setPoints([]);
			return;
		}

		if (
			Array.isArray(comparisonPoint) &&
			!isEqual(comparisonPoint, points)
		) {
			setPoints(comparisonPoint);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [tabs[activeTabIndex]?.form?.points]);

	useKeyBind(["Escape"], () => {
		handleCloseActiveCard();
	});
	useKeyBind(["Insert"], () => {
		setPointModal({ visible: true, isEdit: false });
	});
	useKeyBind(["Tab"], () => {
		setTabEvent(true);
	});
	useKeyBind(["Enter"], () => {
		handleSubmit();
	});

	useEffect(() => {
		if (acceptTapOpenModalEvent && firstTabEvent) {
			setPointModal({ visible: true, isEdit: false });
		}
	}, [acceptTapOpenModalEvent, firstTabEvent, setPointModal]);

	const [allTips, setAllTips] = useState<IOrderPoint[]>([]);
	const [activeTipIndex, setActiveTipIndex] = useState(0);
	const [cityTipsVisible, setCityTipsVisible] = useState(false);
	const [point, setPoint] = useState<{ [key: string]: any }>({
		value: "",
		address: {
			value: "",
		},
		city: defaultCity,
	});

	const debounceRequestAddress = useDebouncedCallback(() => {
		const value = point.value.trim();

		if (value.length >= 3) {
			search(value, {
				country: "ua",
				searchType: [],
				near: {
					point: defaultCity.coordinates || null,
					radius: 9000000,
				},
				lang: mapLanguage,
			}).then((response) => {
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

	const { t } = useTranslation();
	const [selected, setSelected] = useState<React.Key>("map");
	const [history, setHistory] = useState<History[]>([]);
	const { id } = tabs[activeTabIndex]?.form || {};

	const options = useMemo(
		() =>
			OPTIONS.map((o) => ({
				...o,
				label: t(o.label),
			})),
		[t],
	);

	useEffect(() => {
		if (id) dispatch(getOrderHistory(id, setHistory));
	}, [dispatch, id]);

	const rightTabs = useMemo(() => {
		switch (selected) {
			// eslint-disable-next-line default-case-last
			default:
			case "map": {
				const defaultSearch = () => {
					setPoint({
						address: {
							value: "",
						},
						city: defaultCity,
					});
				};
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
						house: item?.number || "",
						value: "",
					});

					setCityTipsVisible(false);
					setAllowMapCentralization(true);
					setAllTips([]);
					setActiveTipIndex(0);
				};

				return (
					<Column sizes={"40px 1fr"} style={{ height: "100%" }}>
						<StyledMapHeader>
							<Row
								maxedWidth
								gaps="4px*"
								align="center"
								justify="flex-start"
							>
								<Button
									type="primary"
									icon
									disabled={activeCard?.lockedBy}
									onClick={handleAddPoint}
								>
									<SVGgeneral
										id="plus"
										style={{
											fill: "#fff",
										}}
									/>
								</Button>

								<Budge.Budge
									circle={false}
									active={polygonsVisible}
									style="primary"
									onClick={() =>
										setPolygonsVisible((prev) => !prev)
									}
									icon={files}
									id="polygon"
								/>

								<Budge.Budge
									circle={false}
									active={allowMapFocusing}
									style="primary"
									onClick={() => {
										setActivePoint(-1);
										setPermissionBounds((prev) => !prev);
									}}
									icon={files}
									id="route"
								/>
							</Row>
						</StyledMapHeader>
						<div className="map-content">
							{mapRevealTipsState.visible && !cityTipsVisible && (
								<div className="map-tips-wrapper">
									<div className="map-tips-container">
										{mapRevealTipsState.data.map(
											(object, index) => {
												const active =
													mapRevealTipsState.activeIndex ===
													index;
												const activeClass = active
													? "active"
													: "";
												const key = `${index + 1}`;

												return (
													<div
														key={key}
														onClick={() =>
															selectRevealTip(
																object,
																index,
															)
														}
														className={`map-tip-item ${activeClass}`}
													>
														{stringifyPoint(
															object,
															"full",
														)}
													</div>
												);
											},
										)}
									</div>
								</div>
							)}
							<StyledSearch>
								<InputGroup.InputGroup
									sizes={"1fr 100% 1px 200px"}
								>
									<SearchIconBorders>
										<SVGgeneral
											id="search"
											fill={theme.colors.disabled_text}
										/>
									</SearchIconBorders>
									<SearchTextBox
										placeholder="Поиск..."
										value={point?.value}
										onChange={(value) => {
											setPoint({ ...point, value });
											debounceRequestAddress();
										}}
									/>
									<CloseIconBorders>
										<span
											onClick={(e) => {
												defaultSearch();
												e.stopPropagation();
											}}
										>
											<SVGgeneral
												id="cancelbuttonicon"
												fill={
													theme.colors.disabled_text
												}
											/>
										</span>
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
									onSelect={([option]) =>
										handleSelect(option)
									}
									displaySelected={(selected) => (
										<div className="selectedItem">
											{selected.map((option, i) => {
												const {
													name,
													streetType,
													street,
												} = option as IOrderPoint;
												return (
													<div key={`${i + 1}`}>
														{name ||
															`${streetType}  ${street} ` ||
															"Точка на карте"}
													</div>
												);
											})}
										</div>
									)}
									optionRender={(option, toggleSelect) => {
										const optionValue =
											option?.value as IOrderPoint;
										const {
											streetType,
											street,
											settlementType,
											settlement,
											house,
											district,
											region,
										} = optionValue || {};
										let value = { header: "", footer: "" };
										// 'title' is for 'localObject' type
										const name = optionValue?.name;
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
															house || ""
													  }`
													: settlementType +
													  settlement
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
														: district ||
														  region ||
														  "",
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
									searchFilter={() => true}
								/>
							</StyledSearch>
							<Map
								key={`${centroid}`}
								readOnly={activeCard?.lockedBy}
								cars={carsPosition}
								geometry={point.geometry}
								searchType={point.type}
								activePoint={activePoint}
								allowMapCentralization={allowMapCentralization}
								setAllowMapCentralization={(value) =>
									setAllowMapCentralization(value)
								}
								points={
									tabs[activeTabIndex]?.form?.points || []
								}
								distance={distance}
								polygons={polygons}
								polygonsVisible={polygonsVisible}
								isSetBounding={allowMapFocusing}
								setAllowBounding={() =>
									setPermissionBounds(false)
								}
								allowControlledBounding
								route={route?.segments || []}
								setPoint={handleChangePoint}
								setCenter={(newCenter) =>
									dispatch(
										orderPage.actions.setMapCenter(
											newCenter,
										),
									)
								}
								centroid={centroid}
							/>
						</div>
					</Column>
				);
			}
			case "events":
				return <InfoModalHistory history={history} />;

			case "files":
				return (
					<FilesWidget
						form={tabs[activeTabIndex]?.form}
						validation={{}}
					/>
				);
		}
	}, [
		selected,
		history,
		activeCard?.lockedBy,
		handleAddPoint,
		polygonsVisible,
		allowMapFocusing,
		mapRevealTipsState.visible,
		mapRevealTipsState.data,
		mapRevealTipsState.activeIndex,
		cityTipsVisible,
		point,
		allTips,
		carsPosition,
		activePoint,
		allowMapCentralization,
		tabs,
		activeTabIndex,
		polygons,
		route?.segments,
		handleChangePoint,
		centroid,
		defaultCity,
		setActivePoint,
		selectRevealTip,
		debounceRequestAddress,
		dispatch,
		tabs[activeTabIndex]?.state,
	]);
	console.log(centroid, "OUTSIDE");

	return (
		<Modal dimmer>
			<StyledModal>
				<StyledGrid>
					<Column>
						<OrderTabs.Tabs
							numberIcon={false}
							dragIcon={false}
							activeTab={activeTabIndex}
							slidersData={tabs.map((tab) => tab.data)}
							onTabChange={handleChangeTab}
							onAddTabs={handleAddTab}
							onCloseTab={handleCloseTab}
						/>

						<ModalController />

						<OrderForm
							tab={tabs[activeTabIndex] || createTab()}
							disabled={activeCard?.lockedBy}
							setTabAccept={() => setTabAccept(false)}
							onFormChange={(form) => {
								setTabs((tabs) => {
									const newTabs = _.cloneDeep(tabs);
									newTabs[activeTabIndex].form = form;
									return newTabs;
								});
							}}
							onOpenPointModal={() => {
								setPointModal({
									...pointModal,
									visible: true,
								});
							}}
							onEditPoint={() => {
								setPointModal({
									isEdit: true,
									visible: true,
								});
							}}
							onChangeActivePoint={setActivePoint}
							tableData={points}
							activePoint={activePoint}
							onRowClick={setActivePoint}
						/>
					</Column>

					<Column sizes={"1fr 16.5fr"} style={{ overflow: "hidden" }}>
						<Tabs
							value={selected}
							onChange={(value) => {
								setSelected(value);
							}}
							options={options}
							variant="panels"
						/>
						<StyledMapContainer>{rightTabs}</StyledMapContainer>
					</Column>
				</StyledGrid>

				<Footer
					locked={activeCard?.lockedBy}
					save={handleSubmit}
					cancel={handleCloseActiveCard}
					close={handleCloseModal}
				/>
			</StyledModal>

			{pointModal.visible && (
				<PointModal
					taxiServiceId={tabs[activeTabIndex].form.taxiServiceId}
					defaultCity={
						tabs[activeTabIndex]?.state?.defaultCity || defaultCity
					}
					popularAddresses={
						tabs[activeTabIndex]?.state.popularAddresses || []
					}
					editPoint={pointModal.isEdit && points[activePoint]}
					isFirstPoint={points.length === 0}
					onClose={handleClosePointModal}
					onSubmit={(point) => {
						const activeTabData = _.cloneDeep(
							tabs[activeTabIndex].form,
						);

						if (pointModal.isEdit) {
							activeTabData.points[activePoint] = point;
							setTabs((tabs) => {
								const newTabs = _.cloneDeep(tabs);
								newTabs[activeTabIndex].form = activeTabData;
								return newTabs;
							});
						} else {
							activeTabData.points[activeTabData.points.length] =
								point;
							setTabs((tabs) => {
								const newTabs = _.cloneDeep(tabs);
								newTabs[activeTabIndex].form = activeTabData;
								return newTabs;
							});
						}
						setMapRevealTipsState({
							visible: false,
							data: [],
							activeIndex: -1,
						});
						setPermissionBounds(true);
					}}
				/>
			)}
		</Modal>
	);
}
