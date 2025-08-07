import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import classNames from "classnames";

import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";

import Draggable from "react-draggable";

import KeyBoardPage from "./components/KeyBoardPage/KeyBoardPage";

import setSoftFonVisible from "../../redux/services/SoftFon/setSoftFonVisible";
import setSoftFonSize from "../../redux/services/SoftFon/setSoftFonSize";

import styles from "./SoftFon.module.css";
import { testData } from "../../redux/reducers/session";

function SoftFon() {
	const {
		account: { userName, theme, id },
		softFon: { visible, sizeIsBig },
	} = testData;
	const dispatch = useDispatch();
	const [value, setValueTabs] = useState("1");

	const handleSetSize = () => {
		dispatch(setSoftFonSize(!sizeIsBig));
	};

	const handleSetVisibleSoftFon = () => {
		dispatch(setSoftFonVisible(!visible));
	};

	const handleChangeTab = (event, newValue) => {
		setValueTabs(newValue);
	};
	return visible ? (
		<Draggable handle="#dragButton">
			<div className={styles.wrapper}>
				<div
					style={{
						background: theme.headerBgColor,
					}}
					className={classNames(
						styles.header,
						styles.displayFlexSpaceB,
					)}
				>
					<div className={styles.dropButton} id="dragButton" />
					<span
						className={classNames(
							styles.displayFlexSpaceB,
							styles.headerContent,
						)}
					>
						<div
							className={styles.title}
						>{`${id}  ${userName}`}</div>
						<div
							aria-hidden
							onClick={() => handleSetSize(!sizeIsBig)}
							className={classNames(
								!sizeIsBig
									? styles.activeButton
									: styles.inactiveButton,
								styles.button,
							)}
						/>
					</span>
					<div
						aria-hidden
						onClick={handleSetVisibleSoftFon}
						className={classNames(
							styles.closeButton,
							styles.button,
						)}
					/>
				</div>
				<div className={styles.content}>
					<TabContext value={value}>
						<TabPanel value="1" className={styles.page}>
							<KeyBoardPage />
						</TabPanel>
						<TabPanel value="2" className={styles.page}>
							Item Two
						</TabPanel>
						<TabPanel value="3" className={styles.page}>
							Item Three
						</TabPanel>
					</TabContext>
				</div>
				<div
					className={styles.footer}
					style={{
						background: theme.headerBgColor,
					}}
				>
					<TabContext value={value}>
						<div className={styles.tabs}>
							<TabList
								className={styles.tabs}
								onChange={handleChangeTab}
							>
								<Tab
									className={styles.tab}
									label="Набор"
									value="1"
								/>
								<Tab
									className={styles.tab}
									label="Последние"
									value="2"
								/>
								<Tab
									className={styles.tab}
									label="Контакты"
									value="3"
								/>
							</TabList>
						</div>
					</TabContext>
				</div>
			</div>
		</Draggable>
	) : (
		// eslint-disable-next-line react/jsx-no-useless-fragment
		<></>
	);
}

export default SoftFon;
