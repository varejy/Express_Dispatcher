import React, { Dispatch, FC, useMemo } from "react";
import { Option } from "uikit";
import useModelSubscribe from "../../../../../../../../../../../../../../hooks/useModelSubscribe";
import Dispatcher from "../../../../../../../../../../../../../../services/Dispatcher";
import LabeledField from "../../../../../../../../../../../../../../components/LabeledField";
import MultiSelectWithModal from "../../../../../../../../../../../../../../components/MultiSelectWithModal";

const Users: FC<Users.Props> = ({ value, disabled, onChange }) => {
	const data = useModelSubscribe({}, Dispatcher);
	const items = useMemo(() => data?.cache ?? [], [data?.cache]);

	const options = useMemo<Option<number>[]>(
		() =>
			items.map((item) => ({
				key: item.id,
				value: item.id,
				label: `${item.person?.lastName ?? ""} ${
					item.person?.firstName ?? ""
				} ${item.person?.fatherName ?? ""}`.trim(),
			})),
		[items],
	);

	return (
		<LabeledField label="Пользователи">
			<MultiSelectWithModal
				value={value}
				disabled={disabled}
				title="Пользователи"
				options={options}
				onChange={
					onChange as unknown as Dispatch<MultiSelectWithModal.Value>
				}
			/>
		</LabeledField>
	);
};

declare namespace Users {
	type Value = number[];

	interface Props {
		value: Value;

		disabled: boolean;

		onChange: Dispatch<Value>;
	}
}

export default Users;
