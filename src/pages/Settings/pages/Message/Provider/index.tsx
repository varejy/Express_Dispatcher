/* eslint-disable no-shadow */

import React, { FC, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Column } from "uikit";
import { clone, cloneDeep } from "lodash";
import createProviderSms, { DestAddrNpi, DestAddrTon, SourceAddrNpi, SourceAddrTon } from "../../../../../redux/services/Settings/Message/ProviderSms/createProviderSms";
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
import subscribeProviderSms from "../../../../../redux/services/Settings/Message/ProviderSms/subscribeProviderSms";
import updateProviderSms from "../../../../../redux/services/Settings/Message/ProviderSms/updateProviderSms";
import useObjectEditor from "../../../../../hooks/useObjectEditor";
import DeleteModal from "../../../../../components/DeleteModal";
import deleteProviderSms from "../../../../../redux/services/Settings/Message/ProviderSms/deleteProviderSms";
import { convertToUpdateData } from "./providerHelper";
import EditModal from "./components/EditModal";

export const defaultValidationsValue = [
	{ fieldName: "name", required: true },
	{ fieldName: "host", required: true },
	{ fieldName: "port", required: true },
	{ fieldName: "login", required: true },
	{ fieldName: "password", required: true },
	{ fieldName: "alphaName", required: true },
];

const Provider: FC<SettingsTabProps> = ({ methods, onHasChanges }) => {
	const { t } = useTranslation();

	const [sort, setSort] = useState<Content.Sort>({});

	const [showEditModal, setShowEditModal] = useState<boolean>(false);
	const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);

	const [isEditMode, setIsEditMode] = useState<boolean>(false);

	const globalLang = useTypedSelector((state) => state.language.current);

	const { data } = useTypedSelector((state) => state.messageProviderSms);

	const [selected, setSelected] = useState<number[]>([]);

	const onAdd = () => {
		setShowEditModal(true);
	};

	const onDelete = () => {
		setShowDeleteModal(true);
	};

	const onEdit = () => {
		setIsEditMode(true);
		setShowEditModal(true);
	};

	const onCloseEditModal = () => {
		setIsEditMode(false);
		setShowEditModal(false);
		setSelected([]);
		setValidation(defaultValidationsValue);
	};

	const onCloseDeleteModal = () => {
		setShowDeleteModal(false);
	};

	const onSave = async (value: any) => {
		if (isEditMode) {
			dispatch(updateProviderSms(selected[0], value, onCloseEditModal, setValidation));
		} else {
			dispatch(createProviderSms(value, onCloseEditModal, setValidation));
		}
	};

	const dispatch = useTypedDispatch();

	const deleteProdivers = async () => {
		if (selected.length === 1) {
			dispatch(deleteProviderSms(selected[0]));
		} else if (selected.length > 1) {
			await selected.forEach((id) => {
				dispatch(deleteProviderSms(id));
			});
		}

		setSelected([]);
		onCloseDeleteModal();
	};

	const [validation, setValidation] = useState<{ [key: string]: any }>(defaultValidationsValue);

	useEffect(() => {
		dispatch(subscribeProviderSms());
	}, []);

	const defaultValue = {
		taxiServiceId: "",
		name: "",
		host: "",
		port: "",
		login: "",
		password: "",
		isSystemType: false,
		systemType: "",
		sourceAddrTon: SourceAddrTon.UNKNOWN,
		sourceAddrNpi: SourceAddrNpi.UNKNOWN,
		destAddrTon: DestAddrTon.UNKNOWN,
		destAddrNpi: DestAddrNpi.UNKNOWN,
		alphaName: "",
		isPassiveMode: false,
		isActiveMode: false,
		isPassiveModeDelay: false,
		passiveModeDelay: 60,
		activeModeDelay: 60,
		isEnquireLink: false,
		enquireLink: 10,
		addPlus: false,
		isRequestsLimiter: false,
		maxRequests: 10,
		maxRequestsTime: 60,
		description: "",
		active: false,
		isConnectTimeout: false,
		connectTimeout: 0.5,
	};

	const selectedProviderData = cloneDeep(data.filter((el) => el.id === selected[0]))[0];

	const editData: any = convertToUpdateData(selectedProviderData as any);

	const headerTitle = isEditMode ? "Настроить подключение к провайдеру" : "Добавить подключение к провайдеру";
	return (
		<Root sizes="auto! 1fr" gaps="16px" maxedWidth maxedHeight>
			<Header
				filters={{ language: globalLang, search: "1", statuses: [] }}
				onChangeFilters={() => ""}
				canDelete={selected.length >= 1}
				canEdit={selected.length === 1}
				onAdd={onAdd}
				onDelete={onDelete}
				onEdit={onEdit}
			/>
			<Content
				data={data || []}
				language={globalLang}
				loading={false}
				onChangeSelected={setSelected}
				onChangeSort={() => ""}
				onEdit={onEdit}
				onLoadMore={() => ""}
				selected={selected}
				sort={sort}
			/>
			{showEditModal && (
				<EditModal
					language={globalLang}
					onCancel={onCloseEditModal}
					validation={validation}
					setValidation={setValidation}
					onSave={onSave}
					value={isEditMode ? editData : defaultValue}
					headerTitle={headerTitle}
				/>
			)}
			{showDeleteModal && (
				<DeleteModal
					onConfirm={deleteProdivers}
					onCancel={onCloseDeleteModal}
				/>
			)}
		</Root>
	);
};

export default Provider;
