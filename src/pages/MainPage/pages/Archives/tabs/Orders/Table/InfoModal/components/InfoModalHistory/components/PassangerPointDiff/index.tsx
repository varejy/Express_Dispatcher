import React, { FC } from "react";
import { Trans } from "react-i18next";
import { Column } from "uikit";
import { History } from "../../../../../../../../../../../../redux/services/Order/getHistory";
import getArrayChanges from "../../../../../../../../../../../../utils/getArrayChanges";
import ChangedPassengers from "./components/ChangedPassengers";

interface Props {
	change: History.Change;
}

const PassengerPointDiff: FC<Props> = ({ change }) => {
	if (change.field !== "passenger.points")
		throw Error(
			`change.field must be \`passenger.points\`, got \`${change.field}\``,
		);

	const passengerDiff = getArrayChanges(change.previous, change.actual, {
		useChanged: true,
	});

	return (
		<Column>
			<ChangedPassengers
				passengers={passengerDiff.changedItemIndexes.map((index) => ({
					prev: change.previous[index],
					actual: change.actual[index],
				}))}
			/>
		</Column>
	);
};

export default PassengerPointDiff;
