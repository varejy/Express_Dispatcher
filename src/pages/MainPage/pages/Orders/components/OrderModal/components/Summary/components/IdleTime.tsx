import React, { FC } from "react";
import { Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Row } from "uikit";
import moment from "moment";
import Clickable from "./Clickable";
import { UseCreateFormReturn } from "../../../../../../../../../hooks/useCreateForm";
import { Schema } from "../../../../../../../../../redux/constants/OrdersPage/order";
import { Primary, Gray } from "../../TextMods";
import { EditIcon } from "../../../../../../../../../icons/edit";
import NumberInputModal from "../../../../../../../../../components/InputModals/NumberInputModal";

interface Props {
	disabled?: boolean;
	edit: boolean;
	setEdit: (edit: boolean) => void;
	form: UseCreateFormReturn<Schema>;
}

const IdleTime: FC<Props> = ({ disabled, edit, setEdit, form }) => {
	const { t } = useTranslation();

	return (
		<Row justify="start" align="end" gaps="6px*">
			<Primary>
				{`${t([`order_page.order_form.idle_time`, "Время простоев"])}:`}
			</Primary>
			<Controller
				name="idleTime"
				control={form.control}
				render={({ field }) => (
					<>
						<Gray>
							{`${moment
								.utc(field.value || 0)
								.format("HH:mm")} ${t([`minute`, "мин"])}` ??
								""}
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
										`order_page.order_form.idle_time`,
										"Время простоев",
									]) ?? ""
								}
								unit={t([`minute`, "мин"]) ?? ""}
								value={{
									action: "add",
									value: Math.round(
										(field.value || 0) / 60e3,
									),
								}}
								onSubmit={(number) => {
									const value =
										number.action === "add"
											? (field.value || 0) +
											  number.value * 60e3
											: number.value * 60e3;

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

export default IdleTime;
