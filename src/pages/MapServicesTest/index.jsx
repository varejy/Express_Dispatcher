/* eslint-disable no-unused-expressions */
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import TabPanel from "@mui/lab/TabPanel";

import styles from "./index.module.css";
import MapOSM from "./components/MapOSM/MapOSM";
import Map from "./components/Map/Map";
import getTrack from "../../redux/services/Map/getTrack";
import MapGoogle from "./components/MapGoogle/MapGoogle";

function MapServicesTest(props) {
	const [value, setValue] = useState("0");

	const dispatch = useDispatch();

	const handleChange = (event, newValue) => {
		setValue(newValue);
	};

	useEffect(() => {
		dispatch(getTrack());
	}, []);

	return (
		<section className={styles.main}>
			<TabContext value={value}>
				<Tabs value={value} onChange={handleChange}>
					<Tab label="Карта" value="0" />
					<Tab label="Полигоны" value="1" />
				</Tabs>
				<TabPanel value="0">
					<div className={styles.panel}>
						{/* <Points /> */}
						<div className={styles.mapWrapper}>
							Google
							<MapGoogle />
						</div>
						<div className={styles.mapWrapper}>
							OSM
							<MapOSM />
						</div>
						<div className={styles.mapWrapper}>
							Visicom
							<Map />
						</div>
					</div>
				</TabPanel>
				<TabPanel value="1">
					<div className={styles.panel}>
						<Map polygonVisible />
					</div>
				</TabPanel>
			</TabContext>
		</section>
	);
}

export default MapServicesTest;
