/* eslint-disable no-shadow */

import React, { FC, useState } from "react";
import { useTranslation } from "react-i18next";
import { Column } from "uikit";
import messages, {
	messageMeta,
	MessageMeta,
	MessageState,
} from "../../../../../redux/reducers/settings/messages";
import { useTypedDispatch, useTypedSelector } from "../../../../../redux/store";
import { SettingsTabProps } from "../../../../../components/Settings/tabProps";
import useSnapshot from "../../../../../hooks/useSnapshot";
import SettingList from "../../../../../components/Settings/SettingList";
import Header from "./components/Header";
import Content from "./components/Content";
import Root from "./components/Root";
import EditModal from "./components/EditModal";

const Templates: FC<SettingsTabProps> = ({ methods, onHasChanges }) => {
	const { t } = useTranslation();

	const [sort, setSort] = useState<Content.Sort>({});

	const [showEditModal, setShowEditModal] = useState<boolean>(false);

	const globalLang = useTypedSelector((state) => state.language.current);

	const onAdd = () => {
		setShowEditModal(true);
	};

	const onClose = () => {
		setShowEditModal(false);
	};

	const dispatch = useTypedDispatch();

	const [snapshot, setSnapshot] = useSnapshot({
		state: useTypedSelector((state) => state.settings.messages),
		methods,
		onHasChanges,
		onSave(snapshot) {
			dispatch(messages.actions.setAll(snapshot));
		},
		onResetDefaults() {
			dispatch(messages.actions.resetDefaults());
			return messages.getInitialState();
		},
	});

	return (
		// <SettingList<never, never, MessageState, MessageMeta>
		// 	state={snapshot}
		// 	meta={messageMeta}
		// 	name={(key) => t(`settings.messages.general.${key}`)}
		// 	onChange={(newValue, key) => {
		// 		setSnapshot((prev) =>
		// 			prev[key] === newValue
		// 				? prev
		// 				: { ...prev, [key]: newValue },
		// 		);
		// 	}}
		// />
		<Root sizes="auto! 1fr" gaps="16px" maxedWidth maxedHeight>
			<Header
				filters={{ language: globalLang, search: "1", statuses: [] }}
				onChangeFilters={() => ""}
				canDelete={false}
				canEdit={false}
				onAdd={onAdd}
				onDelete={() => ""}
				onEdit={() => ""}
			/>
			<Content
				data={[]}
				language={globalLang}
				loading={false}
				onChangeSelected={() => ""}
				onChangeSort={() => ""}
				onEdit={() => ""}
				onLoadMore={() => ""}
				selected={[1]}
				sort={sort}
			/>
			{showEditModal && (
				<EditModal
					language={globalLang}
					onCancel={onClose}
					onSave={() => ""}
					value={{
						alias: "1",
						companyIds: [1],
						defaultTaxiServiceId: "firstName" as any,
						email: "",
						firstName: "1",
						login: "1",
						notes: "",
						phones: [""],
						roleId: "firstName" as any,
						status: "active",
						taxiServiceIds: ["all"],
						createdAt: "123",
						id: 1,
						password: "1223",
						headerTitle: "Добавить шаблон СМС",
					}}
				/>
			)}
		</Root>
	);
};

export default Templates;
