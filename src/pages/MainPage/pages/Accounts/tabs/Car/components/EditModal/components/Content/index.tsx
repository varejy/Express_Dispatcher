/* eslint-disable no-shadow */

import React, { Dispatch, RefAttributes, useMemo } from "react";
import { react, useRefWithSetter } from "uikit";
import Root from "./components/Root";
import MainTab from "./components/MainTab";
import Language from "../../../../../../../../../../services/Language";
import InternalController from "./Controller";
import useObjectEditor from "../../../../../../../../../../hooks/useObjectEditor";
import FilesTab from "./components/FilesTab";
import HistoryTab from "./components/HistoryTab";
import ExecutorSelectTab from "../../../../../../../../../../components/ExecutorSelectTab";

const Content = react.withController<Content.PropsBase, Content.Controller>(
	({ controller, value, type, disabled, language, history, onChange }) => {
		const [mainTabRef, setMainTabRef] =
			useRefWithSetter<MainTab.Ref | null>(null);

		controller.setContext({ mainTabRef });

		const valueEditor = useObjectEditor(value, onChange);

		const mainTabValue = valueEditor.usePicker([
			"carColorId",
			"carBaseTypeId",
			"carBodyTypeId",
			"carBrandId",
			"carModelId",
			"carClassId",
			"parkNumber",
			"registrationNumber",
			"vehicleIdentificationNumber",
			"manufactureYear",
			"passengerSeats",
			"taxiServiceId",
			"carParkId",
			"responsibleDispatcherId",
			"notes",
		]);

		const executorSelectTabValue = valueEditor.usePicker(["executorIds"]);

		const taxiServiceId = valueEditor.useGetter("taxiServiceId");

		const filesTabValue = valueEditor.usePicker([
			"otherFiles",
			"transportFiles",
			"registrationCertificateFiles",
			"insuranceFiles",
			"licenseCardFiles",
		]);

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
					<ExecutorSelectTab
						value={executorSelectTabValue}
						disabled={disabled}
						visible={type === "executors"}
						language={language}
						allowedTaxiServiceIds={
							typeof taxiServiceId === "number"
								? [taxiServiceId]
								: []
						}
						onChange={anyTabOnChange}
					/>
					<FilesTab
						value={filesTabValue}
						disabled={disabled}
						visible={type === "files"}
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
				disabled,
				type,
				language,
				anyTabOnChange,
				executorSelectTabValue,
				taxiServiceId,
				filesTabValue,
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

	type Type =
		| "main"
		| "options"
		| "additional-data"
		| "executors"
		| "files"
		| "history";

	type Value = MainTab.Value & ExecutorSelectTab.Value & FilesTab.Value;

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
