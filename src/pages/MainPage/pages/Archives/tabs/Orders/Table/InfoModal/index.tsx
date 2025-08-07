import React, { FC, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button, Column, Row } from "uikit";
import Order from "../../../../../../../../types/Order";
import BaseModal from "../../../../../../../../components/InputModals/BaseModal";
import OrderForm from "../../../../../Orders/components/OrderModal/OrderForm";
import {
	Tab,
	TabState,
} from "../../../../../Orders/components/OrderModal/types/Tab";
import { validateOrderForm } from "../../../../../../../../utils/validateOrderForm";
import { useTypedSelector } from "../../../../../../../../redux/store";
import InfoModalMap from "./components/Map";
import InfoModalTabs from "./InfoModalTabs";

interface Props {
	order: Order;
	onClose: () => void;
}

const InfoModal: FC<Props> = ({ order, onClose }) => {
	const { t } = useTranslation();
	const [activePoint, setActivePoint] = useState(-1);

	const { defaultCity } = useTypedSelector((state) => state.mapReducer);
	const { services } = useTypedSelector(
		(state) => state.preferencesReducer.services,
	);
	const { classes } = useTypedSelector(
		(state) => state.preferencesReducer.classesReducer,
	);

	const points = useMemo(
		() => order.additionalParameters.points || [],
		[order.additionalParameters.points],
	);

	const [tabState, setTabState] = useState<TabState>({
		customerId: null,

		defaultCity,
		// defaultCity:  taxiService?.settlement
		// 	? {
		// 			value: taxiService?.settlement.ru,
		// 			settlement: taxiService?.settlement.ru,
		// 			coordinates: taxiService?.settlementPoint,
		// 	  }
		// : defaultCity,

		services: [],
		classes: [],
		popularAddresses: [],
		additionalNumbers: Math.max(
			1,
			order.additionalParameters.additionalPhones.length || 0,
		),
		modals: {
			time: false,
			classes: false,
			services: false,
		},
	});

	const tab = useMemo<Tab>(() => {
		const form = order.additionalParameters;

		return {
			uid: 0,
			id: form.id,
			data: {
				color: "red",
				label: "label",
				number: 42,
				type: "type",
			},

			form,
			validator: validateOrderForm(form),

			state: tabState,
			setState: setTabState,
		};
	}, [order.additionalParameters, tabState]);

	useEffect(() => {
		tab.setState({
			...tab.state,

			services: services
				.filter((service) =>
					service.serviceToTaxiServices.some(
						(item) =>
							item.taxiService.id === tab.form.taxiServiceId,
					),
				)
				.map((item) => ({
					...item,
					name: item.name.ru,
				})),

			classes: classes
				.filter((service) =>
					service.taxiServiceToCarClasses.some(
						(item) =>
							item.taxiService.id === tab.form.taxiServiceId,
					),
				)
				.map((item) => ({
					...item,
					name: item.name.ru,
				})),
		});
	}, [services, classes, order.additionalParameters.taxiServiceId, tab]);

	return (
		<BaseModal
			dimmer
			draggable={false}
			style={{
				width: "95%",
				height: "95%",
			}}
			title={t(`Информация о заказе`) ?? `Order information`}
			onClose={onClose}
		>
			{useMemo(
				() => (
					<Column
						maxedWidth
						maxedHeight
						style={{
							backgroundColor: "white",
							borderRadius: "0 0 10px 10px",
							overflow: "hidden",
						}}
					>
						<Row
							maxedWidth
							maxedHeight
							sizes="60% 40%"
							style={{ overflow: "hidden" }}
						>
							<OrderForm
								activePoint={activePoint}
								onChangeActivePoint={setActivePoint}
								onRowClick={setActivePoint}
								disabled
								tab={tab}
								tableData={points}
							/>

							<InfoModalTabs
								activePoint={activePoint}
								order={order}
							/>
						</Row>

						<Row
							justify="end"
							align="center"
							gaps="10px*"
							style={{
								paddingInline: "10px",
								paddingBlock: "10px",
								overflow: "hidden",
							}}
						>
							<Button.Button
								variant="secondary"
								text={t(`close`) || "Close"}
								onClick={onClose}
							/>
						</Row>
					</Column>
				),
				[activePoint, onClose, order, points, t, tab],
			)}
		</BaseModal>
	);
};

export default InfoModal;
