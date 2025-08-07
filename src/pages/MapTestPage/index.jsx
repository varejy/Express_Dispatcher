/* eslint-disable no-unused-expressions */
import React, { useEffect, useState } from "react";
import classNames from "classnames";

import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import TabPanel from "@mui/lab/TabPanel";

import { useDispatch, useSelector } from "react-redux";
import Map from "../../components/Map/Map";
import DescriptionCreator from "../../components/DescriptionCreator/DescriptionCreator";

import styles from "./index.module.css";
import Points from "../../components/Points/Points";
import index from "../../redux/services/Map/polygons";
import addPolygon from "../../redux/actions/Map/addPolygon";
import { testData } from "../../redux/reducers/session";

function MapTestPage() {
	const [value, setValue] = useState("0");
	const dispatch = useDispatch();
	const { globalLang } = testData;
	const {
		polygons,
		distance,
		track = [],
	} = useSelector((state) => state.mapReducer);

	useEffect(() => {
		dispatch(index(globalLang));
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const handleChange = (event, newValue) => {
		setValue(newValue);
	};
	return (
		<section className={styles.main}>
			<TabContext value={value}>
				<Tabs value={value} onChange={handleChange}>
					<Tab label="Карта" value="0" />
					<Tab label="Полигоны" value="1" />
					<Tab label="Локальные Объекты" value="2" />
				</Tabs>
				<TabPanel value="0">
					<div className={styles.panel}>
						<Points />
						<div className={styles.mapWrapper}>
							<div className={styles.map}>
								<Map
									typePoints="start"
									minHeight
									minWidth
									coloredPolygonsNotVisible={false}
									propsPolygons={polygons}
								/>
								<DescriptionCreator
									values={[
										{
											key: "Длина маршрута, км:",
											value:
												distance !== 0
													? (distance / 1000).toFixed(
															3,
													  )
													: 0,
										},
										{
											key: "Длина маршрута вне полигонов, км:",
											value: +Math.floor(
												distance -
													track.reduce(
														(sum, item) =>
															sum + item.distance,
														0,
													),
											).toFixed(3),
										},
										...track.map((item) => ({
											key: `Полигон (${item.title})`,
											value: (
												item.distance / 1000
											).toFixed(3),
										})),
									]}
								/>
							</div>
						</div>
					</div>
				</TabPanel>
				<TabPanel value="1" classes={{ root: styles.tabPanelFullSize }}>
					<div
						className={classNames(styles.panel, styles.polygonTab)}
					>
						<Map
							polygonVisible
							onePoint
							polygonFunctional
							propsPolygons={polygons}
							setPolygon={(args) => {
								dispatch(
									addPolygon({
										title: "",
										vertices: args.map(({ lat, lng }) => ({
											lat,
											lng,
										})),
									}),
								);
							}}
						/>
					</div>
				</TabPanel>
			</TabContext>
		</section>
	);
}

export default MapTestPage;
