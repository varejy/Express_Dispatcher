/* eslint-disable no-nested-ternary */
/* eslint-disable react/jsx-closing-tag-location */
/* eslint-disable react/no-array-index-key */
/* eslint-disable no-unused-expressions */
import React, { useState, useMemo, useEffect, ReactNode } from "react";
import { useSelector } from "react-redux";
import { Map as MapBase, react } from "uikit";
import {
	Polygon,
	Tooltip,
	Polyline,
	useMapEvent,
	useMapEvents,
	useMap,
} from "react-leaflet";

import L from "leaflet";

import "leaflet/dist/leaflet.css";
import "leaflet-draw/dist/leaflet.draw.css";
import Marker from "react-leaflet-enhanced-marker";

import { useDebouncedCallback } from "use-debounce/lib";
import styles from "./Map.module.css";
import PolylineDecorator from "./components/PolylineDecorator";
import getReveal from "../../redux/services/Map/getReveal";
import { SVGgeneral } from "../../utils/generalSprite";
import { IOrderPoint } from "../../redux/constants/OrdersPage/order";
import { useTypedSelector } from "../../redux/store";

// delete L.Icon.Default.prototype._getIconUrl;

// L.Icon.Default.mergeOptions({
// 	iconRetinaUrl:
// 		"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.3.1/images/marker-icon.png",
// 	iconUrl:
// 		"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.3.1/images/marker-icon.png",
// 	shadowUrl:
// 		"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.3.1/images/marker-shadow.png",
// });

function ReactComponent(props) {
	return <div className={styles.marker}>{props.index}</div>;
}

function CarMarker(props) {
	return (
		<div className={styles.carMarker}>
			<div className={styles.carMarkerIcon}>
				<SVGgeneral id="parking" />
			</div>
			{props.index}
		</div>
	);
}

function ReactMarker() {
	return (
		<div className={styles.markerPoint}>
			<div className={styles.pin}>
				<div className={styles.point} />
			</div>
		</div>
	);
}

const polygonOptions = {
	color: "#7eaff4",
};

const styledPolygonObject = {
	fillColor: "red",
	fillOpacity: 0.5,
	weight: 0,
	color: "transparent",
	opacity: 0,
};

const styledPolygonRoad = {
	color: "red",
	fillOpacity: 0,
};

function getColor(index, length = 9) {
	return [
		"#e83a53",
		"#54ad4a",
		"#397eb0",
		"#974ba4",
		"#f49e3b",
		"#fcfb2e",
		"#ad4f20",
		"#f680bd",
		"#aca7a3",
	][index % length];
}

const isLatLngPoint = (value) => {
	if (!value) return false;
	return Number.isFinite(+value.lng) && Number.isFinite(+value.lat);
};

function CentroidPolygons({
	setZoom,
	setCenter,
	geometry,
	searchType,
	acceptBoundPolygon,
	zoom,
	setAcceptBoundPolygon,
}) {
	const map = useMap();
	useMapEvent("zoom", (event) => {
		setZoom(event.target._zoom);
	});
	useMapEvents({
		dragend: (e) => {
			setCenter(e.target.getCenter());
		},
		moveend: (e) => {
			setCenter(e.target.getCenter());
		},
	});
	useEffect(() => {
		if (!map) return;
		if (!geometry) return;
		if (searchType === "Point" && acceptBoundPolygon) {
			map.setView(geometry, zoom, {
				animate: true,
			});
		}

		if (geometry.length >= 2 && acceptBoundPolygon) {
			map.fitBounds(geometry, {
				padding: [40, 40],
				maxZoom: 17,
			});
		}

		if (acceptBoundPolygon) setAcceptBoundPolygon(false);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [geometry]);
	return <></>;
}

function Centroid({
	mapIsReady,
	setZoom,
	setCenter,
	isSetBounding,
	points,
	allowControlledBounding,
	setAllowBounding,
	acceptBounding,
	setAcceptBounding,
	activePoint,
	allowMapCentralization,
	setMapCenter,
	centroid,
	setAllowMapCentralization,
	zoom,
}) {
	const map = useMap();

	useMapEvent("zoom", (event) => {
		setZoom(event.target._zoom);
	});

	useMapEvents({
		dragend: (e) => {
			setCenter(e.target.getCenter());
		},
		moveend: (e) => {
			setCenter(e.target.getCenter());
		},
	});
	useEffect(() => {
		if (
			Boolean(map) &&
			isSetBounding &&
			allowControlledBounding &&
			mapIsReady
		) {
			if (points.length >= 2) {
				const track = points.map((item) => item.coordinates);
				map.fitBounds(track, { padding: [40, 40], maxZoom: 19 });
			} else if (points.length > 0) {
				map.setView(points[0].coordinates, zoom, {
					animate: true,
				});
			}
			setAllowBounding();
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isSetBounding, points.length >= 2, mapIsReady]);

	useEffect(() => {
		if (
			Boolean(map) &&
			acceptBounding &&
			points.length >= 2 &&
			!allowControlledBounding
		) {
			if (points.length >= 2) {
				const track = points.map((item) => item.coordinates);
				map.fitBounds(track, { padding: [40, 40], maxZoom: 19 });
			} else if (points.length > 0) {
				map.setView(points[0].coordinates, zoom, {
					animate: true,
				});
			}
			setAcceptBounding(false);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [points, isSetBounding, acceptBounding]);
	//
	useEffect(() => {
		if (
			Boolean(map) &&
			activePoint !== -1 &&
			points[activePoint] &&
			acceptBounding
		) {
			map.setView(points[activePoint].coordinates, zoom, {
				animate: true,
			});
			setAcceptBounding(false);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [activePoint, acceptBounding]);

	useEffect(() => {
		if (allowMapCentralization) {
			setMapCenter(centroid);
			map.setView(centroid, zoom);
			setAllowMapCentralization(false);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [allowMapCentralization]);
	return <></>;
}

export function TrackPolyline({ route, distance, zoom }) {
	const { Symbol } = L as any;

	return route?.map((item, index) => (
		<PolylineDecorator
			key={`index${index}`}
			positions={item}
			aria-hidden="true"
			pathOptions={{
				color: getColor(index),
			}}
			patterns={[
				{
					offset: 25,
					repeat: 90,
					symbol: Symbol.arrowHead({
						pixelSize:
							distance > 70000
								? zoom / 1.1
								: zoom < 5
								? 0
								: zoom / 1.5,
						pathOptions: {
							color: getColor(index),
							fillOpacity: 1,
							weight: 0,
						},
					}),
				},
			]}
		/>
	));
}

interface IProps {
	geometry?: L.LatLngExpression[] | L.LatLngExpression[][];
	searchType?: string;
	allowControlledBounding?: boolean;
	setAllowBounding?: () => void;
	isSetBounding?: boolean;
	polygons?: L.LatLngExpression[] | L.LatLngExpression[][];
	polygonsVisible?: boolean;
	points?: IOrderPoint[];
	distance?: number;
	route?: L.LatLngExpression[] | L.LatLngExpression[][];
	activePoint?: number;
	allowMapCentralization?: boolean;
	setAllowMapCentralization?: (props) => void;
	centroid?: L.LatLngExpression | number[];
	setCenter?: (props) => void;
	setPoint?: (index, newCoordinates, result) => void;
	readOnly?: boolean;
	cars?: { [key: string]: any }[];
	children?: ReactNode;
}

export default function Map({
	geometry,
	searchType,
	// ----OUTSIDE CONTROL BOUNDING-----
	allowControlledBounding,
	setAllowBounding,
	isSetBounding,
	//-------
	// ----POLYGONS----
	polygons: propsPolygons,
	polygonsVisible,
	//-----
	points,
	distance = 0,
	route,
	activePoint = -1,
	// ----MAP CENTER----
	allowMapCentralization = false,
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	setAllowMapCentralization = (value) => {},
	centroid,
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	setCenter = (newCenter) => {},
	//-----
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	setPoint = (index, newCoordinates, result) => {},
	readOnly = false,
	// ----- CARS ------
	cars,
	children,
}: IProps) {
	const { mapLanguage } = useTypedSelector((state) => state.settings.map);
	const [center, setMapCenter] = useState(
		(centroid || [50.455002, 30.511284]) as L.LatLngExpression,
	);
	const [zoom, setZoom] = useState(9);
	const [mapIsReady, setMapStatus] = useState(false);
	const [acceptBounding, setAcceptBounding] = useState(false);
	const [acceptBoundPolygon, setAcceptBoundPolygon] = useState(false);
	const [polygons, setPolygons] = useState(propsPolygons);

	const findInterestsByPoint = (point = {}, cb = (props) => {}) => {
		getReveal(point, {}).then((payload) => cb(payload));
	};

	const debouncedFindInterestsByPointRequest = useDebouncedCallback(
		findInterestsByPoint,
		900,
	);
	if (mapIsReady && setAllowBounding) setAllowBounding();

	useEffect(() => {
		setAcceptBounding(true);
	}, [points, isSetBounding, activePoint]);

	useEffect(() => {
		setAcceptBoundPolygon(true);
	}, [geometry]);

	useEffect(() => {
		setPolygons(propsPolygons);
	}, [propsPolygons]);

	const eventHandlers = useMemo(
		() => ({
			dragend(event) {
				const index =
					+event.target.dragging._draggable._element.innerText;
				const newCoordinates = event.target._latlng;

				debouncedFindInterestsByPointRequest(
					newCoordinates,
					(payload) => {
						setPoint(index - 1, newCoordinates, payload);
					},
				);
			},
		}),
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[points],
	);

	return (
		<MapBase
			center={center}
			zoom={zoom}
			maxZoom={19}
			language={mapLanguage}
			aria-hidden="true"
			onReady={() => {
				react.delay(setAcceptBounding)(true);
				react.delay(setMapStatus)(true);
			}}
		>
			{/* base map functional */}
			<TrackPolyline route={route} distance={distance} zoom={zoom} />
			<Centroid
				mapIsReady={mapIsReady}
				setZoom={setZoom}
				setCenter={setCenter}
				isSetBounding={isSetBounding}
				points={points}
				allowControlledBounding={allowControlledBounding}
				setAllowBounding={setAllowBounding}
				acceptBounding={acceptBounding}
				setAcceptBounding={setAcceptBounding}
				activePoint={activePoint}
				allowMapCentralization={allowMapCentralization}
				setMapCenter={setMapCenter}
				centroid={centroid}
				zoom={zoom}
				setAllowMapCentralization={setAllowMapCentralization}
			/>
			{cars &&
				cars.map(
					(car) =>
						car?.point && (
							<Marker
								tabIndex="-1"
								key={`car#${car.id}`}
								icon={
									<CarMarker
										key={`markerIconCar#${car.id}`}
										index={car.executorCallSign}
									/>
								}
								position={car?.point}
							/>
						),
				)}
			{points &&
				points.map((item, index) =>
					!readOnly ? (
						<Marker
							draggable
							autoPan
							tabIndex="-1"
							key={`marker#${index}`}
							icon={
								<ReactComponent
									key={`markerIcon#${index}`}
									index={index + 1}
								/>
							}
							eventHandlers={eventHandlers}
							position={item.coordinates}
						/>
					) : (
						<Marker
							tabIndex="-1"
							key={`marker#${index}`}
							icon={
								<ReactComponent
									key={`markerIcon#${index}`}
									index={index + 1}
								/>
							}
							position={item.coordinates}
						/>
					),
				)}

			{/* polygons functional */}
			{polygonsVisible &&
				polygons &&
				polygons.map((polygon, index) => (
					<Polygon
						aria-hidden="true"
						key={`polygon#${index + 1}`}
						eventHandlers={{}}
						pathOptions={polygonOptions}
						positions={polygon.vertices}
					>
						{polygon.name && (
							<Tooltip sticky>{polygon.name}</Tooltip>
						)}
					</Polygon>
				))}
			{/* map search functional */}
			{geometry && (
				<CentroidPolygons
					setZoom={setZoom}
					setCenter={setCenter}
					geometry={geometry}
					searchType={searchType}
					acceptBoundPolygon={acceptBoundPolygon}
					zoom={zoom}
					setAcceptBoundPolygon={setAcceptBoundPolygon}
				/>
			)}
			{geometry && isLatLngPoint(geometry) && (
				<Marker
					tabIndex="-1"
					icon={<ReactMarker />}
					position={geometry}
				/>
			)}
			{(searchType === "Point" || searchType === "Polygon") &&
				geometry && (
					<Polygon
						aria-hidden="true"
						pathOptions={styledPolygonObject}
						positions={geometry}
					>
						{/* <Tooltip sticky></Tooltip> */}
					</Polygon>
				)}
			{searchType === "LineString" && geometry && (
				<Polyline
					aria-hidden="true"
					pathOptions={styledPolygonRoad}
					positions={geometry}
				/>
			)}
			{searchType === "MultiLineString" &&
				geometry &&
				geometry.map((lineString, index) => (
					<div key={`${index + 1}`}>
						<Polyline
							aria-hidden="true"
							pathOptions={styledPolygonRoad}
							positions={lineString}
						/>
					</div>
				))}
			{children}
		</MapBase>
	);
}
