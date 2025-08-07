import React from "react";
import { useSelector } from "react-redux";
import { MapContainer, TileLayer, Polyline } from "react-leaflet";

import styles from "./Map.module.css";
import "leaflet/dist/leaflet.css";
import { osm, visicom } from "../../data";

export default function MapOSM({ polygonVisible = false }) {
	const { coordinates } = useSelector((state) => state.mapReducer);
	const purpleOptions = { color: "purple" };
	return (
		<section className={styles.wrapper}>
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
				<Polyline pathOptions={purpleOptions} positions={osm} />
				<Polyline pathOptions={{ color: "blue" }} positions={visicom} />
			</MapContainer>
		</section>
	);
}
