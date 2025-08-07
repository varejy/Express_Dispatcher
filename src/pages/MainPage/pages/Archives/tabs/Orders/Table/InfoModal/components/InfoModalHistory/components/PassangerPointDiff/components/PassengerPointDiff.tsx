import React, { FC } from "react";
import { LatLngLiteral } from "leaflet";
import { Trans } from "react-i18next";
import { Row } from "uikit";
import { History } from "../../../../../../../../../../../../../redux/services/Order/getHistory";
import { mark } from "../../../ActionDescription";

interface Props {
	passengerName: string;
	passenger: {
		prev: History.Field.PassengerPoint;
		actual: History.Field.PassengerPoint;
	};
	pointDiff: {
		changedItemIndexes: number[];
		addedItems: LatLngLiteral[];
		removedItems: LatLngLiteral[];
	};
}

const PassengerPointDiff: FC<Props> = ({
	passengerName,
	passenger,
	pointDiff,
}) => (
	<>
		{pointDiff.removedItems.map((point, i) => {
			const address = point;

			return (
				<Row key={i}>
					<Trans
						i18nKey={`change_history.orders.fields.passenger.points`}
						context="add"
						values={{
							name: passengerName,
							point: address,
						}}
						components={{ mark }}
					/>
				</Row>
			);
		})}

		{pointDiff.changedItemIndexes.map((index, i) => {
			const prevPoint = passenger.prev.passengerPoints[index];
			const actualPoint = passenger.actual.passengerPoints[index];

			const prevAddress = prevPoint;
			const actualAddress = actualPoint;

			return (
				<Row key={i}>
					<Trans
						i18nKey={`change_history.orders.fields.passenger.points`}
						context="change"
						values={{
							name: passengerName,
							prev: prevAddress,
							new: actualAddress,
						}}
						components={{ mark }}
					/>
				</Row>
			);
		})}

		{pointDiff.addedItems.map((point, i) => {
			const address = point;

			return (
				<Row key={i}>
					<Trans
						i18nKey={`change_history.orders.fields.passenger.points`}
						context="remove"
						values={{
							name: passengerName,
							point: address,
						}}
						components={{ mark }}
					/>
				</Row>
			);
		})}
	</>
);

export default PassengerPointDiff;
