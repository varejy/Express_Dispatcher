import React, { FC } from "react";
import { CheckBoxWithContent } from "uikit";
import { useTranslation } from "react-i18next";
import useObjectEditor from "../../../../../../../../../../../../../../../hooks/useObjectEditor";
import Client from "../../../../../../../../../../../../../../../services/Client";

declare namespace SMSNotifications {
	interface Value extends Pick<Client.Model, "smsNotifications"> {}

	interface Props {
		value: Value;

		onChange: (value: Value) => void;
	}
}

const SMSNotifications: FC<SMSNotifications.Props> = ({ value, onChange }) => {
	const { t } = useTranslation();

	const valueEditor = useObjectEditor(value, onChange);
	const smsNotifications = valueEditor.useGetter("smsNotifications");
	const setSMSNotifications = valueEditor.useSetter("smsNotifications");

	return (
		<CheckBoxWithContent
			gap="10px"
			value={smsNotifications}
			onChange={setSMSNotifications}
		>
			{t(`mainPage.customers.clients.options.smsNotification`)}
		</CheckBoxWithContent>
	);
};

export default SMSNotifications;
