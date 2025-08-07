import React, { FC, useMemo } from "react";
import { Trans, useTranslation } from "react-i18next";
import { History } from "../../../../../../../../../../../../redux/services/Order/getHistory";
import { mark } from "../../ActionDescription";
import getArrayChanges from "../../../../../../../../../../../../utils/getArrayChanges";

interface Props {
	change: History.Change & History.Field.PassengerCustomerChange;
}

function getName<T>(
	passengerCustomer: History.Field.PassengerCustomer,
	fallback?: T,
) {
	return (
		[
			passengerCustomer.customer.surname,
			passengerCustomer.customer.name,
			passengerCustomer.customer.fatherName,
		]
			.filter((name) => !!name)
			.join(" ") || fallback
	);
}

const CustomerDiff: FC<Props> = ({ change }) => {
	const { t } = useTranslation();

	const pointDiff = getArrayChanges(change.previous, change.actual, {
		useChanged: true,
	});

	const unnamed = useMemo(() => t(`unnamed`), [t]);

	return (
		<>
			{pointDiff.removedItems.map((customer, i) => {
				const name = getName(customer, unnamed);

				return (
					<div key={i}>
						<Trans
							i18nKey={`change_history.orders.fields.customer`}
							context="remove"
							values={{ value: name }}
							components={{ mark }}
						/>
					</div>
				);
			})}

			{pointDiff.changedItemIndexes.map((index, i) => {
				const prevName = getName(change.previous[index], unnamed);
				const actualName = getName(change.actual[index], unnamed);

				return (
					<div key={i}>
						<Trans
							i18nKey={`change_history.orders.fields.customer`}
							context="change"
							values={{
								prev: prevName,
								new: actualName,
							}}
							components={{ mark }}
						/>
					</div>
				);
			})}

			{pointDiff.addedItems.map((customer, i) => {
				const name = getName(customer, unnamed);

				return (
					<div key={i}>
						<Trans
							i18nKey={`change_history.orders.fields.customer`}
							context="add"
							values={{ value: name }}
							components={{ mark }}
						/>
					</div>
				);
			})}
		</>
	);
};

export default CustomerDiff;
