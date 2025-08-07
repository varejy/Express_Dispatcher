import { LatLngTuple } from "leaflet";
import { Key } from "react";

export interface Polygon {
	id: Key;

	taxiServiceId?: number;

	name: string;
	position: number;
	vertices: LatLngTuple[];
	status: boolean;
}

export type PolygonList = Polygon[];

export type ReadyPolygon = Required<Polygon>;

export type ReadyPolygonList = ReadyPolygon[];
