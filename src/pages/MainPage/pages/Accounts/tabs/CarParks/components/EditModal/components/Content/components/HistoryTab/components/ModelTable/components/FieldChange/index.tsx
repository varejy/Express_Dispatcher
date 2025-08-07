import React, { FC } from "react";
import { useTranslation } from "react-i18next";
import { theme } from "uikit";

const FieldChange: FC<FieldChange.Props> = ({
	fieldName,
	previous,
	actual,
}) => {
	const [t] = useTranslation();

	let action = "";

	if (previous && actual) action = t("field_changed");
	else if (!previous && actual) action = t("field_set");
	else if (previous && !actual) action = t("field_removed");

	return (
		<div>
			{action}{" "}
			<span
				style={{
					color: theme.colors.accent,
				}}
			>
				{fieldName}{" "}
			</span>
			{previous ? (
				<>
					{"с "}
					{actual ? "" : "значением "}
					<b>{previous}</b>{" "}
				</>
			) : (
				""
			)}
			{actual ? (
				<>
					на <b>{actual}</b>
				</>
			) : (
				""
			)}
		</div>
	);
};

declare namespace FieldChange {
	interface Props {
		fieldName: string;
		previous?: string;
		actual?: string;
	}
}

export default FieldChange;
