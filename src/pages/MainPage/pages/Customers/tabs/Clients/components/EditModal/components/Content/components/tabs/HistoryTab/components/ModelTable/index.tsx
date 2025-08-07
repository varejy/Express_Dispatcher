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
import { Column, Table, theme } from "uikit";
import { SortType } from "rsuite-table";
import moment from "moment";
import { UseTranslationResponse, useTranslation } from "react-i18next";
import { columns, defaultColumnIds } from "./constants";
import LightTable from "../../../../../../../../../../../../../../../components/LightTable";
import Language from "../../../../../../../../../../../../../../../services/Language";
import TableSettings from "../../../../../../../../../../../../../../../components/TableSettings";
import Dispatcher from "../../../../../../../../../../../../../../../services/Dispatcher";

interface ColumnContext {
	language: Language;

	t: UseTranslationResponse<"translation", undefined>[0];
}

const Columns: Record<string, (context: ColumnContext) => ReactElement> = {
	date: () => (
		<LightTable.Column width={150} sortable>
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
		<LightTable.Column width={110} sortable>
			<LightTable.HeaderCell verticalAlign="middle">
				Действие
			</LightTable.HeaderCell>
			<LightTable.Cell verticalAlign="middle" dataKey="action">
				{(rowData) => t(`change_history.actions.${rowData.action}`)}
			</LightTable.Cell>
		</LightTable.Column>
	),

	user: () => (
		<LightTable.Column width={200} sortable>
			<LightTable.HeaderCell verticalAlign="middle">
				Назначил
			</LightTable.HeaderCell>
			<LightTable.Cell verticalAlign="middle" dataKey="user">
				{() => "Test Dispatcher Name"}
			</LightTable.Cell>
		</LightTable.Column>
	),

	comment: ({ t }) => (
		<LightTable.Column flexGrow={1} sortable>
			<LightTable.HeaderCell verticalAlign="middle">
				Комментарий
			</LightTable.HeaderCell>
			<LightTable.Cell verticalAlign="middle" dataKey="comment">
				{(rowData) => (
					<Column>
						{(rowData as Dispatcher.History.Item).changes.map(
							(change, index) => {
								let comment: ReactNode = "";

								if (change.field === "ipWhiteList") {
									const previous =
										change.previous as string[];
									const actual = change.actual as string[];

									const changedItemIndexes = actual
										.slice(
											0,
											Math.min(
												actual.length,
												previous.length,
											),
										)
										.map((_, index) => index)
										.filter(
											(index) =>
												previous[index] !==
												actual[index],
										);
									const addedItems = actual.slice(
										previous.length,
									);
									const removedItems = previous.slice(
										actual.length,
									);

									comment = (
										<Column>
											{changedItemIndexes.map((index) => (
												<div key={`changed-${index}`}>
													Изменен{" "}
													<span
														style={{
															color: theme.colors
																.accent,
														}}
													>
														{t(
															`change_history.users.fields.ipWhiteListItem`,
														)}{" "}
													</span>
													с <b>{previous[index]}</b>{" "}
													на <b>{actual[index]}</b>
												</div>
											))}
											{addedItems.length ? (
												<div key="added">
													Добавлен
													{addedItems.length > 1
														? "ы"
														: ""}{" "}
													<span
														style={{
															color: theme.colors
																.accent,
														}}
													>
														{t(
															`change_history.users.fields.ipWhiteListItem`,
														)}
														{addedItems.length > 1
															? "а"
															: ""}{" "}
													</span>{" "}
													<b>
														{addedItems.join(", ")}
													</b>
												</div>
											) : undefined}
											{removedItems.length ? (
												<div key="removed">
													Удален
													{removedItems.length > 1
														? "ы"
														: ""}{" "}
													<span
														style={{
															color: theme.colors
																.accent,
														}}
													>
														{t(
															`change_history.users.fields.ipWhiteListItem`,
														)}
														{removedItems.length > 1
															? "а"
															: ""}{" "}
													</span>{" "}
													<b>
														{removedItems.join(
															", ",
														)}
													</b>
												</div>
											) : undefined}
										</Column>
									);
								} else if (change.previous)
									comment = (
										<>
											Изменено поле{" "}
											<span
												style={{
													color: theme.colors.accent,
												}}
											>
												{t(
													`change_history.users.fields.${change.field}`,
												)}{" "}
											</span>
											с <b>{change.previous}</b> на{" "}
											<b>{change.actual}</b>
										</>
									);
								else
									comment = (
										<>
											Установлено значение поля{" "}
											<span
												style={{
													color: theme.colors.accent,
												}}
											>
												{t(
													`change_history.users.fields.${change.field}`,
												)}{" "}
											</span>
											на <b>{change.actual}</b>
										</>
									);

								return <div key={index}>{comment}</div>;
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

	const columnContext = useMemo<ColumnContext>(
		() => ({ language, t }),
		[language, t],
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
							(change) => change.field === "ipWhiteList",
						);

						const expandableChangesHeight = expandableChanges
							.map((change) => {
								const previous = change.previous as string[];
								const actual = change.actual as string[];

								const changedItems = actual
									.slice(
										0,
										Math.min(
											actual.length,
											previous.length,
										),
									)
									.filter(
										(value, index) =>
											previous[index] !== value,
									);

								return (
									(changedItems.length +
										Number(
											previous.length !== actual.length,
										)) *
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

		onChangeSort: Dispatch<Sort>;

		onLoadMore: () => void;
	}
}

export default ModelTable;
