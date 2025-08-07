import moment from "moment";
import React, { Dispatch, FC, useCallback } from "react";
import { CheckBox, ToggleButton, Row, Icon, theme } from "uikit";
import Map from "../../../../../../../../../../redux/services/Map";
import TaxiService from "../../../../../../../../../../services/TaxiService";
import Company from "../../../../../../../../../../services/Company";
import LightTable from "../../../../../../../../../../components/LightTable";
import { VisibleTableColumns } from "../../../../../../../../../../redux/reducers/TableColumns";

const ObjectGroupTable: FC<ObjectGroupTable.Props> = ({
	columns,
	selected,
	data,
	language,
	taxiServices,
	companies,

	onChangeSelected,

	...tableProps
}) => {
	const renderColumn = useCallback(
		(column: VisibleTableColumns["objectGroups"][number]) => {
			switch (column) {
				case "checkbox":
					return (
						<LightTable.Column width={36}>
							<LightTable.HeaderCell verticalAlign="middle">
								<CheckBox
									value={
										selected.length === data.length &&
										data.length !== 0
									}
									onChange={(value) =>
										onChangeSelected(
											value
												? data.map((item) => item.id)
												: [],
										)
									}
								/>
							</LightTable.HeaderCell>
							<LightTable.Cell verticalAlign="middle">
								{(rowData) => (
									<CheckBox
										value={selected.includes(rowData.id)}
									/>
								)}
							</LightTable.Cell>
						</LightTable.Column>
					);

				case "active":
					return (
						<LightTable.Column width={90}>
							<LightTable.HeaderCell verticalAlign="middle">
								Активность
							</LightTable.HeaderCell>
							<LightTable.Cell verticalAlign="middle">
								{(rowData) => (
									<div
										onClick={(event) =>
											event.stopPropagation()
										}
									>
										<ToggleButton.ToggleButton
											value={rowData.status}
											onChange={(value) => {
												Map.LocalObjectGroup.update({
													...(rowData as Map.LocalObjectGroup.Modified),
													status: value,
												});
											}}
										/>
									</div>
								)}
							</LightTable.Cell>
						</LightTable.Column>
					);

				case "name":
					return (
						<LightTable.Column flexGrow={1} sortable>
							<LightTable.HeaderCell verticalAlign="middle">
								Название
							</LightTable.HeaderCell>
							<LightTable.Cell
								verticalAlign="middle"
								dataKey="fields.title"
							>
								{(rowData) => rowData.fields[language].title}
							</LightTable.Cell>
						</LightTable.Column>
					);

				case "company":
					return (
						<LightTable.Column width={120} sortable>
							<LightTable.HeaderCell verticalAlign="middle">
								Компания
							</LightTable.HeaderCell>
							<LightTable.Cell
								verticalAlign="middle"
								dataKey="company"
							>
								{(rowData) => {
									const companyId = taxiServices?.find(
										(taxiService) =>
											taxiService.id ===
											rowData.taxiServiceId,
									)?.company.id;

									return (
										companies?.find(
											(company) =>
												company.id === companyId,
										)?.name[language] ?? ""
									);
								}}
							</LightTable.Cell>
						</LightTable.Column>
					);

				case "branch":
					return (
						<LightTable.Column width={120} sortable>
							<LightTable.HeaderCell verticalAlign="middle">
								Филиал
							</LightTable.HeaderCell>
							<LightTable.Cell
								verticalAlign="middle"
								dataKey="taxiService"
							>
								{(rowData) =>
									taxiServices?.find(
										(taxiService) =>
											taxiService.id ===
											rowData.taxiServiceId,
									)?.settlement[language] ?? ""
								}
							</LightTable.Cell>
						</LightTable.Column>
					);

				case "createdAt":
					return (
						<LightTable.Column width={120} sortable>
							<LightTable.HeaderCell verticalAlign="middle">
								Дата создания
							</LightTable.HeaderCell>
							<LightTable.Cell
								verticalAlign="middle"
								dataKey="createdAt"
							>
								{(rowData) =>
									moment(rowData.createdAt).format(
										"DD.MM.YYYY",
									)
								}
							</LightTable.Cell>
						</LightTable.Column>
					);

				case "properties":
					return (
						<LightTable.Column width={100}>
							<LightTable.HeaderCell verticalAlign="middle">
								Свойства
							</LightTable.HeaderCell>
							<LightTable.Cell verticalAlign="middle">
								{(rowData) => (
									<Row align="center" gaps="16px">
										<Icon
											id="house-location"
											size={{ width: 17, height: 22 }}
											colors={[
												rowData.status
													? theme.colors.primary
													: theme.colors
															.disabled_text,
											]}
										/>
										<Icon
											id={`${
												rowData.visibility ? "" : "not-"
											}shown-in-mobile`}
											size={[20, 20]}
											colors={[
												rowData.status &&
												rowData.visibility
													? theme.colors.primary
													: theme.colors
															.disabled_text,
											]}
										/>
									</Row>
								)}
							</LightTable.Cell>
						</LightTable.Column>
					);

				default:
					return <></>;
			}
		},
		[companies, data, language, onChangeSelected, selected, taxiServices],
	);

	return (
		<LightTable {...tableProps} data={data}>
			<LightTable.Column width={8}>
				<LightTable.HeaderCell>
					<></>
				</LightTable.HeaderCell>
				<LightTable.Cell />
			</LightTable.Column>

			{columns.map((column) => renderColumn(column))}

			<LightTable.Column width={8}>
				<LightTable.HeaderCell>
					<></>
				</LightTable.HeaderCell>
				<LightTable.Cell />
			</LightTable.Column>
		</LightTable>
	);
};

declare namespace ObjectGroupTable {
	interface Props extends LightTable.Props {
		columns: VisibleTableColumns["objectGroups"];
		selected: number[];
		data: Map.LocalObjectGroup[];
		language: Map.Language;
		taxiServices?: TaxiService.Model[];
		companies?: Company.Model[];

		onChangeSelected: Dispatch<number[]>;
	}
}

export default ObjectGroupTable;
