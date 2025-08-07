/* eslint-disable no-shadow */

import React, {
	Dispatch,
	FC,
	ReactElement,
	ReactNode,
	useMemo,
	useRef,
	useState,
} from "react";
import { Column, Table } from "uikit";
import { SortType } from "rsuite-table";
import moment from "moment";
import { UseTranslationResponse, useTranslation } from "react-i18next";
import { columns, defaultColumnIds } from "./constants";
import LightTable from "../../../../../../../../../../../../../components/LightTable";
import Language from "../../../../../../../../../../../../../services/Language";
import File from "../../../../../../../../../../../../../services/File";
import TableSettings from "../../../../../../../../../../../../../components/TableSettings";
import Dispatcher from "../../../../../../../../../../../../../services/Dispatcher";
import FieldChange from "./components/FieldChange";
import ArrayFieldChange from "./components/ArrayFieldChange";
import getArrayChanges from "../../../../../../../../../../../../../utils/getArrayChanges";
import mapByKey from "../../../../../../../../../../../../../utils/mapByKey";

interface ColumnContext {
	language: Language;

	fileById: Record<string, File.Model>;

	t: UseTranslationResponse<"translation", undefined>[0];
}

const Columns: Record<string, (context: ColumnContext) => ReactElement> = {
	date: () => (
		<LightTable.Column width={150}>
			<LightTable.HeaderCell verticalAlign="middle">
				Дата
			</LightTable.HeaderCell>
			<LightTable.Cell verticalAlign="middle" dataKey="date">
				{(rowData) =>
					moment(rowData.timestamp).format("DD.MM.YYYY HH:mm:ss")
				}
			</LightTable.Cell>
		</LightTable.Column>
	),

	action: ({ t }) => (
		<LightTable.Column width={110}>
			<LightTable.HeaderCell verticalAlign="middle">
				Действие
			</LightTable.HeaderCell>
			<LightTable.Cell verticalAlign="middle" dataKey="action">
				{(rowData) => t(`change_history.actions.${rowData.action}`)}
			</LightTable.Cell>
		</LightTable.Column>
	),

	user: () => (
		<LightTable.Column width={200}>
			<LightTable.HeaderCell verticalAlign="middle">
				Назначил
			</LightTable.HeaderCell>
			<LightTable.Cell verticalAlign="middle" dataKey="user">
				{(item) =>
					item.user
						? `${item.user.lastName ?? ""} ${
								item.user.firstName ?? ""
						  } ${item.user.fatherName ?? ""}`.trim()
						: "Система"
				}
			</LightTable.Cell>
		</LightTable.Column>
	),

	comment: ({ language, t, fileById }) => (
		<LightTable.Column flexGrow={1}>
			<LightTable.HeaderCell verticalAlign="middle">
				Комментарий
			</LightTable.HeaderCell>
			<LightTable.Cell verticalAlign="middle" dataKey="comment">
				{(rowData) => (
					<Column>
						{(rowData as Dispatcher.History.Item).changes.map(
							(change, index) => {
								let comment: ReactNode = "";
								if (
									change.field === "ipWhiteList" ||
									change.field === "phones"
								)
									comment = (
										<ArrayFieldChange
											itemName={`change_history.executors.fields.${change.field}Item`}
											previous={change.previous.map(
												(item) => item.value.trim(),
											)}
											actual={change.actual.map((item) =>
												item.value.trim(),
											)}
										/>
									);
								else if (change.field === "taxiServices")
									comment = (
										<ArrayFieldChange
											itemName={`change_history.executors.fields.${change.field}Item`}
											previous={change.previous.map(
												(item) => item[language],
											)}
											actual={change.actual.map(
												(item) => item[language],
											)}
											useChanged={false}
										/>
									);
								else if (
									change.field === "services" ||
									change.field === "roles"
								)
									comment = (
										<FieldChange
											key={index}
											fieldName={t(
												`change_history.executors.fields.${change.field}`,
											)}
											previous={`${t(
												`change_history.executors.fields.${change.field}`,
											)}: ${change.previous?.map(
												(item, i) =>
													i !== 0
														? ` ${item[language]}`
														: `${item[language]}`,
											)}`}
											actual={`${t(
												`change_history.executors.fields.${change.field}`,
											)}: ${change.actual?.map(
												(item, i) =>
													i !== 0
														? ` ${item[language]}`
														: `${item[language]}`,
											)}`}
										/>
									);
								else if (change.field === "cars")
									comment = (
										<FieldChange
											key={index}
											fieldName={t(
												`change_history.executors.fields.${change.field}`,
											)}
											previous={`${t(
												`change_history.executors.fields.${change.field}`,
											)}: ${change.previous?.map(
												(item, i) =>
													i !== 0
														? ` ${item}`
														: `${item}`,
											)}`}
											actual={`${t(
												`change_history.executors.fields.${change.field}`,
											)}: ${change.actual?.map(
												(item, i) =>
													i !== 0
														? ` ${item}`
														: `${item}`,
											)}`}
										/>
									);
								else if (
									change.field === "personalFiles" ||
									change.field === "passportFiles" ||
									change.field === "otherFiles"
								)
									comment = (
										<ArrayFieldChange
											itemName={`change_history.executors.fields.${change.field}Item`}
											previous={change.previous.map(
												(item) =>
													fileById[item]?.name ??
													"удален",
											)}
											actual={change.actual.map(
												(item) =>
													fileById[item]?.name ??
													"удален",
											)}
											useChanged={false}
										/>
									);
								else if (change.field === "status")
									comment = (
										<FieldChange
											key={index}
											fieldName={t(
												`change_history.executors.fields.${change.field}`,
											)}
											previous={
												t(
													`executors.statuses.${change.previous}`,
												) ?? ""
											}
											actual={
												t(
													`executors.statuses.${change.actual}`,
												) ?? ""
											}
										/>
									);
								else if (change.field === "defaultTaxiService")
									comment = (
										<FieldChange
											key={index}
											fieldName={t(
												`change_history.executors.fields.${change.field}`,
											)}
											previous={change.previous[language]}
											actual={change.actual[language]}
										/>
									);
								else if (change.field === "passport.issuedAt")
									comment = (
										<FieldChange
											key={index}
											fieldName={t(
												`change_history.executors.fields.${change.field}`,
											)}
											previous={
												change.previous
													? moment(
															change.previous,
													  ).format("DD.MM.YYYY")
													: undefined
											}
											actual={
												change.actual
													? moment(
															change.actual,
													  ).format("DD.MM.YYYY")
													: undefined
											}
										/>
									);
								else if (change.field === "passport")
									comment = (
										<FieldChange
											key={index}
											fieldName={t(
												`change_history.executors.fields.${change.field}`,
											)}
											previous={`серия: ${change.previous?.series}`}
											actual={`серия: ${change.actual?.series}`}
										/>
									);
								else if (change.field === "person.emails")
									comment = (
										<FieldChange
											key={index}
											fieldName={t(
												`change_history.executors.fields.${change.field}`,
											)}
											previous={
												change.previous[0]
													? change.previous[0].value
													: undefined
											}
											actual={
												change.actual[0]
													? change.actual[0].value
													: undefined
											}
										/>
									);
								else
									comment = (
										<FieldChange
											key={index}
											fieldName={t(
												`change_history.executors.fields.${change.field}`,
											)}
											previous={change.previous || ""}
											actual={
												change.actual?.[language]
													? change.actual?.[language]
													: change.actual
											}
										/>
									);

								return comment;
							},
						)}
					</Column>
				)}
			</LightTable.Cell>
		</LightTable.Column>
	),
};

function add(accumulator: number, item: number) {
	return accumulator + item;
}

const ModelTable: FC<ModelTable.Props> = ({
	sort,

	loading,
	data,
	files,
	language,

	onChangeSort,

	onLoadMore,
}) => {
	const [t] = useTranslation();

	const canLoadMoreRef = useRef(true);
	const tableRef = useRef<Table.Ref | null>(null);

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

	const [columnIds, setColumnIds] = useState(defaultColumnIds);

	const fileById = useMemo(
		() => mapByKey(files, "id") as Record<string, File.Model>,
		[files],
	);

	const columnContext = useMemo<ColumnContext>(
		() => ({ language, fileById, t }),
		[fileById, language, t],
	);
	return (
		<Column sizes="1fr auto!" maxedWidth maxedHeight>
			<div>
				<LightTable
					ref={tableRef}
					fillHeight
					virtualized
					headerHeight={44}
					rowHeight={(
						rowData: Dispatcher.History.Item | undefined,
					) => {
						if (!rowData) return 44;

						const expandableChanges = rowData.changes.filter(
							(change) =>
								change.field === "ipWhiteList" ||
								change.field === "phones" ||
								change.field === "taxiServices",
						);

						const expandableChangesHeight = expandableChanges
							.map((change) => {
								const {
									changedItemIndexes,
									addedItems,
									removedItems,
								} = getArrayChanges(
									change.field === "taxiServices"
										? change.previous.map(
												(item) => item[language],
										  )
										: change.previous,
									change.field === "taxiServices"
										? change.actual.map(
												(item) => item[language],
										  )
										: change.actual,
									{
										useChanged:
											change.field !== "taxiServices",
									},
								);

								return (
									(changedItemIndexes.length +
										Math.sign(addedItems.length) +
										Math.sign(removedItems.length)) *
									16
								);
							})
							.reduce(add, 0);

						return Math.max(
							44 +
								(rowData.changes.length -
									expandableChanges.length -
									1) *
									16 +
								expandableChangesHeight,
							44,
						);
					}}
					sortColumn={sort.column}
					sortType={sort.type}
					loading={loading}
					data={data}
					onScroll={tableOnScroll}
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
		sort: Sort;

		loading: boolean;
		data: unknown[];
		language: Language;
		files: File.Model[];

		onChangeSort: Dispatch<Sort>;

		onLoadMore: () => void;
	}
}

export default ModelTable;
