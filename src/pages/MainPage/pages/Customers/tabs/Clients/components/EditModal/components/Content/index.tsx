/* eslint-disable no-shadow */

import React, { Dispatch, RefAttributes, useCallback, useMemo } from "react";
import { react, useRefWithSetter } from "uikit";
import Root from "./components/Root";
import MainTab from "./components/tabs/MainTab";
import Language from "../../../../../../../../../../services/Language";
import InternalController from "./Controller";
import useObjectEditor from "../../../../../../../../../../hooks/useObjectEditor";
import FilesTab from "./components/tabs/FilesTab";
import EditModal from "../..";
import Client from "../../../../../../../../../../services/Client";
import OptionsTab from "./components/tabs/OptionsTab";
import AddressesTab from "./components/tabs/AddressesTab";

declare namespace Content {
	type Ref = InternalController | null;

	type Controller = InternalController;

	type Value = MainTab.Value & OptionsTab.Value & AddressesTab.Value;

	interface PropsBase {
		value: Value;

		type: EditModal.Tab;
		language: Language;
		history: Client.History;

		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

const Content = react.withController<Content.PropsBase, Content.Controller>(
	({ controller, value, type, language, history, onChange }) => {
		const [mainTabRef, setMainTabRef] =
			useRefWithSetter<MainTab.Ref | null>(null);
		const [optionsTabRef, setOptionsTabRef] =
			useRefWithSetter<OptionsTab.Ref | null>(null);

		controller.setContext({ mainTabRef, optionsTabRef });

		const valueEditor = useObjectEditor(value, onChange);
		const assigner = valueEditor.useAssigner();

		const content = useMemo(
			() => (
				<>
					<MainTab
						ref={setMainTabRef}
						value={valueEditor.value}
						visible={type === "main"}
						onChange={assigner}
					/>
					<OptionsTab
						ref={setOptionsTabRef}
						value={valueEditor.value}
						visible={type === "options"}
						onChange={assigner}
					/>
					<AddressesTab
						value={valueEditor.value}
						onChange={assigner}
						visible={type === "addresses"}
					/>
					{/* <OrdersTab
						value={ordersTabValue}
						visible={type === "orders"}
						onChange={anyTabOnChange}
					/> */}
					{/* <TransactionsTab
						value={transactionsTabValue}
						visible={type === "transactions"}
						onChange={anyTabOnChange}
					/> */}
					{/* <RatingTab
						value={ratingTabValue}
						visible={type === "rating"}
						onChange={anyTabOnChange}
					/> */}
					{/* <FilesTab
						value={filesTabValue}
						visible={type === "files"}
						onChange={anyTabOnChange}
					/> */}
					{/* <ExecutorsTab
						value={filesTabValue}
						visible={type === "files"}
						onChange={anyTabOnChange}
					/> */}
					{/* <HistoryTab
						value={history}
						visible={type === "history"}
						language={language}
					/> */}
					{/* <AccessTab
						value={accessTabValue}
						visible={type === "access"}
						currentIP={currentIP}
						onChange={anyTabOnChange}
					/> */}
				</>
			),
			[setMainTabRef, valueEditor.value, type, assigner],
		);

		return <Root>{content}</Root>;
	},
	InternalController,
);

export default Content;
