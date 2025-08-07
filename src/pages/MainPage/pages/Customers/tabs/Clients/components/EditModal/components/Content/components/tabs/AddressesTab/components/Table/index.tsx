import React, { FC } from "react";
import { CheckBox, Flex } from "uikit";
import { useTranslation } from "react-i18next";
import LightTable from "../../../../../../../../../../../../../../../components/LightTable";
import TableSortMethod from "../../../../../../../../../../../../../../../types/SortMethod";

declare namespace AddressTable {
	interface Row {
		key: string;
		rideNumber: number;

		settlement: string;
		street: string;
		house: string;
	}

	type Sort = TableSortMethod<keyof AddressTable.Row>;

	export interface Props {
		data: Row[];

		sort: Sort;
		onSortChange: (sort: Sort) => void;

		defaultAddress?: string;
		onChangeDefaultAddress: (addressHash: string) => void;
	}
}

const AddressTable: FC<AddressTable.Props> = ({
	data,

	sort,
	onSortChange,

	defaultAddress,
	onChangeDefaultAddress,
}) => {
	const { t } = useTranslation();

	return (
		<LightTable
			data={data}
			sortColumn={sort.column}
			sortType={sort.type}
			onSortColumn={(dataKey, type) => {
				onSortChange({
					column: dataKey as keyof AddressTable.Row,
					type,
				});
			}}
		>
			<LightTable.Column width={100}>
				<LightTable.HeaderCell>
					<Flex justify="center" align="center">
						{t(`mainPage.customers.clients.addresses.main`)}
					</Flex>
				</LightTable.HeaderCell>

				<LightTable.Cell>
					{(rowData) => (
						<Flex justify="center" align="center">
							<CheckBox
								value={
									(rowData as AddressTable.Row).key ===
									defaultAddress
								}
								onChange={(isCheck) => {
									if (isCheck)
										onChangeDefaultAddress(
											(rowData as AddressTable.Row).key,
										);
								}}
							/>
						</Flex>
					)}
				</LightTable.Cell>
			</LightTable.Column>

			<LightTable.Column flexGrow={0.2} sortable>
				<LightTable.HeaderCell>
					{t(`mainPage.customers.clients.addresses.rideCount`)}
				</LightTable.HeaderCell>

				<LightTable.Cell dataKey="rideCount">
					{(rowData) => (rowData as AddressTable.Row).rideNumber}
				</LightTable.Cell>
			</LightTable.Column>

			<LightTable.Column flexGrow={0.3} sortable>
				<LightTable.HeaderCell>
					{t(`mainPage.customers.clients.addresses.settlement`)}
				</LightTable.HeaderCell>

				<LightTable.Cell dataKey="settlement">
					{(rowData) => (rowData as AddressTable.Row).settlement}
				</LightTable.Cell>
			</LightTable.Column>

			<LightTable.Column flexGrow={0.7} sortable>
				<LightTable.HeaderCell>
					{t(`mainPage.customers.clients.addresses.street`)}
				</LightTable.HeaderCell>

				<LightTable.Cell dataKey="street">
					{(rowData) => (rowData as AddressTable.Row).street}
				</LightTable.Cell>
			</LightTable.Column>

			<LightTable.Column flexGrow={0.3} sortable>
				<LightTable.HeaderCell>
					{t(`mainPage.customers.clients.addresses.house`)}
				</LightTable.HeaderCell>

				<LightTable.Cell dataKey="house">
					{(rowData) => (rowData as AddressTable.Row).house}
				</LightTable.Cell>
			</LightTable.Column>
		</LightTable>
	);
};

export default AddressTable;
