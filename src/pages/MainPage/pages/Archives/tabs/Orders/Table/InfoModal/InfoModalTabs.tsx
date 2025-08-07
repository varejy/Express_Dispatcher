import React, { FC, useEffect, useMemo, useState } from "react";
import { Column, Option, Tabs } from "uikit";
import { useTranslation } from "react-i18next";
import Order from "../../../../../../../../types/Order";
import InfoModalMap from "./components/Map";
import InfoModalHistory from "./components/InfoModalHistory";
import getOrderHistory, {
	History,
} from "../../../../../../../../redux/services/Order/getHistory";
import { useTypedDispatch } from "../../../../../../../../redux/store";

type Tab = "map" | "history" | "events" | "audioRecords";
const OPTIONS: Option<Tab>[] = [
	{
		key: "map",
		label: "mainPage.archives.orders.modal.tabs.map",
		value: "map",
	},
	{
		key: "history",
		label: "mainPage.archives.orders.modal.tabs.history",
		value: "history",
	},
	{
		key: "events",
		label: "mainPage.archives.orders.modal.tabs.events",
		value: "events",
	},
	{
		key: "audioRecords",
		label: "mainPage.archives.orders.modal.tabs.audioRecords",
		value: "audioRecords",
	},
];

interface Props {
	activePoint: number;
	order: Order;
}

const InfoModalTabs: FC<Props> = ({ activePoint, order }) => {
	const { t } = useTranslation();
	const dispatch = useTypedDispatch();
	const [selected, setSelected] = useState<React.Key>("map");
	const [history, setHistory] = useState<History[]>([]);

	const options = useMemo(
		() =>
			OPTIONS.map((o) => ({
				...o,
				label: t(o.label),
			})),
		[t],
	);

	useEffect(() => {
		dispatch(getOrderHistory(order.id, setHistory));
	}, [dispatch, order.id]);

	const content = useMemo(() => {
		switch (selected) {
			// eslint-disable-next-line default-case-last
			default:
			case "map":
				return <InfoModalMap activePoint={activePoint} order={order} />;

			case "history":
				return <InfoModalHistory history={history} />;

			case "events":
				return <></>;

			case "audioRecords":
				return <></>;
		}
	}, [activePoint, history, order, selected]);

	return (
		<Column sizes="auto! 1fr" style={{ overflow: "hidden" }}>
			<Tabs
				value={selected}
				onChange={(value) => {
					setSelected(value);
				}}
				options={options}
				variant="panels"
			/>

			{content}
		</Column>
	);
};

export default InfoModalTabs;
