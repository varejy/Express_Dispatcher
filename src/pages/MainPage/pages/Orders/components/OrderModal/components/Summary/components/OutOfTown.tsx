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

const OutOfTown: FC<Props> = ({ disabled, edit, setEdit, form }) => {
	const { t } = useTranslation();

	return (
		<Row justify="start" align="center" gaps="6px*">
			<Primary>
				{`${t([
					`order_page.order_form.out_of_town`,
					"В т.ч. загород",
				])}:`}
			</Primary>
			<Controller
				name="outOfTown"
				control={form.control}
				render={({ field }) => (
					<>
						<Gray>{`${(field.value || 0).toFixed(3)} ${t([
							`km`,
							"км",
						])}`}</Gray>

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
										`order_page.order_form.out_of_town`,
										"В т.ч. загород",
									]) ?? ""
								}
								unit={t([`km`, "км"]) ?? ""}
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

export default OutOfTown;
