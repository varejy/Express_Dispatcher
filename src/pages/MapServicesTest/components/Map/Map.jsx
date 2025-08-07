import React from "react";
import { useSelector } from "react-redux";
import { MapContainer, TileLayer, Polyline } from "react-leaflet";

import styles from "./Map.module.css";
import "leaflet/dist/leaflet.css";
import { osm, visicom } from "../../data";

export default function Map({ polygonVisible = false }) {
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
					url="https://tms2.visicom.ua/2.0.0/planet3/base/{z}/{x}/{y}.png"
					subdomains="123"
					maxZoom={19}
					tms
				/>
				<Polyline pathOptions={purpleOptions} positions={osm} />
				<Polyline pathOptions={{ color: "blue" }} positions={visicom} />
			</MapContainer>
		</section>
	);
}
