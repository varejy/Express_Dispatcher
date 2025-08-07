/* eslint-disable no-shadow */

import moment from "moment";
import React, {
	Dispatch,
	FC,
	ReactElement,
	useCallback,
	useMemo,
	useRef,
	useState,
} from "react";
import { CheckBox, theme, Column } from "uikit";
import { SortType } from "rsuite-table";
import { clone } from "lodash";
import Map from "../../../../../../../../../../../redux/services/Map";
import LightTable from "../../../../../../../../../../../components/LightTable";
import TableSettings from "../../../../../../../../../../../components/TableSettings";
import {
	DriverShiftsData,
	columns,
	defaultColumnIds,
	statusToName,
} from "./constants";
import TaxiService from "../../../../../../../../../../../services/TaxiService";
import Language from "../../../../../../../../../../../services/Language";
import useModelSubscribe from "../../../../../../../../../../../hooks/useModelSubscribe";
import mapByKey from "../../../../../../../../../../../utils/mapByKey";
import Role from "../../../../../../../../../../../services/Role";

interface ColumnContext {
	language: Language;
}

const Columns: Record<string, (context: ColumnContext) => ReactElement> = {
	name: () => (
		<LightTable.Column width={62} sortable>
			<LightTable.HeaderCell>Имя</LightTable.HeaderCell>
			<LightTable.Cell dataKey="name" />
		</LightTable.Column>
	),

	surname: () => (
		<LightTable.Column width={93} sortable>
			<LightTable.HeaderCell>Фамилия</LightTable.HeaderCell>
			<LightTable.Cell dataKey="surname" />
		</LightTable.Column>
	),

	callSign: () => (
		<LightTable.Column width={100} sortable>
			<LightTable.HeaderCell>Позывной</LightTable.HeaderCell>
			<LightTable.Cell dataKey="callSign" />
		</LightTable.Column>
	),

	car: () => (
		<LightTable.Column width={112} sortable>
			<LightTable.HeaderCell>Автомобиль</LightTable.HeaderCell>
			<LightTable.Cell dataKey="car" />
		</LightTable.Column>
	),

	registrationNumber: () => (
		<LightTable.Column width={100} sortable>
			<LightTable.HeaderCell>Гос.номер</LightTable.HeaderCell>
			<LightTable.Cell dataKey="registrationNumber" />
		</LightTable.Column>
	),

	garageNumber: () => (
		<LightTable.Column width={138} sortable>
			<LightTable.HeaderCell>Гаражный номер</LightTable.HeaderCell>
			<LightTable.Cell dataKey="garageNumber" />
		</LightTable.Column>
	),

	color: () => (
		<LightTable.Column width={66} sortable>
			<LightTable.HeaderCell>Цвет</LightTable.HeaderCell>
			<LightTable.Cell dataKey="color" />
		</LightTable.Column>
	),

	carParks: () => (
		<LightTable.Column width={101} sortable>
			<LightTable.HeaderCell>Автопарки</LightTable.HeaderCell>
			<LightTable.Cell dataKey="carParks" />
		</LightTable.Column>
	),

	openedAt: () => (
		<LightTable.Column width={160} sortable>
			<LightTable.HeaderCell>Дата начала</LightTable.HeaderCell>
			<LightTable.Cell dataKey="openedAt" />
		</LightTable.Column>
	),

	userStartedShift: () => (
		<LightTable.Column width={198} sortable>
			<LightTable.HeaderCell>
				Пользователь начал смену
			</LightTable.HeaderCell>
			<LightTable.Cell dataKey="userStartedShift" />
		</LightTable.Column>
	),

	status: () => (
		<LightTable.Column width={78} sortable>
			<LightTable.HeaderCell>Статус</LightTable.HeaderCell>
			<LightTable.Cell dataKey="status" />
		</LightTable.Column>
	),

	stateSetDate: () => (
		<LightTable.Column width={193} sortable>
			<LightTable.HeaderCell>
				Дата установки состояния
			</LightTable.HeaderCell>
			<LightTable.Cell dataKey="stateSetDate" />
		</LightTable.Column>
	),

	currentParking: () => (
		<LightTable.Column width={136} sortable>
			<LightTable.HeaderCell>Текущая стоянка</LightTable.HeaderCell>
			<LightTable.Cell dataKey="currentParking" />
		</LightTable.Column>
	),

	parkingNumber: () => (
		<LightTable.Column width={141} sortable>
			<LightTable.HeaderCell>Номер на стоянке</LightTable.HeaderCell>
			<LightTable.Cell dataKey="parkingNumber" />
		</LightTable.Column>
	),

	registrationDateOnParking: () => (
		<LightTable.Column width={208} sortable>
			<LightTable.HeaderCell>
				Дата регистрации на стоянке
			</LightTable.HeaderCell>
			<LightTable.Cell dataKey="registrationDateOnParking" />
		</LightTable.Column>
	),

	positionLatitude: () => (
		<LightTable.Column width={151} sortable>
			<LightTable.HeaderCell>Положение широта</LightTable.HeaderCell>
			<LightTable.Cell dataKey="positionLatitude" />
		</LightTable.Column>
	),

	positionLongitude: () => (
		<LightTable.Column width={153} sortable>
			<LightTable.HeaderCell>Положение долгота</LightTable.HeaderCell>
			<LightTable.Cell dataKey="positionLongitude" />
		</LightTable.Column>
	),

	lastCompletedOrderDate: () => (
		<LightTable.Column width={259} sortable>
			<LightTable.HeaderCell>
				Дата последнего выполненого заказа
			</LightTable.HeaderCell>
			<LightTable.Cell dataKey="lastCompletedOrderDate" />
		</LightTable.Column>
	),

	rating: () => (
		<LightTable.Column width={85} sortable>
			<LightTable.HeaderCell>Рейтинг</LightTable.HeaderCell>
			<LightTable.Cell dataKey="rating" />
		</LightTable.Column>
	),
};

const ModelTable: FC<ModelTable.Props> = ({
	selected,
	sort,

	loading,
	data,
	language,

	onChangeSelected,
	onChangeSort,
	openShiftModal,
	onEdit,
	onLoadMore,
}) => {
	const taxiServiceData = useModelSubscribe({}, TaxiService);

	const taxiServices = useMemo(
		() => taxiServiceData?.cache ?? [],
		[taxiServiceData?.cache],
	);

	const taxiServiceById = useMemo(
		() => mapByKey(taxiServices, "id"),
		[taxiServices],
	);

	const canLoadMoreRef = useRef(true);
	const tableRef = useRef<LightTable.Ref | null>(null);

	const tableRowClassName = useCallback(
		(rowData) => {
			if (selected.includes(rowData?.id ?? "")) return "selected";

			// if (rowData?.status !== "active") return "not-active";

			return "";
		},
		[selected],
	);

	const tableOnScroll = useMemo(() => {
		canLoadMoreRef.current = true;

		return (x: number, y: number) => {
			if (!canLoadMoreRef.current) return;

			const contextHeight = data.length * 44;
			const top = Math.abs(y);
			const tableContainerHeight =
				tableRef.current?.root.getBoundingClientRect().height ?? 0;

			if (contextHeight - top - tableContainerHeight < 300) {
				onLoadMore();

				canLoadMoreRef.current = false;
			}
		};
	}, [data.length, onLoadMore]);

	const setItemSelection = useCallback(
		(id: number, value: boolean) => {
			if (value) {
				const newSelected = clone(selected);

				newSelected.push(id);

				onChangeSelected(newSelected);
			} else
				onChangeSelected(
					selected.filter((selectedId) => selectedId !== id),
				);
		},
		[onChangeSelected, selected],
	);

	const tableOnRowClick = useCallback(
		(rowData) =>
			setItemSelection(rowData.id, !selected.includes(rowData.id)),
		[selected, setItemSelection],
	);

	const [columnIds, setColumnIds] = useState(defaultColumnIds);

	const columnContext = useMemo<ColumnContext>(
		() => ({ language }),
		[language],
	);

	return (
		<Column sizes="1fr auto!" maxedWidth maxedHeight>
			<div>
				<LightTable
					ref={tableRef}
					fillHeight
					virtualized
					headerHeight={44}
					rowHeight={44}
					sortColumn={sort.column}
					sortType={sort.type}
					loading={loading}
					data={data}
					rowClassName={tableRowClassName}
					onScroll={tableOnScroll}
					onRowClick={tableOnRowClick}
					onRowDoubleClick={openShiftModal}
					onSortColumn={(column, type) =>
						onChangeSort({ column, type })
					}
				>
					<LightTable.Column width={8}>
						<LightTable.HeaderCell>
							<></>
						</LightTable.HeaderCell>
						<LightTable.Cell />
					</LightTable.Column>

					<LightTable.Column width={36}>
						<LightTable.HeaderCell verticalAlign="middle">
							<CheckBox
								value={
									selected.length === data.length &&
									data.length !== 0
								}
								onChange={() => ""}
							/>
						</LightTable.HeaderCell>
						<LightTable.Cell verticalAlign="middle">
							{(rowData) => (
								<CheckBox
									value={selected.includes(rowData.id)}
									onChange={(selected) =>
										setItemSelection(rowData.id, selected)
									}
								/>
							)}
						</LightTable.Cell>
					</LightTable.Column>

					{columnIds.map((columnId) =>
						Columns[columnId](columnContext),
					)}

					<LightTable.Column width={8}>
						<LightTable.HeaderCell>
							<></>
						</LightTable.HeaderCell>
						<LightTable.Cell />
					</LightTable.Column>
				</LightTable>
			</div>

			<TableSettings
				value={columnIds}
				defaultValue={defaultColumnIds}
				columns={columns}
				onChange={setColumnIds}
			/>
		</Column>
	);
};

declare namespace ModelTable {
	interface Sort {
		column?: string;
		type?: SortType;
	}

	interface Props {
		selected: number[];
		sort: Sort;

		loading: boolean;
		data: DriverShiftsData[];
		language: Map.Language;

		onChangeSelected: Dispatch<number[]>;
		onChangeSort: Dispatch<Sort>;
		openShiftModal: () => any;
		onEdit: Dispatch<number>;
		onLoadMore: () => void;
	}
}

export default ModelTable;
