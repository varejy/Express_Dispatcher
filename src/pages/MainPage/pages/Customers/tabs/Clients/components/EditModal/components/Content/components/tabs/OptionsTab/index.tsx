/* eslint-disable no-shadow */

import React, { Dispatch, RefAttributes } from "react";
import { Column, react } from "uikit";
import { useTranslation } from "react-i18next";
import useObjectEditor from "../../../../../../../../../../../../../hooks/useObjectEditor";
import InternalController from "./Controller";
import TabRoot from "../../TabRoot";
import SMSNotifications from "./components/SMSNotification";
import FieldsContainer from "../../../../../../../../../../../../../components/FieldsContainer";

declare namespace OptionsTab {
	type Ref = InternalController | null;

	type Controller = InternalController;

	interface Value extends SMSNotifications.Value {
		id?: number;
	}

	interface PropsBase {
		visible: boolean;

		value: Value;
		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

const OptionsTab = react.withController<
	OptionsTab.PropsBase,
	OptionsTab.Controller
>(({ value, visible, onChange }) => {
	const { t } = useTranslation();

	const valueEditor = useObjectEditor(value, onChange);
	const picker = valueEditor.usePicker(["smsNotifications"]);
	const assigner = valueEditor.useAssigner();

	return (
		<TabRoot hasPaddings visible={visible}>
			<Column sizes="auto!*" gaps="19px*" maxedWidth maxedHeight>
				<FieldsContainer
					label={
						t(`mainPage.customers.clients.options.permissions`) ||
						"Permissions"
					}
				>
					<SMSNotifications value={picker} onChange={assigner} />
				</FieldsContainer>
			</Column>
		</TabRoot>
	);
}, InternalController);

export default OptionsTab;
