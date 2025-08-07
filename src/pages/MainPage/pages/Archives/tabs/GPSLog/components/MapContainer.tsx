import React, { useMemo } from "react";
import { MapContainer } from "react-leaflet";
import _ from "lodash";
import { LatLngBoundsLiteral, LatLngLiteral, LatLngTuple } from "leaflet";
import { useTypedSelector } from "../../../../../../../redux/store";
import binarySearch from "../../../../../../../utils/binarySearch";
import { TrackPoint } from "../../../../../../../redux/reducers/Archives/GPSLog";
import GPSLogMap from "./Map";

const GPSLogMapContainer = () => {
	const companies = useTypedSelector(
		(state) => state.ordersPageReducer.companies,
	);
	const { loading, player, track, filters } = useTypedSelector(
		(state) => state.archiveGPSLog,
	);

	console.log("companies:", companies);

	const centroid = useMemo(() => {
		const taxiServiceIds = filters?.taxiServiceIds;
		if (!taxiServiceIds) return [50.455002, 30.511284];

		const company = companies.items.find(
			(c) => c.taxiService.id === taxiServiceIds[0],
		);

		return company?.centroid;
	}, [companies.items, filters?.taxiServiceIds]);

	const positions = useMemo<LatLngLiteral[] | undefined>(
		() => track?.data.segments.flat().map((r) => r.point),
		[track],
	);

	const [pointLookupMap, lookupMapKeys] = useMemo(() => {
		const lookup: Map<number, TrackPoint> = new Map();

		track?.data.segments.flat().forEach((point) => {
			lookup.set(point.date, point);
		});

		const keys = Array.from(lookup.keys()).sort();

		return [lookup, keys];
	}, [track]);

	const currentPosition = useMemo<LatLngLiteral | undefined>(() => {
		if (!track) return undefined;

		const currentTimestamp = player.position + track.startTimestamp;

		const closestLowIndex = binarySearch(lookupMapKeys, currentTimestamp);
		const closestHighIndex = closestLowIndex + 1;

		const prevPoint = pointLookupMap.get(lookupMapKeys[closestLowIndex]);
		const nextPoint = pointLookupMap.get(lookupMapKeys[closestHighIndex]);
		if (!prevPoint || !nextPoint) return prevPoint?.point;

		const k =
			(currentTimestamp - prevPoint.date) /
			(nextPoint.date - prevPoint.date);

		return {
			lat:
				prevPoint.point.lat +
				(nextPoint.point.lat - prevPoint.point.lat) * k,
			lng:
				prevPoint.point.lng +
				(nextPoint.point.lng - prevPoint.point.lng) * k,
		};
	}, [lookupMapKeys, player.position, pointLookupMap, track]);

	const mapBounds = useMemo<LatLngTuple[] | null>(() => {
		if (!positions) return null;

		const [firstPos, ...rest] = positions;
		if (!firstPos) return null;

		let min = firstPos;
		let max = firstPos;

		rest.forEach((pos) => {
			min = {
				lat: Math.min(min.lat, pos.lat),
				lng: Math.min(min.lng, pos.lng),
			};

			max = {
				lat: Math.max(max.lat, pos.lat),
				lng: Math.max(max.lng, pos.lng),
			};
		});

		// return [min, max];
		return [
			[min.lat, min.lng],
			[max.lat, max.lng],
		];
	}, [positions]);

	return (
		<GPSLogMap
			centroid={centroid}
			mapBounds={mapBounds}
			currentPosition={currentPosition}
			track={track}
		/>
	);
};

export default GPSLogMapContainer;
