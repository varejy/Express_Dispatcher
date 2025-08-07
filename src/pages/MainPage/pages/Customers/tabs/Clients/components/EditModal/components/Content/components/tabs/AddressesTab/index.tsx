/* eslint-disable no-shadow */

import React, { FC, useEffect, useMemo, useState } from "react";
import { Column } from "uikit";
import TabRoot from "../../TabRoot";
import usePopularAddresses from "./usePopularAddressesSubscription";
import AddressTable from "./components/Table";
import Client from "../../../../../../../../../../../../../services/Client";
import useObjectEditor from "../../../../../../../../../../../../../hooks/useObjectEditor";

declare namespace AddressesTab {
	interface Value extends Pick<Client.Model, "additionalFields"> {
		id?: number;
	}

	interface Props {
		visible: boolean;

		value: Value;
		onChange: (value: Value) => void;
	}
}

const AddressesTab: FC<AddressesTab.Props> = ({ value, visible, onChange }) => {
	const addresses = usePopularAddresses(
		useMemo(() => ({ customerId: value.id }), [value.id]),
	);

	const [sort, setSort] = useState<AddressTable.Sort>({
		column: "rideNumber",
		type: "asc",
	});

	const tableData = useMemo<AddressTable.Row[]>(() => {
		const order = sort.type === "asc" ? 1 : -1;

		return addresses
			.map((address) => ({
				key: address.key,
				rideNumber: address.rideNumber,

				street: [
					address.address.streetType,
					address.address.street,
				].join(" "),
				settlement: [
					address.address.settlementType,
					address.address.settlement,
				].join(" "),
				house: address.address.house || "",
			}))
			.sort((a, b) => {
				const column1 = a[sort.column];
				const column2 = b[sort.column];

				const comparison =
					typeof column1 === "number" && typeof column2 === "number"
						? column1 - column2
						: String(column1).localeCompare(String(column2));

				return comparison * order;
			});
	}, [addresses, sort.column, sort.type]);

	const valueEditor = useObjectEditor(value, onChange);
	const setDefaultAddress = valueEditor
		.usePropertyEditor("additionalFields")
		.useSetter("defaultAddress");

	return (
		<TabRoot hasPaddings={false} visible={visible}>
			<Column sizes="auto!*" maxedWidth maxedHeight>
				<AddressTable
					data={tableData}
					sort={sort}
					onSortChange={setSort}
					defaultAddress={value.additionalFields.defaultAddress}
					onChangeDefaultAddress={setDefaultAddress}
				/>
			</Column>
		</TabRoot>
	);
};

export default AddressesTab;
