/* eslint-disable import/no-unresolved */
/* eslint-disable no-shadow */
import React, {
	Dispatch,
	RefAttributes,
	useCallback,
	useEffect,
	useMemo,
	useState,
} from "react";
import { CheckBox, RadioButton, Row, react, useRefWithSetter } from "uikit";
import { cloneDeep, isBoolean } from "lodash";
import * as yup from "yup";
import Map from "../../../../../../../redux/services/Map";
import InternalController from "./Controller";
import EditModalBase from "../../../../../../../components/EditModal";
import Root from "./components/Root";
import Header from "./components/Header";
import Content from "./components/Content";
import WithoutNullableKeys from "../../../../../../../types/WithoutNullableKeys";
import useObjectEditor from "../../../../../../../hooks/useObjectEditor";
import Dispatcher from "../../../../../../../services/Dispatcher";
import {
	useTypedDispatch,
	useTypedSelector,
} from "../../../../../../../redux/store";
import { useCreateForm } from "../../../../../../../hooks/useCreateForm";
import {
	FieldValidation,
	validateFields,
} from "../../../../../../../utils/validateFields";
import Language from "../../../../../../../services/Language";

export interface ProviderSchema {
	taxiServiceId: string;
	name: string;
	host: string;
	port: number;
	login: string;
	password: string;
	alphaName: string;

	active: boolean;
	isSystemType: boolean;
	systemType: string;
	description: string;
	sourceAddrTon: string;
	sourceAddrNpi: string;
	destAddrTon: string;
	destAddrNpi: string;

	isEnquireLink: boolean;
	enquireLink: number;
	isPassiveMode: boolean;
	isPassiveModeDelay: boolean;
	passiveModeDelay: number;
	isActiveMode: boolean;
	activeModeDelay: number;
	addPlus: boolean;
	isRequestsLimiter: boolean;
	maxRequests: number;
	maxRequestsTime: number;
	isConnectTimeout: boolean;
	connectTimeout: number;
}

const EditModal = react.withController<
	EditModal.PropsBase,
	EditModal.Controller
>(
	({
		controller,
		value,
		language,
		onCancel,
		onSave,
		setValidation,
		validation,
		headerTitle
	}) => {
		const [contentRef, setContentRef] =
			useRefWithSetter<Content.Ref | null>(null);

		const [internalValue, setInternalValue] = useState(value);
		const schema = {
			taxiServiceId: yup.string(),
			name: yup.string(),
			host: yup.string(),
			port: yup.string(),
			login: yup.string(),
			password: yup.string(),
			alphaName: yup.string(),

			active: yup.boolean(),
			isSystemType: yup.boolean(),
			systemType: yup.string(),
			description: yup.string(),
			sourceAddrTon: yup.string(),
			sourceAddrNpi: yup.string(),
			destAddrTon: yup.string(),
			destAddrNpi: yup.string(),

			isEnquireLink: yup.boolean(),
			enquireLink: yup.number(),
			isPassiveMode: yup.boolean(),
			isPassiveModeDelay: yup.boolean(),
			passiveModeDelay: yup.number(),
			isActiveMode: yup.boolean(),
			activeModeDelay: yup.number(),
			addPlus: yup.boolean(),
			isRequestsLimiter: yup.boolean(),
			maxRequests: yup.number(),
			maxRequestsTime: yup.number(),
			isConnectTimeout: yup.boolean(),
			connectTimeout: yup.number(),
		};

		const useForm = (values: ProviderSchema | undefined) =>
			useCreateForm<ProviderSchema>({
				yupObject: schema,
				values,
			});

		const form = useForm(cloneDeep(internalValue as any));

		const handleSubmit = async () => {
			const values = form.getValues();
			const validations: FieldValidation[] = [
				{ fieldName: "taxiServiceId", required: true },
				{ fieldName: "name", required: true },
				{ fieldName: "host", required: true },
				{ fieldName: "port", required: true },
				{ fieldName: "login", required: true },
				{ fieldName: "password", required: true },
				{ fieldName: "alphaName", required: true },
			];

			const data: { [key: string]: any } = {
				taxiServiceId: values?.taxiServiceId || "",
				name: values?.name || "",
				host: values?.host || "",
				port: values?.port || "",
				login: values.login,
				password: values.password,
				alphaName: values.alphaName,

				active: values.active,
				isSystemType: values.isSystemType,
				systemType: values.systemType || "",
				description: values.description || "",
				sourceAddrTon: values.sourceAddrTon,
				sourceAddrNpi: values.sourceAddrNpi,
				destAddrTon: values.destAddrTon,
				destAddrNpi: values.destAddrNpi,

				isEnquireLink: values.isEnquireLink,
				enquireLink: values.enquireLink * 1000,
				isPassiveMode: values.isPassiveMode,
				isPassiveModeDelay: values.isPassiveModeDelay,
				passiveModeDelay: values.passiveModeDelay * 1000,
				isActiveMode: values.isActiveMode,
				activeModeDelay: values.activeModeDelay * 1000,
				addPlus: values.addPlus,
				isRequestsLimiter: values.isRequestsLimiter,
				maxRequests: values.maxRequests,
				maxRequestsTime: values.maxRequestsTime * 1000,
				isConnectTimeout: values.isConnectTimeout,
				connectTimeout: values.connectTimeout * 1000,
			};

			const isValid = validateFields(data, validations);

			console.log(data, "TEST SEND DATA");

			// removeEmptyAttributes(data);

			console.log(data, "TEST SEND DATA");
			if (isBoolean(isValid)) {
				onSave(data);
			} else {
				setValidation(isValid);
			}
		};

		const dispatch = useTypedDispatch();

		const currentIP =
			useTypedSelector((state) => state.currentIP.value) ?? "";

		const [history, setHistory] = useState<Dispatcher.History>([]);

		useEffect(() => {
			(async () => {
				if (value.id) setHistory(await Dispatcher.getHistory(value.id));
			})();
		}, [value.id]);

		controller.setContext({ contentRef });

		const [tab, setTab] = useState<Header.Tab>("main");
		const valueEditor = useObjectEditor(internalValue, setInternalValue);

		const contentOnChange = valueEditor.useAssigner();

		const activeValue = valueEditor.useGetter("active");
		const activeOnChange = valueEditor.useSetter("active");

		const modalContent = useMemo(
			() => (
				<Root sizes="auto! 1fr">
					<Header
						tab={tab}
						createdAt={value.createdAt}
						onChangeTab={setTab}
						headerTitle={headerTitle}
					/>
					<Content
						ref={setContentRef}
						value={internalValue}
						type={tab}
						language={language}
						currentIP={currentIP}
						onChange={contentOnChange}
						validation={validation}
					/>
				</Root>
			),
			[
				contentOnChange,
				currentIP,
				history,
				internalValue,
				language,
				setContentRef,
				tab,
				value.createdAt,
				validation,
			],
		);

		return (
			<EditModalBase
				onCancel={onCancel}
				onSave={handleSubmit}
				footer={
					<Row gaps="64px 16px 16px" align="center">
						<CheckBox
							label="Активный"
							value={activeValue}
							onChange={activeOnChange}
						/>
						<RadioButton.RadioButton
							defaultSelected
							label="Основной"
						/>
						<RadioButton.RadioButton label="Резервный" />
					</Row>
				}
			>
				{modalContent}
			</EditModalBase>
		);
	},
	InternalController,
);

declare namespace EditModal {
	type Ref = InternalController | null;

	type Controller = InternalController;

	interface Value extends Content.Value {
		id?: number;

		createdAt?: string;
	}

	namespace Value {
		type ValidationPropertyNames = "name";

		type Validated = Omit<Value, ValidationPropertyNames> &
			WithoutNullableKeys<Required<Pick<Value, ValidationPropertyNames>>>;
	}

	interface PropsBase {
		value: Value;
		language: Language;
		validation: any;
		headerTitle: string;

		onCancel: () => void;
		onSave: (value: any) => void;
		// onSave: (value: Value.Validated) => void;
		setValidation: (value: any) => any;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default EditModal;
