/* eslint-disable no-shadow */
/* eslint-disable no-param-reassign */
/* eslint-disable no-nested-ternary */
/* eslint-disable no-unused-expressions */
import React from "react";
import { useDebouncedCallback } from "use-debounce";
import { useDispatch, useSelector } from "react-redux";

import TextInputMap from "../TextInputMap/TextInputMap";
import PointFieldGenerator from "../PointFieldGenerator/PointFieldGenerator";
import BlueButton from "../BlueButton/BlueButton";

import styles from "./Points.module.css";
import getTrack from "../../redux/services/Map/getTrack";
import getPointByName from "../../redux/services/Map/getPointByName";
import setTips from "../../redux/actions/Map/setTips";
import addNewPoint from "../../redux/actions/Map/addNewPoint";
import setPositionPoints from "../../redux/actions/Map/setPosition";
import DeleteButton from "../DeleteButton/DeleteButton";
import setTrack from "../../redux/actions/Map/setTrack";
import setStreets from "../../redux/actions/Map/setStreets";
import setCities from "../../redux/actions/Map/setCities";
import { defaultPoint } from "../../redux/reducers/map.reducer";
import setActivePoint from "../../redux/actions/Map/setActivePoint";
import { stringifyGeoObject as stringifyGeoObjectUtil } from "../../utils/stringifyGeoObject.util";

import setNearestObjects from "../../redux/actions/Map/setNearestObjects";
import getPointsWithCoordinates from "../../utils/getPointsWithCoordinates";
import SearchFilter from "../SearchFilter/SearchFilter";
import { testData } from "../../redux/reducers/session";

function Points() {
	const { points, defaultCity, tips } = useSelector(
		(state) => state.mapReducer,
	);
	const { minSearchQueryLength, inputRequestDelayMs } = useSelector(
		(state) => state.settings.map,
	);
	const { globalLang } = testData;

	const dispatch = useDispatch();

	const findInterestsByPoint = (params = {}, cb = () => {}) => {
		dispatch(getPointByName(params)).then((payload) => cb(payload));
	};

	const debouncedFindInterestsByPointRequest = useDebouncedCallback(
		findInterestsByPoint,
		inputRequestDelayMs,
	);

	const handleAddPoint = () => {
		dispatch(
			addNewPoint({
				type: "foundPoint",
				typePoints: "start",
				point: defaultPoint,
			}),
		);
		dispatch(
			getTrack([
				...points.start.map((point) => point.coordinates),
				{
					lng: defaultCity.coordinates[1],
					lat: defaultCity.coordinates[0],
				},
			]),
		);
	};

	const handleChangePoint = (
		value,
		field,
		index,
		type,
		childField = "value",
		typeEdit = "change",
	) => {
		dispatch(setNearestObjects({ nearestObjects: [], index, type }));
		const setter =
			(field === "city" ? setCities : field === "name" && setStreets) ||
			(() => {});
		const newPoints = points[type].map((point, i) => {
			if (index !== i) return point;

			dispatch(setActivePoint(index));

			if (typeEdit !== "click") {
				if (field !== "local") {
					if (value.length >= minSearchQueryLength) {
						debouncedFindInterestsByPointRequest(
							{
								query:
									point[field].searchType === "streets" ||
									point[field].searchType === "objects"
										? {
												value: value.trim(),
												addition: {
													centroid:
														point.city.addition,
													settlementID:
														point.city.settlementID,
												},
										  }
										: {
												...point[field],
												value: value.trim(),
										  },
								searchType: point[field].searchType,
								type,
								index,
								field,
							},
							(payload) => {
								dispatch(
									setter({
										cached: true,
										localTips: payload,
										index,
										type,
									}),
								);
							},
						);
					} else {
						point[field].localTips = [];
						dispatch(
							setter({
								localTips: [],
								index,
								type,
							}),
						);
					}

					return field === "city"
						? {
								...point,
								[field]: {
									...point[field],
									[childField]: value,
								},
								name: defaultPoint.name,
								local: defaultPoint.local,
						  }
						: {
								...point,
								[field]: {
									...point[field],
									[childField]: value,
								},
								local: defaultPoint.local,
						  };
				}

				if (field === "local") {
					tips.tips = points.start[index].name.addition.filter(
						(house) =>
							house.number
								.trim()
								.toLowerCase()
								.startsWith(value.trim().toLowerCase()),
					);

					dispatch(setTips(tips));
				}

				return {
					...point,
					[field]: {
						...point[field],
						[childField]: value,
					},
				};
			}

			if (typeEdit === "click") {
				const pointReference = point;
				const selectedItem = value;

				switch (field) {
					case "city": {
						const trackCoordinates = getPointsWithCoordinates(
							index,
							selectedItem.point,
							points,
							"start",
						);

						if (trackCoordinates.length >= 2) {
							dispatch(getTrack(trackCoordinates));
						}

						return {
							...point,
							[field]: {
								...point[field],
								addition: selectedItem.point,
								settlementID: selectedItem.id,
								value: stringifyGeoObjectUtil(
									field,
									selectedItem.object.language[globalLang],
								),
							},
							coordinates: selectedItem.point,
						};
					}

					case "name": {
						const selectedItemObject =
							selectedItem.object.language[globalLang];
						if (
							selectedItem.object.language[globalLang].object !==
							undefined
						) {
							dispatch(
								setTips({
									tips: [],
									type: "",
									index: null,
									field: "",
								}),
							);
							const trackCoordinates = getPointsWithCoordinates(
								index,
								selectedItem.point,
								points,
								"start",
							);

							if (trackCoordinates.length >= 2)
								dispatch(getTrack(trackCoordinates));
							const addressArray = selectedItemObject.address
								.trim()
								.split(",");
							return {
								...point,
								local: {
									...point.local,
									addition: "",
									value: addressArray[
										addressArray.length - 1
									],
								},
								[field]: {
									...point[field],
									value: `${selectedItemObject.object} (${selectedItemObject.address})`,
								},
								coordinates: selectedItem.point,
							};
						}

						dispatch(
							setTips({
								tips: selectedItemObject.houseNumbers || [],
								type,
								index,
								field: "local",
							}),
						);

						// const [houseNumber] = selectedItemObject.houseNumbers;

						return {
							...point,
							local: {
								...point.local,
								addition: "",
								value: " ",
							},
							[field]: {
								...point[field],
								addition: selectedItemObject.houseNumbers,
								value: stringifyGeoObjectUtil(
									field,
									selectedItemObject,
									{
										city: point.city.value,
									},
								),
							},
							coordinates: selectedItem.point,
						};
					}

					case "local": {
						pointReference.local.value = selectedItem.number;
						dispatch(
							getPointByName({
								query: {
									addition: selectedItem.id,
								},
								searchType: point[field].searchType,
								type,
								index,
								field,
							}),
						).then((result) => {
							pointReference.coordinates = result.point;
							const trackCoordinates = getPointsWithCoordinates(
								index,
								result.point,
								points,
								"start",
							);

							if (trackCoordinates.length >= 2)
								dispatch(getTrack(trackCoordinates));
						});

						break;
					}

					default: {
						break;
					}
				}

				return pointReference;
			}

			return point;
		});
		dispatch(setPositionPoints({ newPoints, type }));
	};

	const handleChangePositionPoint = (type, oldIndex, newIndex) => {
		const array = points.start;
		if (newIndex >= array.length) {
			newIndex = array.length - 1;
		}
		array.splice(newIndex, 0, array.splice(oldIndex, 1)[0]);
		dispatch(setPositionPoints({ newPoints: array, type }));

		const coordinates = getPointsWithCoordinates(
			null,
			null,
			points,
			"start",
		);
		if (coordinates.length >= 2) {
			dispatch(getTrack(coordinates));
		}
	};

	const handleOpenLocals = (index, type) => {
		const tips = points.start[index].name.addition;
		dispatch(
			setTips({
				tips: tips.length !== 0 ? tips : [],
				type,
				index,
				field: "local",
			}),
		);
	};

	const handleDeletePoint = (pointIndex = 0) => {
		const array = points.start;
		if (array.length === 1) {
			dispatch(
				setTips({
					tips: [],
					index: -1,
					type: "",
					field: "",
				}),
			);
			dispatch(
				setPositionPoints({
					newPoints: array.map((item, index) => {
						if (index !== pointIndex) return item;
						return {
							...item,
							local: {
								value: "",
								searchType: "address",
							},
							name: {
								value: "",
								addition: [],
								localTips: [],
								searchType: "streets",
								isCoordinates: false,
							},
							city: {
								value: "Киев",
								localTips: [],
								searchType: "settlements",
								addition: { lng: 30.511284, lat: 50.455002 },
								settlementID: "STL1NQ7EP",
							},
							country: {
								value: "Украина",
							},
							coordinates: { lng: 30.511284, lat: 50.455002 },
						};
					}),
					type: "start",
				}),
			);
			dispatch(
				setTrack({
					coordinates: [],
					distance: 0,
					track: [],
				}),
			);
			return;
		}

		array.splice(pointIndex, 1);

		dispatch(setPositionPoints({ newPoints: array, type: "start" }));
		const trackCoordinates = getPointsWithCoordinates(
			null,
			null,
			points,
			"start",
		);
		if (trackCoordinates.length >= 2) dispatch(getTrack(trackCoordinates));
		if (trackCoordinates.length === 1)
			dispatch(
				setTrack({
					coordinates: [],
					distance: 0,
				}),
			);
	};
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const handleBlurPointElement = (event, pointIndex, fieldName) => {
		// BUG: rewrite state on blur element
	};

	return (
		<div>
			<div className={styles.fieldsWrapper}>
				<div className={styles.points}>
					<SearchFilter type="start" />
					<div className={styles.title}>Точки</div>
					<div className={styles.pointsScroll}>
						{points.start.map((point, i) => (
							<PointFieldGenerator
								title={`Точка ${i !== 0 ? i + 1 : ""}`}
								key={`Точка ${i !== 0 ? i + 1 : ""}`}
								index={i}
								item={point}
								setPosition={handleChangePositionPoint}
								components={[
									<DeleteButton
										key={`point#${i + 1}`}
										onClick={() => handleDeletePoint(i)}
									/>,
									<TextInputMap
										key={`country#${i + 1}`}
										placeholder="Страна"
										value={point.country.value}
										index={i}
										type="start"
										field="country"
										onChangePoint={handleChangePoint}
										onBlur={(e) =>
											handleBlurPointElement(
												e,
												i,
												"country",
											)
										}
										onChange={(e) =>
											handleChangePoint(
												e.target.value,
												"country",
												i,
												"start",
												"value",
												"change",
												e.target,
											)
										}
									/>,
									<div
										key={`${i + 1}`}
										className={styles.columnStyle}
									>
										<TextInputMap
											key={`settlement#${i + 1}`}
											placeholder="Населённый пункт"
											value={point.city.value}
											index={i}
											type="start"
											className={styles.fullWidth}
											field="city"
											onChangePoint={handleChangePoint}
											onBlur={(e) =>
												handleBlurPointElement(
													e,
													i,
													"city",
												)
											}
											onChange={(e) =>
												handleChangePoint(
													e.target.value,
													"city",
													i,
													"start",
													"value",
													"change",
													e.target,
												)
											}
										/>
										<TextInputMap
											key={`address#${i + 1}`}
											placeholder="Адрес"
											value={point.name.value}
											index={i}
											type="start"
											field="name"
											city={point.city.value}
											className={styles.fullWidth}
											onChangePoint={handleChangePoint}
											onBlur={(e) =>
												handleBlurPointElement(
													e,
													i,
													"name",
												)
											}
											onChange={(e) =>
												handleChangePoint(
													e.target.value,
													"name",
													i,
													"start",
													"value",
													"change",
													e.target,
												)
											}
										/>
									</div>,
									<TextInputMap
										key={`houseNumber#${i + 1}`}
										placeholder="Номер дома"
										index={i}
										type="start"
										field="local"
										onChangePoint={handleChangePoint}
										value={point.local.value}
										className={styles.localNumber}
										onClick={() =>
											handleOpenLocals(i, "start")
										}
										onBlur={(e) =>
											handleBlurPointElement(
												e,
												i,
												"local",
											)
										}
										onChange={(e) =>
											handleChangePoint(
												e.target.value,
												"local",
												i,
												"start",
												"value",
												"change",
												e.target,
											)
										}
									/>,
								]}
							/>
						))}
					</div>
					<BlueButton
						position="right"
						onClick={() => handleAddPoint("start")}
						label="Добавить адрес"
					/>
				</div>
			</div>
		</div>
	);
}

export default Points;
