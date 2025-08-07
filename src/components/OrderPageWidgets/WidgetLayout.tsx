import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Tab } from "semantic-ui-react";
import { SVGgeneral } from "../../utils/generalSprite";
import styles from "./WidgetLayout.module.css";

import WidgetRouter from "./WidgetRouter";
import orderPage from "../../redux/reducers/OrdersPage";

const TabItem = ({ onClick, active, label, onClose }) => (
	<div
		role="button"
		tabIndex={-3}
		onClick={onClick}
		className={`${styles.tab} ${active ? styles.active : ""}`}
	>
		<SVGgeneral className={styles.dragIcon} id="drag_icon" />
		{label}
		<div
			tabIndex={-3}
			role="button"
			onClick={(e) => {
				onClose();
				e.stopPropagation();
			}}
		>
			<SVGgeneral className={styles.closeIcon} id="cancelbuttonicon" />
		</div>
	</div>
);

const getActualTabs = ({
	activeNavCalculation,
	tabs,
	setActiveNav,
	activeNav,
	dispatch,
}) =>
	tabs
		.filter((item) => item.visible)
		.map((item, i) => ({
			menuItem: (e, props) => (
				<TabItem
					onClick={() => setActiveNav(props.index)}
					label={item.label}
					active={props.active}
					onClose={() => {
						if (activeNav === i) {
							setActiveNav(
								activeNavCalculation(
									activeNav,
									tabs.filter((item) => item.visible).length,
								),
							);
						}
						dispatch(
							orderPage.actions.setModalVisible({
								type: item.type,
								visible: false,
							}),
						);
					}}
				/>
			),
			render: () => <WidgetRouter {...item} />,
		}));

function WidgetLayout({ tabs }) {
	const dispatch = useDispatch();
	const [activeNav, setActiveNav] = useState<string | number | undefined>(1);
	const activeNavCalculation = (index, length) => {
		if (index === 0) return index;
		return length !== 1 ? index - 1 : index;
	};

	const [navTabs, setNavTabs] = useState(
		getActualTabs({
			tabs,
			activeNavCalculation,
			dispatch,
			activeNav,
			setActiveNav,
		}),
	);

	useEffect(() => {
		setNavTabs(
			getActualTabs({
				tabs,
				activeNavCalculation,
				dispatch,
				activeNav,
				setActiveNav,
			}),
		);
	}, [tabs]);

	return (
		<div className={styles.map}>
			<Tab
				className={styles.tabs}
				activeIndex={activeNav}
				onTabChange={(e, { activeIndex }) => setActiveNav(activeIndex)}
				panes={navTabs.map((item, i) => item)}
			/>
		</div>
	);
}

export default WidgetLayout;
