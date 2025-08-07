import React, { FC, useEffect, useMemo, useState } from "react";
import { Map as MapComponent } from "uikit";
import { CircleMarker, Polyline, Tooltip } from "react-leaflet";
import L, { LatLngLiteral, LatLngTuple, Map } from "leaflet";
import { useTranslation } from "react-i18next";
import { throttle } from "lodash";
import { Track } from "../../../../../../../redux/reducers/Archives/GPSLog";
import { useTypedSelector } from "../../../../../../../redux/store";
import inBounds from "../../../../../../../utils/inBounds";
import useMapZoom from "../../../../../../../utils/useMapZoom";

const maxZoom = 18;

interface Props {
	centroid: LatLngLiteral;
	mapBounds?: LatLngTuple[] | null;

	currentPosition?: LatLngLiteral | null;
	track?: Track;
}

const GPSLogMap: FC<Props> = ({
	centroid,
	mapBounds,

	currentPosition,
	track,
}) => {
	const { t } = useTranslation();
	const globalLang = useTypedSelector((state) => state.language.current);
	const [map, setMap] = useState<Map | null>(null);
	const zoom = useMapZoom(map, 9);

	const [northEastBound, setNorthEastBound] = useState<LatLngLiteral>({
		lat: 0,
		lng: 0,
	});
	const [southWestBound, setSouthWestBound] = useState<LatLngLiteral>({
		lat: 0,
		lng: 0,
	});

	useEffect(() => {
		if (map && mapBounds) map.fitBounds(mapBounds);
	}, [map, mapBounds]);

	useEffect(() => {
		if (!map) return undefined;

		const getMapBounds = throttle(() => {
			if (!map) return;

			const bounds = map.getBounds();
			setNorthEastBound(bounds.getNorthEast());
			setSouthWestBound(bounds.getSouthWest());
		}, 100);

		map.on("moveend", getMapBounds);

		return () => {
			map.off("moveend", getMapBounds);
		};
	}, [map]);

	const speed = t(`speed`);
	const accuracy = t(`accuracy`);
	const altitude = t(`altitude`);

	const mpsUnit = t(`units.mps`);
	const kphUnit = t(`units.kph`);
	const meter = t(`units.meter`);

	const lines = useMemo(
		() =>
			track &&
			track.data.segments.map((segment, i) => (
				<Polyline
					key={i}
					positions={segment.map((p) => p.point)}
					color="red"
				/>
			)),
		[track],
	);

	const dashedLines = useMemo(() => {
		if (!track) return null;

		const segments = [...track.data.segments];
		let prevSegment = segments.shift();

		return segments.map((nextSegment) => {
			const prevPoint = prevSegment?.at(-1)?.point;
			const nextPoint = nextSegment?.at(0)?.point;

			if (!prevPoint || !nextPoint) return null;

			const dashedLine = (
				<Polyline
					positions={[prevPoint, nextPoint]}
					dashArray={[20, 20]}
				/>
			);

			prevSegment = nextSegment;
			return dashedLine;
		});
	}, [track]);

	const radius = useMemo(() => {
		const k = 3;
		return Math.max((zoom * k) / maxZoom - (k - 1), 0);
	}, [zoom]);

	const points = useMemo(() => {
		if (!track || zoom <= 12) return null;

		return track?.data.segments.map((segment, outerIndex) =>
			segment.map((point, innerIndex) => {
				if (!inBounds(point.point, northEastBound, southWestBound))
					return null;

				const date = new Date(point.date).toLocaleString(globalLang);

				// Speed is stored in M/S
				const mps = `${point.speed?.toFixed(2) || 0} ${mpsUnit}`;
				const kph = `${
					(point.speed * 3.6)?.toFixed(2) || 0
				} ${kphUnit}`;

				const lines = [
					`${t(`date`)}: ${date}`,
					`${speed}: ${kph} (${mps})`,
					`${altitude}: ${point.altitude?.toFixed(2) || 0} ${meter}`,
					`${accuracy}: ${point.accuracy?.toFixed(2) || 0} ${meter}`,
				];

				return (
					<CircleMarker
						key={`${outerIndex}-${innerIndex}`}
						center={point.point}
						pathOptions={{
							fillColor: "red",
							fillOpacity: 1,

							stroke: true,
							weight: radius * 32,
							color: "red",
							opacity: 0.3,
						}}
						radius={radius * 10}
					>
						<Tooltip>
							{lines.map((line, i) => (
								<div key={i}>{line}</div>
							))}
						</Tooltip>
					</CircleMarker>
				);
			}),
		);
	}, [
		accuracy,
		altitude,
		globalLang,
		kphUnit,
		meter,
		mpsUnit,
		northEastBound,
		radius,
		southWestBound,
		speed,
		t,
		track,
		zoom,
	]);

	return (
		<MapComponent
			center={centroid}
			zoom={zoom}
			maxZoom={maxZoom} // zooming too much results in an error
			onInit={setMap}
		>
			{lines}
			{dashedLines}
			{points}
		</MapComponent>
	);
};

export default GPSLogMap;
