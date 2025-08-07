/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable no-shadow */

import React, {
	Dispatch,
	RefAttributes,
	memo,
	useCallback,
	useEffect,
	useMemo,
	useState,
} from "react";
import { Column, MultilineTextBox, TextBox, RadioButton, react, useRefWithSetter, Flex, Row, CheckBox, Select, Stepper, MultiSelect, Option } from "uikit";
import Language from "../../../../../../../../../../../services/Language";
import FieldsContainer from "../../../../../../../../../../../components/FieldsContainer";
import PersonData from "./components/PersonData";
import useObjectEditor from "../../../../../../../../../../../hooks/useObjectEditor";
import WorkData from "./components/WorkData";
import InternalController from "./Controller";
import TabRoot from "../TabRoot";
import LabeledField from "../../../../../../../../../../../components/LabeledField";
import { useTypedSelector } from "../../../../../../../../../../../redux/store";
import NameAndCompanyData from "./components/NameAndCompanyData";
import AuthData from "./components/AuthData";
import TonAndNpiData from "./components/TonAndNpiData";
import CheckMessageData from "./components/CheckMessageData";
import CheckConnectData from "./components/CheckConnectData";
import AnotherData from "./components/AnotherData";

const MainTab = memo(
	react.withController<MainTab.PropsBase, MainTab.Controller>(
		({ controller, value, visible, language, onChange, validation }) => {
			const [nameAndCompanyDataRef, setNameAndCompanyDataRef] =
				useRefWithSetter<NameAndCompanyData.Ref | null>(null);
			const [authDataRef, setAuthDataRef] =
				useRefWithSetter<AuthData.Ref | null>(null);
			const [tonAndNpiDataRef, setTonAndNpiDataRef] =
				useRefWithSetter<TonAndNpiData.Ref | null>(null);
			const [checkMessageDataRef, setCheckMessageDataRef] =
				useRefWithSetter<CheckMessageData.Ref | null>(null);
			const [checkConnectDataRef, setCheckConnectDataRef] =
				useRefWithSetter<CheckConnectData.Ref | null>(null);
			const [anotherDataRef, setAnotherDataRef] =
				useRefWithSetter<AnotherData.Ref | null>(null);

			controller.setContext({
				anotherDataRef,
				nameAndCompanyDataRef,
				authDataRef,
				tonAndNpiDataRef,
				checkMessageDataRef,
				checkConnectDataRef,
			});

			const valueEditor = useObjectEditor(value, onChange);
			const nameAndCompanyDataValue = valueEditor.usePicker([
				"name",
				"taxiServiceId",
			]);
			const anotherDataValue = valueEditor.usePicker([
				"maxRequests",
				"maxRequestsTime",
				"addPlus",
				"isRequestsLimiter",
			]);
			const authDataValue = valueEditor.usePicker([
				"host",
				"port",
				"login",
				"password",
			]);
			const tonAndNpiValue = valueEditor.usePicker([
				"isSystemType",
				"systemType",
				"sourceAddrTon",
				"sourceAddrNpi",
				"destAddrTon",
				"destAddrNpi",
				"alphaName",
			]);
			const checkMessageDataValue = valueEditor.usePicker([
				"isPassiveMode",
				"isPassiveModeDelay",
				"passiveModeDelay",
				"isActiveMode",
				"activeModeDelay",
			]);
			const checkConnectDataValue = valueEditor.usePicker([
				"isEnquireLink",
				"enquireLink",
				"description",
				"active",
			]);

			// const connectDataValue = valueEditor.usePicker([
			// 	"isConnectTimeout",
			// 	"connectTimeout",
			// ]);

			const isConnectTimeoutValue = valueEditor.useGetter("isConnectTimeout");
			const connectTimeoutValue = valueEditor.useGetter("connectTimeout");

			const isConnectTimeoutValueOnChange = valueEditor.useSetter("isConnectTimeout");
			const connectTimeoutValueOnChange = valueEditor.useSetter("connectTimeout");

			const assignValue = valueEditor.useAssigner();

			return (
				<TabRoot hasPaddings visible={visible}>
					<Column
						// sizes="auto!*3 1fr"
						gaps="19px*"
						maxedWidth
						maxedHeight
					>
						<NameAndCompanyData
							onChange={assignValue}
							value={nameAndCompanyDataValue}
							ref={setNameAndCompanyDataRef}
							validation={validation}
							language={language}
						/>
						<AuthData
							onChange={assignValue}
							value={authDataValue}
							ref={setAuthDataRef}
							validation={validation}
						/>
						<TonAndNpiData
							onChange={assignValue}
							value={tonAndNpiValue}
							ref={setTonAndNpiDataRef}
							validation={validation}
						/>
						<CheckMessageData
							onChange={assignValue}
							value={checkMessageDataValue}
							ref={setCheckMessageDataRef}
						/>
						<CheckConnectData
							onChange={assignValue}
							value={checkConnectDataValue}
							ref={setCheckConnectDataRef}
						/>
						<AnotherData
							onChange={assignValue}
							value={anotherDataValue}
							ref={setAnotherDataRef}
						/>
						<Row gaps="10px*5" align="center">
							<CheckBox
								label="Длительность подключения"
								value={isConnectTimeoutValue}
								onChange={isConnectTimeoutValueOnChange}
							/>
							<Stepper
								min={0.5}
								max={20}
								value={connectTimeoutValue}
								onChange={connectTimeoutValueOnChange}
							/>
							<span>Секунд</span>
						</Row>

						<br />
					</Column>
				</TabRoot>
			);
		},
		InternalController,
	),
);

declare namespace MainTab {
	type Ref = InternalController | null;

	type Controller = InternalController;

	interface Value
		extends AnotherData.Value,
			NameAndCompanyData.Value,
			AuthData.Value,
			TonAndNpiData.Value,
			CheckMessageData.Value,
			CheckConnectData.Value {
		isConnectTimeout: boolean;
		connectTimeout: number;
	}

	interface PropsBase {
		value: Value;

		visible: boolean;
		language: Language;
		validation: any;

		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default MainTab;
