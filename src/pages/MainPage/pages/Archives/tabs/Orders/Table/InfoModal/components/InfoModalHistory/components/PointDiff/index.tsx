import React, { FC } from "react";
import { Trans } from "react-i18next";
import { History } from "../../../../../../../../../../../../redux/services/Order/getHistory";
import { mark } from "../../ActionDescription";
import getArrayChanges from "../../../../../../../../../../../../utils/getArrayChanges";
import { stringifyPoint } from "../../../../../../../../../../../../redux/constants/OrdersPage/order";

interface Props {
	change: History.Change & History.Field.PointChange;
}

const PointDiff: FC<Props> = ({ change }) => {
	const pointDiff = getArrayChanges(change.previous, change.actual, {
		useChanged: true,
	});

	return (
		<>
			{pointDiff.removedItems.map((point, i) => {
				const address = stringifyPoint(point, "full");

				return (
					<div key={i}>
						<Trans
							i18nKey={`change_history.orders.fields.point`}
							context="remove"
							values={{ value: address }}
							components={{ mark }}
						/>
					</div>
				);
			})}

			{pointDiff.changedItemIndexes.map((index, i) => {
				const prevAddress = stringifyPoint(
					change.previous[index],
					"full",
				);
				const actualAddress = stringifyPoint(
					change.actual[index],
					"full",
				);

				return (
					<div key={i}>
						<Trans
							i18nKey={`change_history.orders.fields.point`}
							context="change"
							values={{
								prev: prevAddress,
								new: actualAddress,
							}}
							components={{ mark }}
						/>
					</div>
				);
			})}

			{pointDiff.addedItems.map((point, i) => {
				const address = stringifyPoint(point, "full");

				return (
					<div key={i}>
						<Trans
							i18nKey={`change_history.orders.fields.point`}
							context="add"
							values={{ value: address }}
							components={{ mark }}
						/>
					</div>
				);
			})}
		</>
	);
};

export default PointDiff;
