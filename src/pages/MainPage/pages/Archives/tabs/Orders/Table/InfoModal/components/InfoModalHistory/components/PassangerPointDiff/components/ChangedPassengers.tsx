import React, { FC } from "react";
import { History } from "../../../../../../../../../../../../../redux/services/Order/getHistory";
import getArrayChanges from "../../../../../../../../../../../../../utils/getArrayChanges";
import PassengerPointDiff from "./PassengerPointDiff";

interface Props {
	passengers: {
		prev: History.Field.PassengerPoint;
		actual: History.Field.PassengerPoint;
	}[];
}

const ChangedPassengers: FC<Props> = ({ passengers }) => (
	<>
		{passengers.map((passenger, passengerIndex) => {
			const pointDiff = getArrayChanges(
				passenger.prev.passengerPoints,
				passenger.actual.passengerPoints,
				{
					useChanged: true,
				},
			);

			return (
				<PassengerPointDiff
					key={passengerIndex}
					passengerName={`#${passengerIndex + 1}`}
					passenger={passenger}
					pointDiff={pointDiff}
				/>
			);
		})}
	</>
);

export default ChangedPassengers;
