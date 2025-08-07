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
import Dispatcher from "../../../../../../../../services/Dispatcher";
import useKeepCardsOpen from "../../../../../../../../hooks/useKeepCardsOpen";
import useCardSubscriber from "../../../../../../../../hooks/useCardSubscriber";
import Card from "../../../../../../../../services/Card";

const EditModal = react.withController<
	EditModal.PropsBase,
	EditModal.Controller
>(({ controller, value, language, onCancel, onSave }) => {
	const [contentRef, setContentRef] = useRefWithSetter<Content.Ref | null>(
		null,
	);

	const cardIds = useMemo(
		() => (typeof value.id === "number" ? [value.id] : []),
		[value.id],
	);

	// useKeepCardsOpen(cardIds, Dispatcher.Card);

	// const cardSession = useCardSubscriber(Dispatcher.Card);

	const currentCard = useMemo<Card.Session.Card | null>(
		() =>
			// cardSession?.cards.find((card) => cardIds.includes(card.id)) ??
			null,
		[],
	);

	const currentCardLocked = useMemo(
		() => currentCard?.locked === true,
		[currentCard?.locked],
	);

	const [history, setHistory] = useState<Dispatcher.History>([]);

	useEffect(() => {
		(async () => {
			if (value.id) setHistory(await Dispatcher.getHistory(value.id));
		})();
	}, [value.id]);

	controller.setContext({ contentRef });

	const [tab, setTab] = useState<Header.Tab>("main");
	const [internalValue, setInternalValue] = useState(value);

	const valueEditor = useObjectEditor(internalValue, setInternalValue);

	const fullName = useMemo(
		() => internalValue.name ?? "",
		[internalValue.name],
	);

	const headerTitle = useMemo(
		() => (typeof value.id === "number" ? fullName : "Новый транспорт"),
		[fullName, value.id],
	);

	const headerLockedBy = useMemo(
		() =>
			currentCard?.locked
				? [
						currentCard.lockedBy.person?.lastName ?? "",
						currentCard.lockedBy.person?.firstName ?? "",
						currentCard.lockedBy.person?.fatherName ?? "",
				  ]
						.join(" ")
						.trim()
				: undefined,
		[currentCard?.locked, currentCard?.lockedBy],
	);

	const contentOnChange = valueEditor.useAssigner();

	const modalContent = useMemo(
		() => (
			<Root sizes="auto! 1fr">
				<Header
					tab={tab}
					title={headerTitle}
					lockedBy={headerLockedBy}
					createdAt={value.createdAt}
					onChangeTab={setTab}
				/>
				<Content
					ref={setContentRef}
					value={internalValue}
					type={tab}
					disabled={currentCardLocked}
					language={language}
					history={history}
					onChange={contentOnChange}
				/>
			</Root>
		),
		[
			contentOnChange,
			currentCardLocked,
			headerLockedBy,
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

		onSave(valueEditor.value as EditModal.Value.Validated);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [contentRef, onSave]);

	return (
		<EditModalBase
			canSave={!currentCardLocked}
			onCancel={onCancel}
			onSave={modalOnSave}
		>
			{modalContent}
		</EditModalBase>
	);
}, InternalController);

declare namespace EditModal {
	type Ref = InternalController | null;

	type Controller = InternalController;

	interface Value extends Content.Value {
		id?: number;

		name?: string;

		createdAt?: string;
	}

	namespace Value {
		type ValidationPropertyNames = never;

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

export default EditModal;
