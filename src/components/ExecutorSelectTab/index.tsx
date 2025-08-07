/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable no-param-reassign */
/* eslint-disable no-shadow */

import React, { Dispatch, RefAttributes, memo, useMemo, useState } from "react";
import { Column, react } from "uikit";
import { noop } from "lodash";
import InternalController from "./Controller";
import ModelTable from "./components/ModelTable";
import useObjectEditor from "../../hooks/useObjectEditor";
import useTaxiServiceIdsDecoder from "../../hooks/useTaxiServiceIdsDecoder";
import Executor from "../../services/Executor";
import Root from "./components/Root";
import useModelSubscribe from "../../hooks/useModelSubscribe";
import Language from "../../services/Language";

const ExecutorSelectTab = memo(
	react.withController<
		ExecutorSelectTab.PropsBase,
		ExecutorSelectTab.Controller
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

			const [filters, setFilters] = useState<ModelTable.Props["filters"]>(
				{
					companyIds: ["all"],
					taxiServiceIds: ["all"],
					language,
					search: "",
				},
			);

			const decodeTaxiServiceIds = useTaxiServiceIdsDecoder({
				allowedTaxiServiceIds,
			});

			const [sort, setSort] = useState<ModelTable.Sort>({});

			const modelSubscriptionOptions =
				useMemo<Executor.SubscribeOptions>(() => {
					const result: Executor.SubscribeOptions = {
						taxiServiceIds: decodeTaxiServiceIds(
							filters.companyIds,
							filters.taxiServiceIds,
						),
						language: filters.language,
						query: filters.search,
					};

					if (sort.column && sort.type)
						result.order = {
							[sort.column as keyof Executor.SubscribeOptions["order"]]:
								sort.type,
						};

					return result;
				}, [
					decodeTaxiServiceIds,
					filters.companyIds,
					filters.language,
					filters.search,
					filters.taxiServiceIds,
					sort.column,
					sort.type,
				]);

			const data = useModelSubscribe(modelSubscriptionOptions, Executor);

			const items = useMemo(() => data?.cache ?? [], [data?.cache]);

			const tableOnChangeSelected = valueEditor.useSetter("executorIds");

			return (
				<Root hasPaddings={false} visible={visible}>
					<Column sizes="1fr" maxedWidth maxedHeight>
						<ModelTable
							filters={filters}
							selected={valueEditor.get("executorIds")}
							sort={sort}
							disabled={disabled}
							loading={false}
							data={items}
							language={filters.language}
							allowedTaxiServiceIds={allowedTaxiServiceIds}
							onChangeFilters={setFilters}
							onChangeSelected={tableOnChangeSelected}
							onChangeSort={setSort}
							onLoadMore={noop}
						/>
					</Column>
				</Root>
			);
		},
		InternalController,
	),
);

declare namespace ExecutorSelectTab {
	type Ref = InternalController | null;

	type Controller = InternalController;

	interface Value {
		executorIds: number[];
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

export default ExecutorSelectTab;
