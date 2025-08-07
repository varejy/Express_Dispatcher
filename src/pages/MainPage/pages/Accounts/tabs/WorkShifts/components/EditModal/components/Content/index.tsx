/* eslint-disable no-shadow */

import React, { Dispatch, RefAttributes, useMemo } from "react";
import { react, useRefWithSetter } from "uikit";
import Root from "./components/Root";
import MainTab from "./components/MainTab";
import Language from "../../../../../../../../../../services/Language";
import InternalController from "./Controller";
import useObjectEditor from "../../../../../../../../../../hooks/useObjectEditor";
import HistoryTab from "./components/HistoryTab";
import ExecutorSelectTab from "../../../../../../../../../../components/ExecutorSelectTab";
import SchedulesTab from "./components/SchedulesTab";
import useTaxiServiceIdsDecoder from "../../../../../../../../../../hooks/useTaxiServiceIdsDecoder";

const Content = react.withController<Content.PropsBase, Content.Controller>(
	({ controller, value, type, disabled, language, history, onChange }) => {
		const [mainTabRef, setMainTabRef] =
			useRefWithSetter<MainTab.Ref | null>(null);

		controller.setContext({ mainTabRef });

		const decodeTaxiServiceIds = useTaxiServiceIdsDecoder();

		const valueEditor = useObjectEditor(value, onChange);

		const companyIds = valueEditor.useGetter("companyIds");
		const taxiServiceIds = valueEditor.useGetter("taxiServiceIds");

		const decodedTaxiServiceIds = useMemo(
			() => decodeTaxiServiceIds(companyIds, taxiServiceIds),
			[companyIds, decodeTaxiServiceIds, taxiServiceIds],
		);

		const mainTabValue = valueEditor.usePicker([
			"companyIds",
			"taxiServiceIds",
			"name",
			"openAndCloseType",
			"isSpentMinuteRangeEnabled",
			"maximumMinutesSpent",
			"minimumMinutesSpent",
			"isLunchTimeEnabled",
			"lunchTime",
			"isSchedulesEnabled",
			"default",
			"description",
		]);

		const schedulesTabValue = valueEditor.usePicker([
			"isSchedulesEnabled",
			"schedules",
		]);

		const executorSelectTabValue = valueEditor.usePicker(["executorIds"]);

		const anyTabOnChange = valueEditor.useAssigner();

		const content = useMemo(
			() => (
				<>
					<MainTab
						ref={setMainTabRef}
						value={mainTabValue}
						disabled={disabled}
						visible={type === "main"}
						language={language}
						onChange={anyTabOnChange}
					/>
					<SchedulesTab
						value={schedulesTabValue}
						disabled={disabled}
						visible={type === "schedules"}
						language={language}
						onChange={anyTabOnChange}
					/>
					<ExecutorSelectTab
						value={executorSelectTabValue}
						disabled={disabled}
						visible={type === "executor-select"}
						language={language}
						allowedTaxiServiceIds={decodedTaxiServiceIds}
						onChange={anyTabOnChange}
					/>
					<HistoryTab
						value={history}
						visible={type === "history"}
						language={language}
					/>
				</>
			),
			[
				setMainTabRef,
				mainTabValue,
				type,
				language,
				anyTabOnChange,
				schedulesTabValue,
				executorSelectTabValue,
				disabled,
				decodedTaxiServiceIds,
				history,
			],
		);

		return <Root>{content}</Root>;
	},
	InternalController,
);

declare namespace Content {
	type Ref = InternalController | null;

	type Controller = InternalController;

	type Type = "main" | "schedules" | "executor-select" | "history";

	interface Value
		extends MainTab.Value,
			SchedulesTab.Value,
			ExecutorSelectTab.Value {}

	interface PropsBase {
		value: Value;

		type: Type;
		disabled: boolean;
		language: Language;
		history: HistoryTab.Value;

		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default Content;
