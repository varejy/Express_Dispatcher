import React, { FC, useEffect, useRef } from "react";
import { useMap } from "react-leaflet";
import "leaflet-polylinedecorator";
import L, { LatLngExpression, PathOptions } from "leaflet";

interface Props {
	positions: LatLngExpression[] | LatLngExpression[][];
	size: number;
	polylinePathOptions?: PathOptions;
	decoratorPathOptions?: PathOptions;
}

const PolylineWithArrows: FC<Props> = ({
	positions,
	size,
	polylinePathOptions,
	decoratorPathOptions,
}) => {
	const map = useMap();
	const polylineRef = useRef<L.Polyline | null>(null);
	const decoratorRef = useRef<any>(null);

	useEffect(() => {
		const polyline = L.polyline(positions, polylinePathOptions).addTo(map);

		const decorator = (L as any)
			.polylineDecorator(polyline, {
				patterns: [
					{
						offset: 25,
						repeat: 50,
						symbol: (L as any).Symbol.arrowHead({
							pixelSize: size,
							polygon: true,
							pathOptions: decoratorPathOptions,
						}),
					},
				],
			})
			.addTo(map);

		polylineRef.current = polyline;
		decoratorRef.current = decorator;

		return () => {
			map.removeLayer(polyline);
			map.removeLayer(decorator);
		};
	}, [map, positions, decoratorPathOptions, polylinePathOptions]);

	useEffect(() => {
		if (polylineRef.current && decoratorRef.current) {
			polylineRef.current.setLatLngs(positions);
			decoratorRef.current.setPaths([polylineRef.current]);
		}
	}, [positions]);

	return null;
};

export default PolylineWithArrows;
