import React, { useState } from "react";
import classNames from "classnames";
import { useDispatch, useSelector } from "react-redux";

import setSoftFonVisible from "../../redux/services/SoftFon/setSoftFonVisible";

import styles from "./index.module.css";
import { testData } from "../../redux/reducers/session";

function NotificationBar() {
	const dispatch = useDispatch();
	const { visible } = testData.softFon;
	const [activeNav, setActiveNav] = useState(null);
	const handleSetVisibleSoftFon = () => {
		dispatch(setSoftFonVisible(!visible));
		setActiveNav(activeNav !== "softFon" ? "softFon" : null);
	};
	return (
		<div className={styles.wrapper}>
			<div
				tabIndex={-1}
				role="button"
				onClick={() =>
					setActiveNav(
						activeNav !== "notifications" ? "notifications" : null,
					)
				}
				className={classNames(
					styles.nav,
					styles.notifications,
					activeNav === "notifications" && styles.notificationsActive,
				)}
			/>

			<div
				onClick={() =>
					setActiveNav(activeNav !== "cars" ? "cars" : null)
				}
				aria-hidden
				className={classNames(
					styles.nav,
					styles.cars,
					activeNav === "cars" && styles.carsActive,
				)}
			/>
			<div
				onClick={() =>
					setActiveNav(activeNav !== "drivers" ? "drivers" : null)
				}
				aria-hidden
				className={classNames(
					styles.nav,
					styles.drivers,
					activeNav === "drivers" && styles.driversActive,
				)}
			/>
			<div
				onClick={() => setActiveNav(activeNav !== "map" ? "map" : null)}
				aria-hidden
				className={classNames(
					styles.nav,
					styles.map,
					activeNav === "map" && styles.mapActive,
				)}
			/>
			<div
				onClick={() =>
					setActiveNav(activeNav !== "preview" ? "preview" : null)
				}
				aria-hidden
				className={classNames(
					styles.nav,
					styles.preview,
					activeNav === "preview" && styles.previewActive,
				)}
			/>
			<div
				tabIndex={-1}
				role="button"
				onClick={() =>
					setActiveNav(activeNav !== "chat" ? "chat" : null)
				}
				className={classNames(
					styles.nav,
					styles.chat,
					activeNav === "chat" && styles.chatActive,
				)}
			/>
			<div
				onClick={handleSetVisibleSoftFon}
				aria-hidden
				className={classNames(
					styles.nav,
					styles.softFon,
					activeNav === "softFon" && styles.softFonActive,
				)}
			/>
		</div>
	);
}

export default NotificationBar;
