/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable no-param-reassign */
/* eslint-disable no-shadow */

import React, {
	Dispatch,
	Key,
	RefAttributes,
	memo,
	useCallback,
	useMemo,
	useState,
} from "react";
import { Column, react } from "uikit";
import InternalController from "./Controller";
import useObjectEditor from "../../hooks/useObjectEditor";
import useTaxiServiceIdsDecoder from "../../hooks/useTaxiServiceIdsDecoder";
import useModelSubscribe from "../../hooks/useModelSubscribe";
import Language from "../../services/Language";
import Header from "./components/Header";
import TableSelect from "../TableSelect";
import Root from "./components/Root";
import Dispatcher from "../../services/Dispatcher";
import LightTable from "../LightTable";
import mapByKey from "../../utils/mapByKey";
import TaxiService from "../../services/TaxiService";

const defaultColumnIds = ["fullName", "role", "alias", "access"];

const DispatcherSelectTab = memo(
	react.withController<
		DispatcherSelectTab.PropsBase,
		DispatcherSelectTab.Controller
	>(
		({
			value,
			disabled,
			visible,
			language,
			allowedTaxiServiceIds,
			onChange,
		}) => {
			const valueEditor = useObjectEditor(value, onChange);

			const [filters, setFilters] = useState<Header.Filters.Value>({
				companyIds: ["all"],
				taxiServiceIds: ["all"],
				statuses: ["active", "blocked", "dismissed"],
				language,
				search: "",
			});

			const decodeTaxiServiceIds = useTaxiServiceIdsDecoder();

			const taxiServiceData = useModelSubscribe({}, TaxiService);

			const taxiServices = useMemo(
				() => taxiServiceData?.cache ?? [],
				[taxiServiceData?.cache],
			);

			const taxiServiceById = useMemo(
				() => mapByKey(taxiServices, "id"),
				[taxiServices],
			);

			const [sort, setSort] = useState<TableSelect.Sort>({});
			const [columIds, setColumnIds] =
				useState<string[]>(defaultColumnIds);

			const modelSubscriptionOptions =
				useMemo<Dispatcher.SubscribeOptions>(() => {
					const result: Dispatcher.SubscribeOptions = {
						taxiServiceIds: decodeTaxiServiceIds(
							filters.companyIds,
							filters.taxiServiceIds,
						),
						statuses: filters.statuses,
						language: filters.language,
						query: filters.search,
					};

					if (sort.column && sort.type)
						result.order = {
							[sort.column as keyof Dispatcher.SubscribeOptions["order"]]:
								sort.type,
						};

					return result;
				}, [
					decodeTaxiServiceIds,
					filters.companyIds,
					filters.language,
					filters.search,
					filters.statuses,
					filters.taxiServiceIds,
					sort.column,
					sort.type,
				]);

			const data = useModelSubscribe(
				modelSubscriptionOptions,
				Dispatcher,
			);

			const items = useMemo(() => data?.cache ?? [], [data?.cache]);

			const tableSelectValue = valueEditor.useGetter("dispatcherIds");
			const tableSelectOnChange = valueEditor.useSetter("dispatcherIds");

			const tableSelectOptions = useMemo(
				() => items.map((item) => ({ key: item.id, ...item })),
				[items],
			);

			const tableSelectIsOptionActive = useCallback(
				(option: TableSelect.Option<Dispatcher.Model>) =>
					option.status === "active",
				[],
			);

			const tableSelectColumns = useMemo<TableSelect.Column[]>(
				() => [
					{
						id: "fullName",
						name: "ФИО",
						render: () => (
							<LightTable.Column flexGrow={1} sortable>
								<LightTable.HeaderCell verticalAlign="middle">
									ФИО
								</LightTable.HeaderCell>
								<LightTable.Cell
									verticalAlign="middle"
									dataKey="fullName"
								>
									{(item) =>
										`${item.person.lastName ?? ""} ${
											item.person.firstName ?? ""
										} ${
											item.person.fatherName ?? ""
										}`.trim()
									}
								</LightTable.Cell>
							</LightTable.Column>
						),
					},
					{
						id: "role",
						name: "Должность",
						render: () => (
							<LightTable.Column width={140} sortable>
								<LightTable.HeaderCell>
									Должности
								</LightTable.HeaderCell>
								<LightTable.Cell dataKey="role">
									{(rowData) =>
										rowData.roles
											?.map((role) => role.name)
											.join(", ") ?? ""
									}
								</LightTable.Cell>
							</LightTable.Column>
						),
					},

					{
						id: "alias",
						name: "Позывной",
						render: () => (
							<LightTable.Column width={200} sortable>
								<LightTable.HeaderCell verticalAlign="middle">
									Позывной
								</LightTable.HeaderCell>
								<LightTable.Cell
									verticalAlign="middle"
									dataKey="alias"
								>
									{(item) => item.alias}
								</LightTable.Cell>
							</LightTable.Column>
						),
					},

					{
						id: "access",
						name: "Доступ",
						render: () => (
							<LightTable.Column flexGrow={1} sortable>
								<LightTable.HeaderCell verticalAlign="middle">
									Доступ
								</LightTable.HeaderCell>
								<LightTable.Cell
									verticalAlign="middle"
									dataKey="taxiService"
								>
									{(item) => (
										<div
											style={{
												textOverflow: "ellipsis",
												overflow: "hidden",
												whiteSpace: "nowrap",
											}}
										>
											{(item.taxiServiceIds as number[])
												.map(
													(taxiServiceId) =>
														taxiServiceById[
															taxiServiceId
														]?.settlement[
															language
														] ?? "",
												)
												.filter(
													(taxiServiceName) =>
														taxiServiceName,
												)
												.join(", ")}
										</div>
									)}
								</LightTable.Cell>
							</LightTable.Column>
						),
					},
				],
				[language, taxiServiceById],
			);

			return (
				<Root hasPaddings={false} visible={visible}>
					<Column sizes="auto! 1fr" maxedWidth maxedHeight>
						<Header
							filters={filters}
							allowedTaxiServiceIds={allowedTaxiServiceIds}
							onChangeFilters={setFilters}
						/>
						<TableSelect
							value={tableSelectValue}
							sort={sort}
							columnIds={columIds}
							disabled={disabled}
							options={tableSelectOptions}
							defaultColumnIds={defaultColumnIds}
							isOptionActive={tableSelectIsOptionActive}
							Columns={tableSelectColumns}
							onChange={
								tableSelectOnChange as (value: Key[]) => void
							}
							onChangeSort={setSort}
							onChangeColumnIds={setColumnIds}
						/>
					</Column>
				</Root>
			);
		},
		InternalController,
	),
);

declare namespace DispatcherSelectTab {
	type Ref = InternalController | null;

	type Controller = InternalController;

	interface Value {
		dispatcherIds: number[];
	}

	interface PropsBase {
		value: Value;

		disabled: boolean;
		visible: boolean;
		language: Language;
		allowedTaxiServiceIds: number[];

		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default DispatcherSelectTab;
