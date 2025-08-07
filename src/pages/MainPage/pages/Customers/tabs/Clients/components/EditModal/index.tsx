/* eslint-disable import/no-unresolved */
/* eslint-disable no-shadow */
import React, {
	RefAttributes,
	useCallback,
	useEffect,
	useMemo,
	useState,
} from "react";
import { react, useRefWithSetter } from "uikit";
import Map from "../../../../../../../../redux/services/Map";
import InternalController from "./Controller";
import EditModalBase from "../../../../../../../../components/EditModal";
import Root from "./components/Root";
import Header from "./components/Header";
import Content from "./components/Content";
import WithoutNullableKeys from "../../../../../../../../types/WithoutNullableKeys";
import useObjectEditor from "../../../../../../../../hooks/useObjectEditor";
import Client from "../../../../../../../../services/Client";

declare namespace EditModal {
	type Ref = InternalController | null;

	type Controller = InternalController;

	interface Value extends Content.Value {
		id?: number;

		createdAt?: string;
	}

	type Tab =
		| "main"
		| "options"
		| "addresses"
		| "orders"
		| "transactions"
		| "rating"
		| "files"
		| "executors"
		| "access"
		| "history";

	namespace Value {
		type ValidationPropertyNames = "name";
		// | "login"
		// | "password"
		// | "taxiServiceIds"
		// | "defaultTaxiServiceId"
		// | "roleId";

		type Validated = Omit<Value, ValidationPropertyNames> &
			WithoutNullableKeys<Required<Pick<Value, ValidationPropertyNames>>>;
	}

	interface PropsBase {
		value: Value;
		language: Map.Language;

		onCancel: () => void;
		onSave: (value: Value.Validated) => void;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

const EditModal = react.withController<
	EditModal.PropsBase,
	EditModal.Controller
>(({ controller, value, language, onCancel, onSave }) => {
	const [contentRef, setContentRef] = useRefWithSetter<Content.Ref | null>(
		null,
	);

	// const currentIP = useTypedSelector((state) => state.currentIP.value) ?? "";

	const [history, setHistory] = useState<Client.History>([]);

	useEffect(() => {
		(async () => {
			if (value.id) setHistory(await Client.getHistory(value.id));
		})();
	}, [value.id]);

	controller.setContext({ contentRef });

	const [tab, setTab] = useState<EditModal.Tab>("main");
	const [internalValue, setInternalValue] = useState(value);

	const valueEditor = useObjectEditor(internalValue, setInternalValue);

	const headerTitle = useMemo(
		() =>
			[
				internalValue.surname,
				internalValue.name,
				internalValue.fatherName,
			]
				.filter((s) => !!s)
				.join(" ")
				.trim() || "Новый пользователь",
		[internalValue.fatherName, internalValue.name, internalValue.surname],
	);

	const contentOnChange = useCallback(
		(contentValue: Content.Value) => {
			valueEditor.assign(contentValue);
		},
		[valueEditor],
	);

	const modalContent = useMemo(
		() => (
			<Root sizes="auto! 1fr">
				<Header
					tab={tab}
					title={headerTitle}
					createdAt={value.createdAt}
					onChangeTab={setTab}
				/>
				<Content
					ref={setContentRef}
					value={internalValue}
					type={tab}
					language={language}
					history={history}
					onChange={contentOnChange}
				/>
			</Root>
		),
		[
			contentOnChange,

			headerTitle,
			history,
			internalValue,
			language,
			setContentRef,
			tab,
			value.createdAt,
		],
	);

	const modalOnSave = useCallback(() => {
		if (!contentRef.current?.validate()) return;

		onSave(internalValue as EditModal.Value.Validated);
	}, [contentRef, onSave, internalValue]);

	return (
		<EditModalBase onCancel={onCancel} onSave={modalOnSave}>
			{modalContent}
		</EditModalBase>
	);
}, InternalController);

export default EditModal;
