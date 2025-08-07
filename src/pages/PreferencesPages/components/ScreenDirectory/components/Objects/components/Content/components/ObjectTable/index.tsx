import moment from "moment";
import React, { Dispatch, FC, useCallback } from "react";
import { CheckBox, ToggleButton, Row, Icon, theme } from "uikit";
import Map from "../../../../../../../../../../redux/services/Map";
import TaxiService from "../../../../../../../../../../services/TaxiService";
import Company from "../../../../../../../../../../services/Company";
import LightTable from "../../../../../../../../../../components/LightTable";
import { VisibleTableColumns } from "../../../../../../../../../../redux/reducers/TableColumns";

const ObjectTable: FC<ObjectTable.Props> = ({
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
		(column: VisibleTableColumns["objects"][number]) => {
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
												Map.LocalObject.update({
													...(rowData as Map.LocalObject),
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
						<LightTable.Column flexGrow={0.4} sortable>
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

				case "city":
					return (
						<LightTable.Column flexGrow={0.25} sortable>
							<LightTable.HeaderCell verticalAlign="middle">
								Город
							</LightTable.HeaderCell>
							<LightTable.Cell
								verticalAlign="middle"
								dataKey="fields.settlement"
							>
								{(rowData) =>
									rowData.fields[language].settlement
								}
							</LightTable.Cell>
						</LightTable.Column>
					);

				case "street":
					return (
						<LightTable.Column flexGrow={0.3} sortable>
							<LightTable.HeaderCell verticalAlign="middle">
								Улица
							</LightTable.HeaderCell>
							<LightTable.Cell
								verticalAlign="middle"
								dataKey="fields.street"
							>
								{(rowData) => rowData.fields[language].street}
							</LightTable.Cell>
						</LightTable.Column>
					);

				case "house":
					return (
						<LightTable.Column flexGrow={0.2} sortable>
							<LightTable.HeaderCell verticalAlign="middle">
								Дом
							</LightTable.HeaderCell>
							<LightTable.Cell
								verticalAlign="middle"
								dataKey="fields.house"
							>
								{(rowData) => rowData.fields[language].house}
							</LightTable.Cell>
						</LightTable.Column>
					);

				case "coordinates":
					return (
						<LightTable.Column width={160}>
							<LightTable.HeaderCell verticalAlign="middle">
								Координаты (сш, зд)
							</LightTable.HeaderCell>
							<LightTable.Cell verticalAlign="middle">
								{(rowData) =>
									`${rowData.point.lat.toFixed(
										4,
									)}, ${rowData.point.lng.toFixed(4)}`
								}
							</LightTable.Cell>
						</LightTable.Column>
					);

				case "company":
					return (
						<LightTable.Column
							flexGrow={0.25}
							minWidth={120}
							sortable
						>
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
						<LightTable.Column
							flexGrow={0.25}
							minWidth={120}
							sortable
						>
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
						<LightTable.Column
							flexGrow={0.25}
							minWidth={120}
							sortable
						>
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

declare namespace ObjectTable {
	interface Props extends LightTable.Props {
		columns: VisibleTableColumns["objects"];
		selected: number[];
		data: Map.LocalObject[];
		language: Map.Language;
		taxiServices?: TaxiService.Model[];
		companies?: Company.Model[];

		onChangeSelected: Dispatch<number[]>;
	}
}

export default ObjectTable;
