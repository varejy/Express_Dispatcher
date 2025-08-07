import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import classNames from "classnames";

import {
	Header as SemanticHeader,
	Button,
	Popup,
	Grid,
} from "semantic-ui-react";

import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";

import { format } from "date-fns";

import styles from "./Header.module.css";
import setLang from "../../redux/actions/MainSettings/setLang";
import { testData } from "../../redux/reducers/session";
import Session from "../../redux/services/Session";
import { useTypedSelector } from "../../redux/store";

function Header() {
	const [date, setTime] = useState(new Date());

	useEffect(() => {
		const time = setInterval(() => setTime(new Date()), 1e3);

		return () => {
			clearInterval(time);
		};
	}, []);

	const dispatch = useDispatch();

	const {
		account: { theme, cityOfTaxiService },
		globalLang,
	} = testData;

	const user = useTypedSelector((state) => state.account.user);

	const handleSetLang = (lang) => {
		dispatch(setLang(lang));
	};

	return (
		<AppBar
			style={{
				background: theme.headerBgColor,
				position: "relative",
				boxShadow: "0 0",
				zIndex: 0,
			}}
		>
			<Toolbar className={styles.displayFlex}>
				<span className={styles.displayFlex}>
					<Link to="/">
						<div
							className={styles.logo}
							style={{
								width: "200px",
							}}
						/>
					</Link>
					<div className={styles.border}>
						<Typography
							className={styles.subTitle}
							variant="subtitle2"
						>
							{format(date, "dd MMMM yyyy")}
						</Typography>
						<Typography variant="subtitle1">
							{format(date, "kk:mm:ss")}
						</Typography>
					</div>
				</span>
				<span className={styles.displayFlex}>
					<div
						className={classNames(
							styles.user,
							styles.widthRightItems,
							styles.border,
						)}
					>
						<Typography
							className={styles.subTitle}
							variant="subtitle2"
						>
							Пользователь
						</Typography>
						<Typography variant="subtitle1">
							{user.person.name}
						</Typography>
					</div>
					<div
						className={classNames(
							styles.taxiService,
							styles.widthRightItems,
							styles.border,
						)}
					>
						<Typography
							className={styles.subTitle}
							variant="subtitle2"
						>
							Служба такси
						</Typography>
						<Typography variant="subtitle1">
							{cityOfTaxiService}
						</Typography>
					</div>
					<div
						className={classNames(
							styles.settingWrapper,
							styles.displayFlex,
							styles.border,
						)}
					>
						<Popup
							trigger={
								<div
									className={classNames(
										styles.lang,
										styles.settingsItem,
									)}
								>
									{globalLang.toUpperCase()}
								</div>
							}
							flowing
							hoverable
						>
							<Grid centered divided columns={3}>
								<Grid.Column textAlign="center">
									<SemanticHeader as="h4">
										Русский
									</SemanticHeader>
									<Button
										onClick={() => handleSetLang("ru")}
										disabled={globalLang === "ru"}
										size="small"
									>
										Выбрать
									</Button>
								</Grid.Column>
								<Grid.Column textAlign="center">
									<SemanticHeader as="h4">
										Українська
									</SemanticHeader>
									<Button
										onClick={() => handleSetLang("uk")}
										disabled={globalLang === "uk"}
										size="small"
									>
										Обрати
									</Button>
								</Grid.Column>
								<Grid.Column textAlign="center">
									<SemanticHeader as="h4">
										English
									</SemanticHeader>
									<Button
										onClick={() => handleSetLang("en")}
										disabled={globalLang === "en"}
										size="small"
									>
										Choose
									</Button>
								</Grid.Column>
							</Grid>
						</Popup>
						<div
							className={classNames(
								styles.settings,
								styles.settingsItem,
							)}
						/>
						<div
							className={classNames(
								styles.logout,
								styles.settingsItem,
							)}
							onClick={() => dispatch(Session.logout())}
						/>
					</div>
				</span>
			</Toolbar>
		</AppBar>
	);
}

export default Header;
