import React, { useState } from "react";
import { useSelector } from "react-redux";

import {
	MapContainer,
	TileLayer,
	Polygon,
	Tooltip,
	Polyline,
} from "react-leaflet";

import styles from "./Map.module.css";
import "leaflet/dist/leaflet.css";

const polygon = [
	[50.450001, 30.523333],
	[50.460001, 30.593333],
	[50.470001, 30.473333],
];
export default function MapOSM({ polygonVisible = false }) {
	const { coordinates } = useSelector((state) => state.mapReducer);
	const [polygons, setPolygons] = useState([polygon]);
	const [activePolygons, setActivePolygons] = useState(polygonVisible);

	const handleChangePolygonsVisible = () => {
		setActivePolygons(!activePolygons);
	};
	const purpleOptions = { color: "purple" };
	return (
		<section className={styles.wrapper}>
			<button
				type="button"
				className={styles.polygonsVisibleBtn}
				onClick={() => handleChangePolygonsVisible()}
			>
				Полигоны
			</button>
			<MapContainer
				style={{
					height: "550px",
					width: "444px",
					position: "relative",
					top: "0px",
					left: "0px",
				}}
				center={[50.455002, 30.511284]}
				zoom={9}
			>
				<TileLayer
					url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
					maxZoom={19}
				/>
				<Polyline pathOptions={purpleOptions} positions={coordinates} />
				{activePolygons &&
					polygons.map((polygon) => (
						// eslint-disable-next-line react/jsx-key
						<Polygon
							pathOptions={purpleOptions}
							positions={polygon}
						>
							<Tooltip sticky>Tooltip for Marker</Tooltip>
						</Polygon>
					))}
			</MapContainer>
		</section>
	);
}
