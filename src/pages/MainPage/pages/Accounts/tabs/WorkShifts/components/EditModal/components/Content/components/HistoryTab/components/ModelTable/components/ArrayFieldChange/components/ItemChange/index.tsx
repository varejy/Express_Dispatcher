import React, { FC } from "react";
import { useTranslation } from "react-i18next";
import { theme } from "uikit";

const ItemChange: FC<ItemChange.Props> = ({ fieldName, previous, actual }) => {
	const [t] = useTranslation();

	return (
		<div>
			{t("changed")}{" "}
			<span
				style={{
					color: theme.colors.accent,
				}}
			>
				{fieldName}{" "}
			</span>
			с <b>{previous}</b> на <b>{actual}</b>
		</div>
	);
};

declare namespace ItemChange {
	interface Props {
		fieldName: string;
		previous: string;
		actual: string;
	}
}

export default ItemChange;
