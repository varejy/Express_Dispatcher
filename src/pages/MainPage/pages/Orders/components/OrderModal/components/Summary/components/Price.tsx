import React, { FC } from "react";
import { Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Row } from "uikit";
import Clickable from "./Clickable";
import { UseCreateFormReturn } from "../../../../../../../../../hooks/useCreateForm";
import { Schema } from "../../../../../../../../../redux/constants/OrdersPage/order";
import { Red, Green, Primary } from "../../TextMods";
import { EditIcon } from "../../../../../../../../../icons/edit";
import NumberInputModal from "../../../../../../../../../components/InputModals/NumberInputModal";

interface Props {
	disabled?: boolean;
	edit: boolean;
	setEdit: (edit: boolean) => void;
	form: UseCreateFormReturn<Schema>;
}

const Price: FC<Props> = ({ disabled, edit, setEdit, form }) => {
	const { t } = useTranslation();

	return (
		<Row align="end" gaps="6px*">
			<Primary>{`${t([
				`order_page.order_form.price`,
				"Цена",
			])}: `}</Primary>
			<Controller
				name="price"
				control={form.control}
				render={({ field }) => (
					<Red>{`${(field.value || 0).toFixed(2)} ${t([
						`uah`,
						"грн.",
					])}`}</Red>
				)}
			/>

			{!disabled && (
				<Clickable onClick={() => setEdit(true)}>
					<EditIcon />
				</Clickable>
			)}

			{edit && (
				<NumberInputModal
					shadow
					title={t([`order_page.order_form.price`, "Цена"]) ?? ""}
					unit={t([`uah`, "грн."]) ?? ""}
					value={{
						action: "add",
						value:
							(form.getValues().price || 0) +
							(form.getValues().additionalCost || 0),
					}}
					onSubmit={(number) => {
						const price = form.getValues().price || 0;
						const additionalCost =
							form.getValues().additionalCost || 0;
						const sum = price + additionalCost;

						const value =
							number.action === "add"
								? sum + number.value
								: number.value;

						form.setValue("additionalCost", value - price);
						setEdit(false);
					}}
					onClose={() => setEdit(false)}
				/>
			)}

			<Green>{`+${(45.7).toFixed(2)} ${t([`uah`, "грн."])}`}</Green>
		</Row>
	);
};

export default Price;
