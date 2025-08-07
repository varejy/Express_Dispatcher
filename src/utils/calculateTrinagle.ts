import { LatLngTuple } from "leaflet";
import Triangle from "../types/Triangle";

function calculateTriangle(center: LatLngTuple, radius: number): Triangle {
	const triangle: LatLngTuple[] = [];

	for (let angle = 0; angle < 2 * Math.PI; angle += (2 / 3) * Math.PI) {
		triangle.push([
			center[0] + Math.cos(angle) * radius,
			center[1] + Math.sin(angle) * radius,
		]);
	}

	return triangle as Triangle;
}

export default calculateTriangle;
