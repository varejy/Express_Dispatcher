/* eslint-disable no-confusing-arrow */
/* eslint-disable no-unused-expressions */
import request from "superagent";
import base from "../base";

import { store } from "../../store";

import { baseHost } from "../domain/domain";
import setPositionPoints from "../../actions/Map/setPosition";
import getTrack from "./getTrack";
import {
	convertGeoResponse,
	stringifyGeoObject,
} from "../../../utils/stringifyGeoObject.util";
import setNearestObjects from "../../actions/Map/setNearestObjects";

export default function getPointByCoordinates(newPoint, typePoints) {
	const { points } = store.getState().mapReducer;
	const { revealRadiusMeters: radiusGeo } = store.getState().mapSettings;
	const { globalLang } = store.getState().sessionReducer;
	const currentPointIndex = newPoint.index - 1;

	return (dispatch) =>
		base(
			request.post(`${baseHost}/map/findInterestsByPoint`).send({
				point: newPoint.value,
				radius: radiusGeo ? +radiusGeo : 50,
				lang: globalLang,
			}),
		).then((response) => {
			const mapPointText = `Точка на карте: ${newPoint.value.lng}, ${newPoint.value.lat}`;
			const calculateRoute = () => {
				if (typePoints !== "localObjects") {
					const coordinates = points[typePoints].filter(
						(item) => item.coordinates,
					);
					if (coordinates.length >= 2) {
						dispatch(
							getTrack(
								points[typePoints]
									.filter((item) => item.coordinates)
									.map((item, i) => {
										if (i === currentPointIndex) {
											return newPoint.value;
										}
										return item.coordinates;
									}),
							),
						);
					}
				}
			};

			const payload = response.data;

			payload.objects = payload.objects?.filter(
				(data) =>
					!["adm_level1", "adm_district", "hst_district"].includes(
						data.object.categories,
					),
			);

			if (!payload.location && !payload.objects.length) return;

			const locationProperties =
				payload.location.object.language[globalLang];

			if (!payload.objects.length) {
				console.log(newPoint.value, "POINT 69");
				dispatch(
					setPositionPoints({
						newPoints: points[typePoints].map((item, index) => {
							if (index !== currentPointIndex) return item;
							const areaString =
								(locationProperties.area &&
									`${locationProperties.area}`) ||
								"";
							const zoneString =
								(locationProperties.zone &&
									`${locationProperties.zone}`) ||
								"";
							const cityFullString = locationProperties.settlement
								? `${areaString} ${zoneString}`
								: `${locationProperties.area} ${zoneString}`;

							return {
								local: {
									value: "",
									searchType: "address",
								},
								name: {
									value: mapPointText,
									addition: [],
									localTips: [],
									searchType: "streets",
									isCoordinates: true,
								},
								city: {
									value: cityFullString,
									localTips: [],
									searchType: "settlements",
									settlementID:
										locationProperties.settlementId,
									addition: newPoint.value,
								},
								country: {
									value: locationProperties.country,
								},
								coordinates: newPoint.value,
							};
						}),
						type: typePoints,
					}),
				);
				calculateRoute();
				return;
			}

			const innerSettlementTypes = ["object", "street", "point"];
			const interestPoints = payload.objects
				.map((object, index, objects) => {
					const item = object;
					if (!innerSettlementTypes.includes(item.type)) return item;
					const settlement = objects.find(
						(areaObject) =>
							areaObject.object.categories === "adm_settlement",
					);

					if (
						item.object !== undefined &&
						item.object.language[globalLang] !== undefined &&
						settlement !== undefined
					) {
						item.object.language[globalLang].settlementData = {
							...(settlement.object.language[globalLang] ||
								object),
							id: settlement?.id || object.id,
						};
					}
					return item;
				})
				.filter((item) =>
					typePoints === "localObjects"
						? item.serviceType !== "local" &&
						  item.object.categories !== "adm_country"
						: item.object.categories !== "adm_country",
				);

			const [interestPoint] = interestPoints;

			if (!interestPoints.length) {
				calculateRoute();
				return;
			}

			const positionPoints = points[typePoints].map((item, index) => {
				if (index !== currentPointIndex) return item;
				const objectProperties =
					interestPoint.object.language[globalLang];
				const converted = convertGeoResponse(
					interestPoint.type,
					objectProperties,
					{
						city: objectProperties.settlement,
						category:
							interestPoint.object.categories || "adm_level2",
					},
				);
				switch (interestPoint.type) {
					case "street": {
						return {
							...item,
							local: {
								...item.local,
								value: "",
							},
							name: {
								...item.name,
								value: converted.address,
								addition: objectProperties.houseNumbers,
								localTips: [],
							},
							city: {
								...item.city,
								value: converted.settlement,
								localTips: [],
								settlementID:
									objectProperties.settlementId ||
									objectProperties.settlementData.id,
								addition: newPoint.value,
							},
							country: {
								...item.country,
								value: converted.country,
							},
							coordinates: newPoint.value,
						};
					}
					case "point": {
						return {
							local: {
								value: objectProperties.houseNumber,
								searchType: "address",
							},
							name: {
								value: stringifyGeoObject(
									"name",
									objectProperties,
									{
										city: objectProperties.settlement,
									},
								),
								addition:
									objectProperties.streetData.houseNumbers,
								localTips: [],
								searchType: "streets",
							},
							city: {
								value: stringifyGeoObject(
									"city",
									objectProperties.settlementData,
								),
								localTips: [],
								searchType: "settlements",
								settlementID:
									objectProperties.settlementId ||
									objectProperties.settlementData.id,
								addition: newPoint.value,
							},
							country: {
								value: objectProperties.country,
							},
							coordinates: newPoint.value,
						};
					}

					case "object": {
						return {
							...item,
							local: {
								...item.local,
								value: "",
							},
							name: {
								...item.name,
								value: converted.address,
								addition: [],
								localTips: [],
							},
							city: {
								...item.city,
								value: converted.settlement,
								localTips: [],
								settlementID: payload.location.id,
								addition: newPoint.value,
							},
							country: {
								value: converted.country,
							},
							coordinates: newPoint.value,
						};
					}

					case "localObject": {
						const localConverted =
							payload.location.object.language[globalLang];
						return {
							...item,
							local: {
								...item.local,
								value: "",
							},
							name: {
								...item.name,
								value: converted.address,
								addition: [],
								localTips: [],
							},
							city: {
								...item.city,
								value: localConverted.settlement,
								localTips: [],
								settlementID: payload.location.id,
								addition: newPoint.value,
							},
							country: {
								value: localConverted.country,
							},
							coordinates: newPoint.value,
						};
					}

					case "area": {
						const area = interestPoint || payload.location;

						const { categories } = area.object;
						const areaProperties = area.object.language[globalLang];
						const areaValue = convertGeoResponse(
							"area",
							areaProperties,
							{
								category: categories,
							},
						);

						return {
							...item,
							local: {
								...item.local,
								value: "",
							},
							name: {
								...item.name,
								value: mapPointText,
								addition: [],
								localTips: [],
							},
							city: {
								...item.city,
								value: areaValue.settlement,
								localTips: [],
								settlementID: payload.location.id,
								addition: newPoint.value,
							},
							country: {
								...item.country,
								value: areaValue.country,
							},
							coordinates: newPoint.value,
						};
					}

					default: {
						throw new Error("Incorrect usage method");
					}
				}
			});

			dispatch(
				setPositionPoints({
					newPoints: positionPoints,
					type: typePoints,
				}),
			);
			dispatch(
				setNearestObjects({
					index: currentPointIndex,
					nearestObjects: interestPoints,
					type: typePoints,
				}),
			);
			calculateRoute();
		});
}
