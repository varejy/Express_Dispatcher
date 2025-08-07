import React, { FC } from "react";
import { Row } from "uikit";
import { useTranslation } from "react-i18next";
import ToggleBadge from "../../ToggleBadge";

export interface DisplayBadges {
	route: boolean;
	track: boolean;
	sectors: boolean;
	parking: boolean;
	priceZones: boolean;
}

interface Props {
	value: DisplayBadges;
	onChange: (value: DisplayBadges) => void;
}

const InfoModalMapBadges: FC<Props> = ({ value, onChange }) => {
	const { t } = useTranslation();

	return (
		<Row gaps="10px*">
			<ToggleBadge
				icon="route"
				tooltip={
					t("mainPage.archives.orders.modal.map.badges.route") ||
					`Route`
				}
				value={value.route}
				onChange={(route) =>
					onChange({
						...value,
						route,
					})
				}
			/>
			<ToggleBadge
				icon="route"
				tooltip={
					t("mainPage.archives.orders.modal.map.badges.track") ||
					`Track`
				}
				value={value.track}
				onChange={(track) =>
					onChange({
						...value,
						track,
					})
				}
			/>
			<ToggleBadge
				icon="map"
				tooltip={
					t("mainPage.archives.orders.modal.map.badges.sectors") ||
					`Sectors`
				}
				value={value.sectors}
				onChange={(sectors) =>
					onChange({
						...value,
						sectors,
					})
				}
			/>
			<ToggleBadge
				icon="parking"
				tooltip={
					t("mainPage.archives.orders.modal.map.badges.parking") ||
					`Parking`
				}
				value={value.parking}
				onChange={(parking) =>
					onChange({
						...value,
						parking,
					})
				}
			/>
			<ToggleBadge
				icon="price"
				tooltip={
					t("mainPage.archives.orders.modal.map.badges.priceZones") ||
					`Price zones`
				}
				value={value.priceZones}
				onChange={(priceZones) =>
					onChange({
						...value,
						priceZones,
					})
				}
			/>
		</Row>
	);
};

export default InfoModalMapBadges;
