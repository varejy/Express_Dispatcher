import React, { FC } from "react";
import { Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Row, theme } from "uikit";
import { Primary, Green } from "../TextMods";
import { OrderFormProps } from "../../types/FormProps";

const Car: FC<OrderFormProps> = ({ form }) => {
	const { t } = useTranslation();

	return (
		<Row
			style={{
				backgroundColor: `${theme.colors.success}26`,
				minHeight: "35px",
				paddingInline: "12px",
			}}
			align="center"
			gaps="14px*"
		>
			<Primary>
				{`${t([`order_page.order_form.car`, "Машина"])}:`}
			</Primary>
			<Green style={{ fontWeight: 600 }}>
				<Controller
					name="car"
					control={form.control}
					render={(args) => args.field.value as any}
				/>
			</Green>
		</Row>
	);
};

export default Car;
