/* eslint-disable no-param-reassign */
/* eslint-disable no-shadow */

import React, { RefAttributes, useState } from "react";
import { Column, react } from "uikit";
import { noop } from "lodash";
import InternalController from "./Controller";
import ModelTable from "./components/ModelTable";
import Language from "../../../../../../../../../../../services/Language";
import TabRoot from "../../../../../../Users/components/EditModal/components/Content/components/TabRoot";
import Dispatcher from "../../../../../../../../../../../services/Dispatcher";
import File from "../../../../../../../../../../../services/File";

const HistoryTab = react.withController<
	HistoryTab.PropsBase,
	HistoryTab.Controller
>(({ value, visible, language, files }) => {
	const [sort, setSort] = useState<ModelTable.Sort>({});

	return (
		<TabRoot hasPaddings={false} visible={visible}>
			<Column sizes="1fr" maxedWidth maxedHeight>
				<ModelTable
					sort={sort}
					loading={false}
					data={value}
					files={files}
					language={language}
					onChangeSort={setSort}
					onLoadMore={noop}
				/>
			</Column>
		</TabRoot>
	);
}, InternalController);

declare namespace HistoryTab {
	type Ref = InternalController | null;

	type Controller = InternalController;

	type Value = Dispatcher.History;

	interface PropsBase {
		value: Value;

		visible: boolean;
		language: Language;
		files: File.Model[];
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default HistoryTab;
