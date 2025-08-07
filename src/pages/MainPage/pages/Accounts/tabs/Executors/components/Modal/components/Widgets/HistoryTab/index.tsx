import { Column } from "uikit";
import React, { useEffect, useState } from "react";
import HistoryTab from "./HistoryTab";
import { UseCreateFormReturn } from "../../../../../../../../../../../hooks/useCreateForm";
import { ExecutorSchema } from "../../..";
import { useTypedSelector } from "../../../../../../../../../../../redux/store";
import getExecutorHistory from "../../../../../../../../../../../redux/services/Accounts/Executors/getExecutorHistory";

interface Props {
	form: UseCreateFormReturn<ExecutorSchema>;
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
			if (id) setHistory(await getExecutorHistory(id));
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
