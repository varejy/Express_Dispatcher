import React, { FC, useEffect, useMemo, useState } from "react";
import { Column, Map as MapComponent } from "uikit";
// import Marker from "react-leaflet-enhanced-marker";
import { LatLngLiteral, LatLngTuple, Map } from "leaflet";
import {
	useTypedDispatch,
	useTypedSelector,
} from "../../../../../../../../../../redux/store";
import Order from "../../../../../../../../../../types/Order";
import calcRoute from "../../../../../../../../../../redux/services/Map/calcRoute";
import Header from "../../../../../../../../../../components/BasicPageLayout/Header";
import InfoModalMapBadges, { DisplayBadges } from "./components/Badges";
import useMapZoom from "../../../../../../../../../../utils/useMapZoom";
import { TrackPolyline } from "../../../../../../../../../../components/Map/Map";

import "leaflet/dist/leaflet.css";
import "leaflet-draw/dist/leaflet.draw.css";
import Points from "./components/Points";
import Sectors from "./components/Sectors";
import Parking from "./components/Parkings";
import PriceZones from "./components/PriceZones";

interface Props {
	activePoint: number;
	order: Order;
}

const InfoModalMap: FC<Props> = ({ activePoint, order }) => {
	const dispatch = useTypedDispatch();
	const { defaultCity } = useTypedSelector((state) => state.mapReducer);

	const [map, setMap] = useState<Map | null>(null);
	const zoom = useMapZoom(map, 9);
	const [route, setRoute] = useState<LatLngLiteral[][]>([]);
	const [centroid, setCentroid] = useState<LatLngTuple | LatLngLiteral>(
		defaultCity.coordinates,
	);
	const [displayBadges, setDisplayBadges] = useState<DisplayBadges>({
		route: true,
		track: false,
		sectors: false,
		parking: false,
		priceZones: false,
	});

	const points = useMemo(
		() => order.additionalParameters.points || [],
		[order.additionalParameters.points],
	);

	useEffect(() => {
		if (!map || route.length === 0) return;

		const [firstPos, ...rest] = route.flat(1);
		if (!firstPos) return;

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

		// Thanks to leaflet author if bounds are they same point it will 0/0 and then error
		if (min.lat === max.lat) {
			min.lat -= 0.01;
			max.lat += 0.01;
		}

		if (min.lng === max.lng) {
			min.lng -= 0.01;
			max.lng += 0.01;
		}

		map.fitBounds([
			[min.lat, min.lng],
			[max.lat, max.lng],
		]);
	}, [map, route]);

	useEffect(() => {
		let unmounted = false;

		if (points.length > 1) {
			dispatch(
				calcRoute(
					points.map((p) => p.coordinates),
					(route) => {
						if (unmounted) return;

						setRoute(route?.segments || []);
					},
				),
			);
		} else {
			setRoute([]);
		}

		return () => {
			unmounted = true;
		};
	}, [dispatch, points]);

	useEffect(() => {
		const point =
			activePoint !== -1 &&
			order.additionalParameters.points[activePoint];

		if (map && point)
			map.setView(point.coordinates, zoom, {
				animate: true,
			});
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [activePoint]);

	return (
		<Column maxedWidth maxedHeight sizes="auto 1fr">
			<Header>
				<InfoModalMapBadges
					value={displayBadges}
					onChange={setDisplayBadges}
				/>
			</Header>

			<Column maxedWidth maxedHeight>
				<MapComponent onInit={setMap} center={centroid} zoom={zoom}>
					{displayBadges.sectors && <Sectors />}
					{displayBadges.parking && <Parking />}
					{displayBadges.priceZones && <PriceZones />}
					{/* {displayBadges.track && <./components/Track />} */}
					{displayBadges.route && order.route && (
						<TrackPolyline
							route={route}
							distance={order.route?.distance}
							zoom={zoom}
						/>
					)}

					<Points points={points} />
				</MapComponent>
			</Column>
		</Column>
	);
};

export default InfoModalMap;
