import React, { FC } from "react";

import { Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Row } from "uikit";
import Clickable from "./Clickable";
import { UseCreateFormReturn } from "../../../../../../../../../hooks/useCreateForm";
import { Schema } from "../../../../../../../../../redux/constants/OrdersPage/order";
import { Gray, Primary } from "../../TextMods";
import { EditIcon } from "../../../../../../../../../icons/edit";
import NumberInputModal from "../../../../../../../../../components/InputModals/NumberInputModal";

interface Props {
	disabled?: boolean;
	edit: boolean;
	setEdit: (edit: boolean) => void;
	form: UseCreateFormReturn<Schema>;
}

const AdditionalCost: FC<Props> = ({ disabled, edit, setEdit, form }) => {
	const { t } = useTranslation();

	return (
		<Row align="center" gaps="6px*">
			<Primary>
				{`${t([
					`order_page.order_form.additional_cost`,
					"Доп. стоимость",
				])}:`}
			</Primary>
			<Controller
				name="additionalCost"
				control={form.control}
				render={({ field }) => (
					<>
						<Gray>
							{`${(field.value || 0).toFixed(2)} ${t([
								"uah",
								"грн.",
							])}`}
						</Gray>

						{!disabled && (
							<Clickable onClick={() => setEdit(true)}>
								<EditIcon />
							</Clickable>
						)}

						{edit && (
							<NumberInputModal
								shadow
								title={
									t([
										`order_page.order_form.additional_cost`,
										"Доп. стоимость",
									]) ?? ""
								}
								unit={t([`uah`, "грн."]) ?? ""}
								value={{
									action: "add",
									value: field.value || 0,
								}}
								onSubmit={(number) => {
									const value =
										number.action === "add"
											? (field.value || 0) + number.value
											: number.value;

									field.onChange({
										target: {
											value: Math.max(value, 0),
										},
									} as unknown as React.ChangeEvent<Element>);

									setEdit(false);
								}}
								onClose={() => setEdit(false)}
							/>
						)}
					</>
				)}
			/>
		</Row>
	);
};

export default AdditionalCost;
