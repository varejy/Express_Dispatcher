/* eslint-disable no-shadow */

import { NavLink } from "react-router-dom";
import React from "react";
import classNames from "classnames";
import linksConstants from "../../../../redux/constants/links.constants";
import s from "./NavInfo.module.css";
import { SVGgeneral } from "../../../../utils/generalSprite";

export default function NavInfo(props) {
	const arrNavItem = [
		{
			id: "settingsCarModelsAndBrands",
			name: "Марки и модели",
			background: "settingsCarModelsAndBrands",
			linkPath: linksConstants.preferences.carSettings,
			isActive: false,
		},
		{
			id: "carClasses",
			name: "Классы авто",
			background: "carClass",
			linkPath: linksConstants.preferences.carClass,
			isActive: false,
		},
		{
			id: "carTypes",
			name: "Типы транспорта",
			background: "carType",
			linkPath: linksConstants.preferences.carTypes,
			isActive: false,
		},
		{
			id: "colors",
			name: "Цвета",
			background: "colors",
			linkPath: linksConstants.preferences.colors,
			isActive: false,
		},
		{
			id: "objects",
			name: "Объекты",
			background: "object",
			linkPath: linksConstants.preferences.objects,
			isActive: false,
		},
		{
			id: "sectors",
			name: "Сектора",
			background: "map",
			linkPath: linksConstants.preferences.sectors,
			isActive: false,
		},
		{
			id: "parkings",
			name: "Стоянки",
			background: "parking",
			linkPath: linksConstants.preferences.parkings,
			isActive: false,
		},
		{
			id: "priceZones",
			name: "Ценовые зоны",
			background: "priceZone",
			linkPath: linksConstants.preferences.pricesZone,
			isActive: false,
		},
		{
			id: "services",
			name: "Услуги",
			background: "services",
			linkPath: linksConstants.preferences.carServices,
			isActive: false,
		},
	];

	const linkPathArr = arrNavItem.map((item) => item.linkPath);

	return (
		<div className={s.nav}>
			<div className={s.wrapperUl}>
				<div className={s.listInfo}>
					{arrNavItem.map((item, index) => (
						<NavLink
							to={item.linkPath}
							key={item.id}
							className={classNames(
								s.liItem,
								props.currentUrl === item.linkPath && s.active,
								linkPathArr.findIndex(
									(item) => item === props.currentUrl,
								) === -1 &&
									index === 0 &&
									s.active,
							)}
						>
							{/* <SVGgeneral className={s.icons} id={item.background} /> */}
							<SVGgeneral
								className={classNames(
									s.icons,
									props.currentUrl === item.linkPath &&
										s.iconActive,
									linkPathArr.findIndex(
										(item) => item === props.currentUrl,
									) === -1 &&
										index === 0 &&
										s.iconActive,
								)}
								id={item.background}
							/>
							<div className={s.name}>{item.name}</div>
						</NavLink>
					))}
				</div>
			</div>
		</div>
	);
}
