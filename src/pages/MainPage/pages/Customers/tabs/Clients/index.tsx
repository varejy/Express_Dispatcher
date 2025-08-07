/* eslint-disable @typescript-eslint/no-non-null-assertion */
/* eslint-disable no-shadow */

import React, { FC, useCallback, useEffect, useMemo, useState } from "react";
import Content from "./components/Content";
import Header from "./components/Header";
import EditModal from "./components/EditModal";
import Root from "./components/Root";
import DeleteModal from "../../../../../../components/DeleteModal";
import { useTypedSelector } from "../../../../../../redux/store";
import useModelSubscribe from "../../../../../../hooks/useModelSubscribe";
import mapByKey from "../../../../../../utils/mapByKey";
import useTaxiServiceIdsDecoder from "../../../../../../hooks/useTaxiServiceIdsDecoder";
import useGetCompanyIdsByTaxiServiceIds from "../../../../../../hooks/useGetCompanyIdsByTaxiServiceIds";
import FileService from "../../../../../../services/File";
import Client from "../../../../../../services/Client";
import Company from "../../../../../../services/Company";
import ModelTable from "./components/Content/components/ModelTable";
import intlDateTimeFormat from "../../../../../../constants/intlDateTimeFormat";

const Clients: FC = () => {
	const language = useTypedSelector((state) => state.language.current);
	const settingsLanguage = useTypedSelector(
		(state) => state.settings.map.mapLanguage,
	);

	const getCompanyIdsByTaxiServiceIds = useGetCompanyIdsByTaxiServiceIds();
	const decodeTaxiServiceIds = useTaxiServiceIdsDecoder();

	const [headerFilters, setHeaderFilters] = useState<Header.Filters.Value>({
		statuses: ["active", "blacklist_warning", "blacklist_ban", "blocked"],
		language: settingsLanguage,
		search: "",
	});

	const modelSubscriptionOptions = useMemo<Client.SubscribeOptions>(
		() => ({
			query: headerFilters.search,
			statuses: headerFilters.statuses,
		}),
		[headerFilters.search, headerFilters.statuses],
	);

	const modelData = useModelSubscribe(modelSubscriptionOptions, Client);

	console.log({ modelData });

	const modelItems = useMemo(
		() => modelData?.cache ?? [],
		[modelData?.cache],
	);

	const modelItemById = useMemo(
		() => mapByKey(modelItems, "id"),
		[modelItems],
	);

	const tableData = useMemo<ModelTable.TableData>(
		() =>
			modelItems.map((client) => ({
				id: String(client.id),
				fullName: [
					client.person.name,
					client.person.surname,
					client.person.fatherName,
				].join(" "),
				phones:
					client.person.phones?.map((n) => n.number).join(", ") || "",
				birthday:
					client.person.birthday?.toLocaleString(
						language,
						intlDateTimeFormat,
					) ?? "-",
				gender: client.gender,
				email:
					client.person.emails
						?.map((email) => email.value)
						.join(", ") || "-",
				clientGroup: "todo",
				mainLoyaltyProgram: "todo",
				additionalLoyaltyProgram: "todo",
				bonusCard: "todo",
				tariff: "todo",
				defaultCarClass: client.carClass?.name[language] || "",
				totalOrderCount: "todo",
				completedOrderCount: "todo",
				orderEstimationCount: "todo",
				canceledOrderCount: "todo",
				canceledOrderCountNoCarFound: "todo",
				balance: "todo",
				bonusBalance: "todo",
				bonusRides: "todo",
				status: client.status,
				notes: client.notes,
			})),
		[language, modelItems],
	);

	const [showDeleteModal, setShowDeleteModal] = useState(false);
	const [editingItem, setEditingItem] = useState<EditModal.Value | null>(
		null,
	);
	const [selected, setSelected] = useState<number[]>([]);
	const [sort, setSort] = useState<Content.Sort>({});

	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const edit = useCallback(
		(id: number) => {
			const item = modelItemById[id];

			setEditingItem({
				id: item.id,
				companyId: item.companyId,
				status: item.status,

				name: item.person.name,
				surname: item.person.surname,
				fatherName: item.person.fatherName,

				email: item.person.emails?.[0]?.value ?? "",
				phones: item.person.phones?.map((phone) => phone.number) ?? [],
				gender: item.gender,
				birthday: item.person.birthday,

				notes: item.notes,

				smsNotifications: item.smsNotifications,
				// isBlockedApp: item.isBlockedApp,
				// isBlockedCabinet: item.isBlockedCabinet,

				additionalFields: item.additionalFields,

				createdAt: item.createdAt ?? undefined,
			});
		},
		[modelItemById],
	);

	const headerCanEdit = useMemo(
		() => selected.length === 1,
		[selected.length],
	);

	const headerCanDelete = useMemo(
		() => selected.length !== 0,
		[selected.length],
	);

	const headerOnAdd = useCallback(() => {
		setEditingItem({
			status: "active",

			name: "",
			surname: "",
			fatherName: "",

			email: "",
			phones: [""],
			birthday: null,

			notes: "",

			smsNotifications: true,

			additionalFields: {},
		});
	}, []);

	const headerOnEdit = useCallback(() => {
		edit(selected[0]);
	}, [edit, selected]);

	const headerOnDelete = useCallback(() => {
		setShowDeleteModal(true);
	}, []);

	const contentOnEdit = useCallback((item) => edit(item.id), [edit]);

	const contentOnLoadMore = useCallback(() => {}, []);

	const content = useMemo(
		() => (
			<>
				<Header
					filters={headerFilters}
					canEdit={headerCanEdit}
					canDelete={headerCanDelete}
					onChangeFilters={setHeaderFilters}
					onAdd={headerOnAdd}
					onEdit={headerOnEdit}
					onDelete={headerOnDelete}
				/>
				<Content
					selected={selected}
					sort={sort}
					loading={false}
					data={tableData}
					language={headerFilters.language}
					onChangeSelected={setSelected}
					onChangeSort={setSort}
					onEdit={contentOnEdit}
					onLoadMore={contentOnLoadMore}
				/>
			</>
		),
		[
			contentOnEdit,
			contentOnLoadMore,
			headerCanDelete,
			headerCanEdit,
			headerFilters,
			headerOnAdd,
			headerOnDelete,
			headerOnEdit,
			selected,
			sort,
			tableData,
		],
	);

	const companies = useModelSubscribe({}, Company);

	const editModalOnSave = useCallback(
		async (newItem: EditModal.Value.Validated) => {
			if (typeof newItem.id === "number") {
				await Client.update({
					id: newItem.id,
					//  defaultTaxiServiceId: newItem.default,

					// carClass: newItem.carClass,

					person: {
						name: newItem.name,
						surname: newItem.surname,
						fatherName: newItem.fatherName,

						birthday: newItem.birthday,
						emails: newItem.email
							? [{ value: newItem.email, group: 0 }]
							: [],
						phones: newItem.phones.map((number, i) => ({
							number,
							group: i === 0 ? 0 : 1,
						})),
					},
					gender: newItem.gender,
					status: newItem.status,
					notes: newItem.notes,

					// customerToPriorityExecutors,
					// customerToUndesirableExecutors,
					// customerToForbiddenExecutors,

					// isBlockedApp,
					// isBlockedCabinet,
					smsNotifications: newItem.smsNotifications,

					// login,
					// password,

					// additionalFields,
				});
			} else {
				if (newItem.companyId == null) {
					console.log("Company is not chosen");
					return;
				}

				await Client.store({
					companyId: newItem.companyId,
					//  defaultTaxiServiceId: newItem.default,

					// carClass: newItem.carClass,

					person: {
						name: newItem.name,
						surname: newItem.surname,
						fatherName: newItem.fatherName,

						birthday: newItem.birthday,
						emails: newItem.email
							? [{ value: newItem.email, group: 0 }]
							: [],
						phones: newItem.phones.map((number, i) => ({
							number,
							group: i === 0 ? 0 : 1,
						})),
					},
					gender: newItem.gender,
					status: newItem.status,
					notes: newItem.notes,

					// customerToPriorityExecutors,
					// customerToUndesirableExecutors,
					// customerToForbiddenExecutors,

					// isBlockedApp,
					// isBlockedCabinet,
					smsNotifications: newItem.smsNotifications,

					// login,
					// password,

					// additionalFields,
				});

				// if (newDispatcher)
				// 	await Promise.all(
				// 		newItem.passportFiles.map((file) =>
				// 			FileService.upload(file, {
				// 				dispatcherId: newDispatcher.id,
				// 			}),
				// 		),
				// 	);
			}

			setEditingItem(null);
		},
		[companies?.cache],
	);

	const editModalOnCancel = useCallback(() => {
		setEditingItem(null);
	}, []);

	const deleteModalOnConfirm = useCallback(async () => {
		setShowDeleteModal(false);

		await Client.destroy(selected);

		setSelected([]);
	}, [selected]);

	const deleteModalOnCancel = useCallback(() => {
		setShowDeleteModal(false);
	}, []);

	useEffect(() => {
		Client.deprecateAll();
	}, []);

	return (
		<Root sizes="auto! 1fr" gaps="16px" maxedWidth maxedHeight>
			{content}
			{editingItem && (
				<EditModal
					value={editingItem}
					language={settingsLanguage}
					onCancel={editModalOnCancel}
					onSave={editModalOnSave}
				/>
			)}
			{showDeleteModal && (
				<DeleteModal
					onCancel={deleteModalOnCancel}
					onConfirm={deleteModalOnConfirm}
				/>
			)}
		</Root>
	);
};

export default Clients;
