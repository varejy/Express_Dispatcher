import { Column } from "uikit";
import React, { useEffect, useState } from "react";
import HistoryTab from "./HistoryTab";
import { UseCreateFormReturn } from "../../../../../../../../../../../hooks/useCreateForm";
import { TransportSchema } from "../../..";
import { useTypedSelector } from "../../../../../../../../../../../redux/store";
import getTransportHistory from "../../../../../../../../../../../redux/services/Accounts/Transports/getTransportHistory";

interface Props {
	form: UseCreateFormReturn<TransportSchema>;
	validation: any;
	[key: string]: any;
}
export default function EventsWidget({ form, validation }: Props) {
	const [history, setHistory] = useState([]);
	const settingsLanguage = useTypedSelector(
		(state) => state.settings.map.mapLanguage,
	);

	const id = form.getValues()?.id;

	useEffect(() => {
		(async () => {
			if (id) setHistory(await getTransportHistory(id));
		})();
	}, [id]);
	return (
		<Column gaps="15px*" style={{ height: "100%" }}>
			<HistoryTab
				value={history}
				visible={true}
				language={settingsLanguage}
				files={[]}
			/>
		</Column>
	);
}
