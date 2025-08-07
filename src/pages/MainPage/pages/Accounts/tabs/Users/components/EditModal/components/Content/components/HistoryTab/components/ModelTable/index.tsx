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
import { Column } from "uikit";
import { SortType } from "rsuite-table";
import moment from "moment";
import { UseTranslationResponse, useTranslation } from "react-i18next";
import { columns, defaultColumnIds } from "./constants";
import LightTable from "../../../../../../../../../../../../../../components/LightTable";
import Language from "../../../../../../../../../../../../../../services/Language";
import TableSettings from "../../../../../../../../../../../../../../components/TableSettings";
import Dispatcher from "../../../../../../../../../../../../../../services/Dispatcher";
import FieldChange from "./components/FieldChange";
import ArrayFieldChange from "./components/ArrayFieldChange";

interface ColumnContext {
	language: Language;

	t: UseTranslationResponse<"translation", undefined>[0];
}

const Columns: Record<string, (context: ColumnContext) => ReactElement> = {
	date: () => (
		<LightTable.Column width={150} fixed>
			<LightTable.HeaderCell>Дата</LightTable.HeaderCell>
			<LightTable.Cell dataKey="date">
				{(rowData) =>
					moment(rowData.timestamp).format("DD.MM.YYYY HH:mm:ss")
				}
			</LightTable.Cell>
		</LightTable.Column>
	),

	action: ({ t }) => (
		<LightTable.Column width={110} fixed>
			<LightTable.HeaderCell>Действие</LightTable.HeaderCell>
			<LightTable.Cell dataKey="action">
				{(rowData) => t(`change_history.actions.${rowData.action}`)}
			</LightTable.Cell>
		</LightTable.Column>
	),

	user: () => (
		<LightTable.Column width={200} fixed>
			<LightTable.HeaderCell>Назначил</LightTable.HeaderCell>
			<LightTable.Cell dataKey="user">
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

	comment: ({ language, t }) => (
		<LightTable.Column flexGrow={1} fixed>
			<LightTable.HeaderCell>Комментарий</LightTable.HeaderCell>
			<LightTable.Cell dataKey="comment">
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
											fieldName={`change_history.users.fields.${change.field}Item`}
											itemName={String}
											previous={change.previous}
											actual={change.actual}
										/>
									);
								else if (change.field === "taxiServices")
									comment = (
										<ArrayFieldChange
											fieldName={`change_history.users.fields.${change.field}Item`}
											itemName={String}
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
									change.field === "personalFiles" ||
									change.field === "passportFiles" ||
									change.field === "otherFiles"
								)
									comment = (
										<ArrayFieldChange
											fieldName={`change_history.users.fields.${change.field}Item`}
											itemName={String}
											previous={
												change.previous.map(
													(item) => item.name,
												) as string[]
											}
											actual={
												change.actual.map(
													(item) => item.name,
												) as string[]
											}
											useChanged={false}
										/>
									);
								else if (change.field === "status")
									comment = (
										<FieldChange
											key={index}
											fieldName={t(
												`change_history.users.fields.${change.field}`,
											)}
											previous={
												t(
													`users.statuses.${change.previous}`,
												) ?? ""
											}
											actual={
												t(
													`users.statuses.${change.actual}`,
												) ?? ""
											}
										/>
									);
								else if (change.field === "roles")
									comment = (
										<ArrayFieldChange
											fieldName={`change_history.users.fields.${change.field}Item`}
											itemName={String}
											previous={
												change.previous.map(
													(item) => item.ru,
												) as string[]
											}
											actual={
												change.actual.map(
													(item) => item.ru,
												) as string[]
											}
											useChanged={false}
										/>
									);
								else if (change.field === "defaultTaxiService")
									comment = (
										<FieldChange
											key={index}
											fieldName={t(
												`change_history.users.fields.${change.field}`,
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
												`change_history.users.fields.${change.field}`,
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
								else if (change.field === "person.emails")
									comment = (
										<FieldChange
											key={index}
											fieldName={t(
												`change_history.users.fields.${change.field}`,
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
												`change_history.users.fields.${change.field}`,
											)}
											previous={change.previous}
											actual={change.actual}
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

const ModelTable: FC<ModelTable.Props> = ({
	sort,

	loading,
	data,
	language,
	visible,

	onChangeSort,

	onLoadMore,
}) => {
	const [t] = useTranslation();

	const canLoadMoreRef = useRef(true);
	const tableRef = useRef<LightTable.Ref | null>(null);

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

	const columnContext = useMemo<ColumnContext>(
		() => ({ language, t }),
		[language, t],
	);

	// eslint-disable-next-line react-hooks/exhaustive-deps
	const dataHash = useMemo(() => Math.random(), [data, visible]);

	return (
		<Column sizes="1fr auto!" maxedWidth maxedHeight>
			<div>
				<LightTable
					key={dataHash}
					ref={tableRef}
					wordWrap="break-word"
					fillHeight
					virtualized
					headerHeight={44}
					rowHeight={44}
					sortColumn={sort.column}
					sortType={sort.type}
					loading={loading}
					data={data}
					onSortColumn={(column, type) =>
						onChangeSort({ column, type })
					}
					onScroll={tableOnScroll}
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
		visible: boolean;

		onChangeSort: Dispatch<Sort>;

		onLoadMore: () => void;
	}
}

export default ModelTable;
