import React, { useCallback, FC, useMemo } from "react";
import { Trans, useTranslation } from "react-i18next";
import { Column, Row, theme } from "uikit";
import styled from "styled-components";
import { History } from "../../../../../../../../../../redux/services/Order/getHistory";
import { useTypedSelector } from "../../../../../../../../../../redux/store";
import { Language } from "../../../../../../../../../../assets/languages/langs";
import intlDateTimeFormat from "../../../../../../../../../../constants/intlDateTimeFormat";
import PointDiff from "./components/PointDiff";
import CustomerDiff from "./components/CustomerDiff";
import Marker from "./components/Marker";

const StyledAction = styled(Column)`
	padding-inline: 10px;
	padding-block: 5px;
	background-color: ${theme.colors.background_color};

	& * {
		white-space: pre-wrap;
	}

	& .mark {
		color: ${theme.colors.accent};
		background-color: transparent;

		font-weight: 400;
		padding: 0;
	}
`;

export const mark = <mark className="mark" />;

function useDescribeChanges(language: Language = "ru") {
	const { t } = useTranslation();

	return useCallback(
		// eslint-disable-next-line arrow-body-style
		(entry: History) => {
			return entry.changes
				.map((change) => {
					switch (change.field) {
						case "type":
							return (
								<Trans
									i18nKey={`change_history.orders.fields.${change.field}`}
									context={change.previous ? "change" : "set"}
									values={{
										prev: change.previous,
										new: change.actual,
									}}
									components={{ mark }}
								/>
							);

						case "status":
							return (
								<Trans
									i18nKey={`change_history.orders.fields.${change.field}`}
									context={change.previous ? "change" : "set"}
									values={{
										prev: change.previous,
										new: change.actual,
									}}
									components={{ mark }}
								/>
							);

						case "orderNote":
							return (
								<Trans
									i18nKey={`change_history.orders.fields.${change.field}`}
									context={change.previous ? "change" : "set"}
									values={{
										prev: change.previous,
										new: change.actual,
									}}
									components={{ mark }}
								/>
							);

						case "orderNumber":
							return (
								<Trans
									i18nKey={`change_history.orders.fields.${change.field}`}
									context={change.previous ? "change" : "set"}
									values={{
										prev: change.previous,
										new: change.actual,
									}}
									components={{ mark }}
								/>
							);

						case "orderDate":
							return (
								<Trans
									i18nKey={`change_history.orders.fields.${change.field}`}
									context={change.previous ? "change" : "set"}
									values={{
										prev: new Date(
											change.previous,
										).toLocaleString(
											language,
											intlDateTimeFormat,
										),
										new: new Date(
											change.actual,
										).toLocaleString(
											language,
											intlDateTimeFormat,
										),
									}}
									components={{ mark }}
								/>
							);

						case "taxiService":
							return (
								<Trans
									i18nKey={`change_history.orders.fields.${change.field}`}
									context={change.previous ? "change" : "set"}
									values={{
										prev: change.previous?.[language],
										new: change.actual?.[language],
									}}
									components={{ mark }}
								/>
							);

						case "services": // doesn't seem to work
							return (
								<Trans
									i18nKey={`change_history.orders.fields.${change.field}`}
									context={change.previous ? "change" : "set"}
									values={{
										prev: change.previous.join(", "),
										new: change.actual.join(", "),
									}}
									components={{ mark }}
								/>
							);

						case "passenger.customers":
							return <CustomerDiff change={change} />;

						case "points":
							return <PointDiff change={change} />;

						case "passenger.points":
							return null;
						// return <PassengerPointDiff change={change} />;

						case "closedOrdersComments":
							return (
								<Trans
									i18nKey={`change_history.orders.fields.${change.field}`}
									context={change.previous ? "change" : "set"}
									values={{
										prev: change.previous,
										new: change.actual,
									}}
									components={{ mark }}
								/>
							);

						default:
							return t(`change_history.change.unknown`, {
								field: (change as any)?.field,
							});
					}
				})
				.filter(Boolean);
		},
		[language, t],
	);
}

interface Props {
	entry: History;
}

const ActionDescription: FC<Props> = ({ entry }) => {
	const { t } = useTranslation();
	const language = useTypedSelector((state) => state.language.current);
	const describeChanges = useDescribeChanges(language);

	const time = useMemo(
		() =>
			new Date(entry.timestamp).toLocaleString(
				language,
				intlDateTimeFormat,
			),
		[entry.timestamp, language],
	);

	const user = useMemo(
		() =>
			entry.user
				? [
						entry.user.lastName,
						entry.user.firstName,
						entry.user.fatherName,
				  ]
						.filter((s) => !!s)
						.join(", ")
				: t(`change_history.system`),
		[entry.user, t],
	);

	const action = useMemo(
		() => (
			<Trans
				i18nKey={`change_history.actions.${entry.action}`}
				context="past"
				values={{ user }}
				components={{ mark }}
			/>
		),
		[entry.action, user],
	);

	const changes = useMemo(
		() =>
			entry.changes.length === 0
				? null
				: describeChanges(entry).map((change, i) => (
						<Row key={i}>
							<Marker />
							<div>{change}</div>
						</Row>
				  )),
		[describeChanges, entry],
	);

	return (
		<StyledAction justify="space-between" gaps="5px*">
			<Row align="center">
				<b>{time}</b>
				{` - `}
				{action}
			</Row>

			{changes}
		</StyledAction>
	);
};

export default ActionDescription;
