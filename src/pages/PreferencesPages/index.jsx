import React from "react";
import { Link, withRouter } from "react-router-dom";
import { useInternal } from "uikit";
import s from "./index.module.css";
import NavInfo from "./components/NavInfo/NavInfo";
import ScreenDirectory from "./components/ScreenDirectory/ScreenDirectory";
import linksConstants from "../../redux/constants/links.constants";

function DirectoryPages(props) {
	console.log("props:", props);
	const [stringPage] = useInternal(props.match.params.pageName);

	return (
		<div className={s.containerDirectory}>
			<div className={s.subHeader}>
				<Link
					className={s.linkMain}
					to={linksConstants.index}
					activeClassName={s.activeLink}
				>
					Главная
				</Link>
				<p className={s.sign}>/</p>
				<Link
					className={s.linkDirectory}
					to={linksConstants.preferences.index}
					activeClassName={s.activeLink}
				>
					Справочники
				</Link>
			</div>

			<main className={s.main}>
				<NavInfo currentUrl={props.match.url} />
				{/* <TestPolygons /> */}
				<ScreenDirectory stringPage={stringPage} />
			</main>
		</div>
	);
}

export default withRouter(DirectoryPages);
