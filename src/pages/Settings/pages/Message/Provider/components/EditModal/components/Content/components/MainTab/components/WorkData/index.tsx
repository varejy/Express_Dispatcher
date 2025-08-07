/* eslint-disable no-shadow */

import React, {
	Dispatch,
	RefAttributes,
	memo,
	useCallback,
	useMemo,
	useRef,
} from "react";
import { Column, Row, TextBox, react, useRefWithSetter } from "uikit";
import { assign, clone } from "lodash";
import LabeledField from "../../../../../../../../../../../../../components/LabeledField";
import Access from "./components/Access";
import DefaultTaxiServiceId from "./components/DefaultTaxiServiceId";
import RoleId from "./components/RoleId";
import Status from "./components/Status";
import useObjectEditor from "../../../../../../../../../../../../../hooks/useObjectEditor";
import useTaxiServiceIdsDecoder from "../../../../../../../../../../../../../hooks/useTaxiServiceIdsDecoder";
import Language from "../../../../../../../../../../../../../services/Language";
import InternalController from "./Controller";

const WorkDataBase = react.withController<
	WorkData.PropsBase,
	WorkData.Controller
>(({ controller, value, language, onChange }) => {
	const [accessRef, setAccessRef] = useRefWithSetter<Access.Ref | null>(null);
	const [defaultTaxiServiceIdRef, setDefaultTaxiServiceIdRef] =
		useRefWithSetter<DefaultTaxiServiceId.Ref | null>(null);
	const roleIdRef = useRef<RoleId.Ref | null>(null);

	controller.setContext({
		accessRef,
		defaultTaxiServiceIdRef,
		roleIdRef,
	});

	const decodeTaxiServiceIds = useTaxiServiceIdsDecoder();

	const valueEditor = useObjectEditor(value, onChange);

	const aliasOnChange = useCallback(
		(aliasValue: string) => {
			valueEditor.set("alias", aliasValue);
		},
		[valueEditor],
	);

	const accessValue = useMemo<Access.Value>(
		() => valueEditor.pick(["companyIds", "taxiServiceIds"]),
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[valueEditor.value],
	);

	const accessOnChange = useCallback(
		(accessValue: Access.Value) => {
			const decodedTaxiServiceIds = decodeTaxiServiceIds(
				accessValue.companyIds,
				accessValue.taxiServiceIds,
			);

			if (decodedTaxiServiceIds.length <= 1)
				valueEditor.assign(
					assign(clone(accessValue), {
						defaultTaxiServiceId: decodedTaxiServiceIds[0],
					}),
				);
			else valueEditor.assign(accessValue);
		},
		[decodeTaxiServiceIds, valueEditor],
	);

	const defaultTaxiServiceIdOnChange = useCallback(
		(defaultTaxiServiceIdValue: number) => {
			valueEditor.set("defaultTaxiServiceId", defaultTaxiServiceIdValue);
		},
		[valueEditor],
	);

	const roleIdOnChange = useCallback(
		(roleIdValue: number) => {
			valueEditor.set("roleId", roleIdValue);
		},
		[valueEditor],
	);

	const statusOnChange = useCallback(
		(statusValue: Status.Value) => {
			valueEditor.set("status", statusValue);
		},
		[valueEditor],
	);

	const decodedTaxiServiceIds = useMemo(
		() => decodeTaxiServiceIds(value.companyIds, value.taxiServiceIds),
		[decodeTaxiServiceIds, value.companyIds, value.taxiServiceIds],
	);

	return (
		<Column gaps="8px*">
			<Row gaps="8px*" sizes="1fr*">
				<LabeledField label="Позывной">
					<TextBox.TextBox
						value={valueEditor.get("alias")}
						style={{
							minHeight: "32px",
							flex: "1 0 0",
						}}
						placeholder="Позывной"
						onChange={aliasOnChange}
					/>
				</LabeledField>
				<Access
					ref={setAccessRef}
					value={accessValue}
					language={language}
					onChange={accessOnChange}
				/>
				<DefaultTaxiServiceId
					ref={setDefaultTaxiServiceIdRef}
					value={valueEditor.get("defaultTaxiServiceId")}
					language={language}
					options={decodedTaxiServiceIds}
					onChange={defaultTaxiServiceIdOnChange}
				/>
			</Row>
			<Row gaps="8px*" sizes="1fr*">
				<RoleId
					ref={roleIdRef}
					value={valueEditor.get("roleId")}
					onChange={roleIdOnChange}
				/>
				<Status
					value={valueEditor.get("status")}
					onChange={statusOnChange}
				/>
				<div />
				<div />
			</Row>
		</Column>
	);
}, InternalController);

const WorkData = memo(WorkDataBase);

declare namespace WorkData {
	type Ref = InternalController | null;

	type Controller = InternalController;

	interface Value extends Access.Value {
		alias: string;
		defaultTaxiServiceId: DefaultTaxiServiceId.Value;
		roleId: RoleId.Value;
		status: Status.Value;
	}

	interface PropsBase {
		value: Value;

		language: Language;

		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default WorkData;
