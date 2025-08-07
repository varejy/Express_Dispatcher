/* eslint-disable no-shadow */

import React, { Dispatch, RefAttributes, useMemo, memo, useState } from "react";
import { Column, Row, TextBox, react, useRefWithSetter } from "uikit";
import LabeledField from "../../../../../../../../../../../../../../../components/LabeledField";
import useObjectEditor from "../../../../../../../../../../../../../../../hooks/useObjectEditor";
import FullName from "./components/FullName";
import Phones from "./components/Phones";
import GenderSelect from "./components/GenderSelect";
import Birthday from "./components/Birthday";
import InternalController from "./Controller";
import Nullable from "../../../../../../../../../../../../../../../types/Nullable";

const emailValidationRegex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;

declare namespace PersonData {
	type Ref = InternalController;

	type Controller = InternalController;

	interface Value extends FullName.Value {
		phones: Phones.Value;
		email?: string;
		birthday: Nullable<Date>;
		gender?: string;
	}

	interface PropsBase {
		value: Value;

		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

const PersonDataBase = react.withController<
	PersonData.PropsBase,
	PersonData.Controller
>(({ controller, value, onChange }) => {
	const [phonesRef, setPhonesRef] = useRefWithSetter<Phones.Ref | null>(null);

	const valueEditor = useObjectEditor(value, onChange);

	const email = valueEditor.useGetter("email");
	const setEmail = valueEditor.useSetter("email");

	const phones = valueEditor.useGetter("phones");
	const setPhones = valueEditor.useSetter("phones");

	const picker = valueEditor.usePicker([
		"name",
		"surname",
		"fatherName",
		"gender",
		"birthday",
	]);
	const assigner = valueEditor.useAssigner();

	const emailIsValid = useMemo(
		() => !email || emailValidationRegex.test(email),
		[email],
	);

	controller.setContext({
		phonesRef,
		emailIsValid,
	});

	return (
		<Column gaps="8px*">
			<Row gaps="8px*" sizes="275.5px*">
				<FullName value={picker} onChange={assigner} />

				<Row gaps="8px*">
					<Birthday value={picker} onChange={assigner} />
					<GenderSelect value={picker} onChange={assigner} />
				</Row>
			</Row>

			<Row gaps="8px*" sizes="275.5px*">
				<LabeledField label="E-mail">
					<TextBox.TextBox
						style={{
							minHeight: "32px",
							flex: "1 0 0",
						}}
						type="email"
						placeholder="E-mail"
						value={email}
						onChange={setEmail}
						error={!emailIsValid}
					/>
				</LabeledField>

				<Phones
					ref={setPhonesRef}
					max={3}
					value={phones}
					onChange={setPhones}
				/>
			</Row>

			<Row gaps="8px*" sizes="275.5px*"></Row>
		</Column>
	);
}, InternalController);

const PersonData = memo(PersonDataBase);

export default PersonData;
