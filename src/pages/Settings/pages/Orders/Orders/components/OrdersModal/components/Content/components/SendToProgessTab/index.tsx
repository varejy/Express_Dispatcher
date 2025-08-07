import React, { Dispatch } from "react";
import { Column } from "uikit";
import Language from "../../../../../../../../../../../services/Language";
import TabRoot from "../TabRoot";
import CheckBoxContainer from "./components/CheckBoxContainer";

const SendToProgressTab = ({ visible }: SendToProgressTab.PropsBase) => (
	<TabRoot hasPaddings visible={visible}>
		<Column gaps="20px*">
			<CheckBoxContainer label="Свой заказ / своя машина" />
			<CheckBoxContainer label="Свой заказ / чужая машина" />
			<CheckBoxContainer label="Чужой заказ / своя машина" />
		</Column>
	</TabRoot>
);

declare namespace SendToProgressTab {
	interface PropsBase {
		value?: string;
		visible: boolean;
		language: Language;
		onChange: Dispatch<string>;
	}
}

export default SendToProgressTab;
