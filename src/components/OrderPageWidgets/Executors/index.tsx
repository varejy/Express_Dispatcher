/* eslint-disable no-shadow */

import React, {
	ReactElement,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import styled from "styled-components";
import {
	Budge,
	Button,
	CheckBox,
	Column,
	Flex,
	Float,
	Grid,
	GridDragArea,
	Icon,
	InputGroup,
	Row,
	theme,
} from "uikit";
import { useTranslation } from "react-i18next";
import { useDebouncedCallback } from "use-debounce";
import { SortType, Column as TableColumn } from "rsuite-table";
import { SVGgeneral } from "../../../utils/generalSprite";
import { files } from "../../../pages/MainPage/pages/Orders/style/OrderSVG";
import { useTypedDispatch, useTypedSelector } from "../../../redux/store";
import HeaderCell from "./components/HeaderCell";
import Cell from "./components/Cell";
import Table from "./components/Table";
import ExecutorModal from "./components/ExecutorModal";
import TableSettings from "../../TableSettings";
import updateExecutorWorkingStatus from "../../../redux/services/Accounts/Executors/updateExecutorWorkingStatus";
import SearchIconBorders from "../../SearchIconBorders";
import SearchTextBox from "../../SearchTextBox";
import TableFooter from "./components/TableFooter";
import Service from "../../../services/Service";
import useModelSubscribe from "../../../hooks/useModelSubscribe";
import Map from "../../../redux/services/Map";
import getExecutors from "../../../redux/services/Order/getExecutors";
import searchExecutor from "../../../redux/services/Accounts/Executors/searchExecutors";
import subscribeExecutors from "../../../redux/services/Executor/subscribeExecutors";
import Popover from "./components/Popover";
import closeExecutor from "../../../redux/services/Accounts/Executors/closeExecutor";
import updateExecutor from "../../../redux/services/Accounts/Executors/updateExecutor";
import { columns, defaultColumnIds } from "./constants";
import Language from "../../../services/Language";

const Header = styled(Row)`
	height: 40px;
	width: 100%;
	background: #ffffff;
	z-index: 9;
	padding: 4px 12px;
	box-shadow: 0px 2px 4px #4b576126;
`;
export const statuses = {
	busy: { label: "Занят", color: "rgb(252, 151, 57)" },
	dinner: { label: "Обед", color: "transparent" },
	home: { label: "Домой", color: "transparent" },
	on_order: { label: "На заказе", color: "rgb(76, 175, 80)" },
	available: { label: "Свободен", color: "transparent" },
	closed: { label: "Закрыт через офис", color: "red" },
};

const StyledCell = styled.div<{ active: boolean; background?: string }>`
	color: ${(props) =>
		props.active ? theme.colors.primary : "lightgray"} !important;
	background: ${(props) => props?.background || "transparent"};
	height: 100%;
	display: flex;
	gap: 5px;
	white-space: nowrap;
	align-items: center;
	justify-content: center;

	${theme.longWord}
`;

const DragButtonRoot = styled(Flex)`
	flex-basis: 18px;

	cursor: grab;
`;

const StatusIndicate = styled.div<{ [x: string]: any }>`
	width: 10px;
	height: 10px;
	border-radius: 100%;
	background-color: ${(props) =>
		props.online ? "rgb(76, 175, 80)" : "#bebebe"};
`;

const StyledInputGroup = styled(InputGroup.InputGroup)`
	width: 280px !important;
`;

function DragButton() {
	const item = useContext(Grid.Item.ItemContext);

	return item?.indexes.length === 1 ? (
		<GridDragArea.GridDragArea indexes={item.indexes}>
			<DragButtonRoot align="center" justify="start">
				<SVGgeneral id="drag_icon" />
			</DragButtonRoot>
		</GridDragArea.GridDragArea>
	) : null;
}

function ExecutorsWidget(props) {
	const dispatch = useTypedDispatch();
	const [selected, setSelected] = useState<any>();
	const executors = useTypedSelector(
		(state) => state.ordersPageReducer.executors,
	);

	const { t } = useTranslation();

	const [columnIds, setColumnIds] = useState(defaultColumnIds);

	const globalLang = useTypedSelector((state) => state.language.current);
	const [showExecutorModal, setShowExecutorModal] = useState<boolean>(false);

	const closeExecutorModal = () => {
		setShowExecutorModal(false);
	};

	const [sort, setSort] = useState<ModelTable.Sort>({});
	const [query, setQuery] = useState<string>("");
	const [foundedExecutors, setFoundedExecutors] = useState<any>([]);
	const [foundedExecutorId, setFoundedExecutorId] = useState("");

	const sortColumns = async () => {
		if (sort.column && sort.type) {
			dispatch(
				getExecutors({
					order: {
						[sort.column]: sort.type.toUpperCase(),
					},
				}),
			);
		}
	};

	const debounceSearch = useDebouncedCallback(async (value) => {
		const data = await searchExecutor(value);
		setFoundedExecutors(data.items);
	}, 300);

	const onSave = (id, value, status) => {
		if (status === "closed") {
			dispatch(closeExecutor(id, value));
			closeExecutorModal();
		} else {
			dispatch(updateExecutor(id, value));
			closeExecutorModal();
		}
		setSelected("");
	};

	const [additionalFilters, setAdditionalFilters] = useState({
		showAll: true,
		showObjects: false,
		showStreets: false,
		showHiddenInMobileApp: false,
		hideNotActive: false,
	});

	const [openAdditionalFilters, setOpenAdditionalFilters] = useState(false);

	const tableRef = useRef<any>(null);

	const modalWidth = tableRef?.current?.root?.clientWidth || 608;

	const [columnWidths, setColumnWidths] = useState({
		id: modalWidth / 6,
		callSign: modalWidth / 6,
		company: modalWidth / 6,
		taxiService: modalWidth / 6,
		status: modalWidth / 6,
		workingStatus: modalWidth / 6,
	});

	const handleColumnResize = (newWidth, dataKey) => {
		// Ограничиваем ширину колонки минимальным значением 50 и максимальным значением 950
		const newColumnWidth = Math.max(50, Math.min(newWidth, modalWidth - 50 * 5));

		// Рассчитываем изменение ширины для всех колонок, чтобы они подстраивались равномерно
		const remainingColumns = Object.keys(columnWidths).filter(
			(key) => key !== dataKey,
		);
		const remainingColumnsWidth = remainingColumns.reduce(
			(acc, key) => acc + columnWidths[key],
			0,
		);
		const totalAvailableWidth = modalWidth - newColumnWidth;
		const columnResizeRatio = totalAvailableWidth / remainingColumnsWidth;

		// Обновляем ширину всех колонок, включая текущую и соседние
		setColumnWidths((prevWidths) => {
			const newColumnWidths = {
				...prevWidths,
				[dataKey]: newColumnWidth,
			};

			// Рассчитываем новую ширину для соседних колонок
			let remainingWidth = totalAvailableWidth;
			remainingColumns.forEach((key) => {
				const minWidth = 50;
				const maxWidth = remainingWidth + prevWidths[key] - minWidth;
				const adjustedWidth = Math.max(
					minWidth,
					Math.min(prevWidths[key] * columnResizeRatio, maxWidth),
				);
				newColumnWidths[key] = adjustedWidth;
				remainingWidth -= adjustedWidth - prevWidths[key];
			});

			// Коррекция общей ширины колонок до 1200 пикселей
			const totalWidth = Object.values(newColumnWidths).reduce(
				(total, width) => total + width,
				0,
			);
			const widthDifference = modalWidth - totalWidth;
			const widthIncrement = widthDifference / remainingColumns.length;
			remainingColumns.forEach((key) => {
				newColumnWidths[key] += widthIncrement;
			});

			return newColumnWidths;
		});
	};

	useEffect(() => {
		sortColumns();
	}, [sort]);

	useEffect(() => {
		foundedExecutors?.forEach((executor) => {
			if (executor.callSign === query) {
				setFoundedExecutorId(executor.id);
			} else {
				setFoundedExecutorId("");
			}
		});
	}, [foundedExecutors, query]);

	useEffect(() => {
		dispatch(getExecutors());
		// dispatch(subscribeExecutors());
	}, []);

	const tableRowClassName = useCallback(
		(rowData) => {
			if (foundedExecutorId === rowData?.id) return "founded";
			if (rowData?.id === selected?.id) return "selected";

			if (!rowData?.active) return "not-active";

			return "";
		},
		[selected, foundedExecutorId],
	);

	const onRowSelect = (rowData) => {
		if (rowData?.id === selected?.id) {
			setSelected("");
		} else {
			setSelected(rowData);
		}
	};

	interface ColumnContext {
		language: Language;
	}
	const language = useTypedSelector((state) => state.language.current);

	const Columns: Record<string, (context: ColumnContext) => ReactElement> = {
		id: () => (
			<TableColumn
				resizable
				width={columnWidths.id}
				minWidth={50}
				onResize={(newWidth) => handleColumnResize(newWidth, "id")}
			>
				<HeaderCell verticalAlign="middle" align="center">
					В приложении
				</HeaderCell>
				<Cell
					style={{
						display: "flex",
						justifyContent: "center",
					}}
					dataKey="id"
				>
					{(rowData) => (
						<CheckBox hovered={false} value={rowData.online} />
					)}
				</Cell>
			</TableColumn>
		),
		callSign: () => (
			<TableColumn
				resizable
				sortable
				width={columnWidths.callSign}
				minWidth={50}
				onResize={(newWidth) =>
					handleColumnResize(newWidth, "callSign")
				}
			>
				<HeaderCell verticalAlign="middle" align="center">
					Позывной
				</HeaderCell>
				<Cell verticalAlign="middle" align="center" dataKey="callSign">
					{(rowData) => (
						<StyledCell active={rowData.active}>
							{rowData.callSign}
						</StyledCell>
					)}
				</Cell>
			</TableColumn>
		),
		company: () => (
			<TableColumn
				resizable
				sortable
				width={columnWidths.company}
				minWidth={50}
				onResize={(newWidth) => handleColumnResize(newWidth, "company")}
			>
				<HeaderCell verticalAlign="middle" align="center">
					Компания
				</HeaderCell>
				<Cell verticalAlign="middle" align="center" dataKey="company">
					{(rowData) => (
						<StyledCell active={rowData.active}>
							{rowData.taxiService?.company?.name[globalLang]}
						</StyledCell>
					)}
				</Cell>
			</TableColumn>
		),
		taxiService: () => (
			<TableColumn
				resizable
				sortable
				width={columnWidths.taxiService}
				minWidth={50}
				onResize={(newWidth) =>
					handleColumnResize(newWidth, "taxiService")
				}
			>
				<HeaderCell verticalAlign="middle" align="center">
					Филиал
				</HeaderCell>
				<Cell
					verticalAlign="middle"
					align="center"
					dataKey="taxiService"
				>
					{(rowData) => (
						<StyledCell active={rowData.active}>
							{rowData.taxiService?.settlement[globalLang]}
						</StyledCell>
					)}
				</Cell>
			</TableColumn>
		),
		status: () => (
			<TableColumn
				resizable
				sortable
				width={columnWidths.status}
				minWidth={50}
				onResize={(newWidth) => handleColumnResize(newWidth, "status")}
			>
				<HeaderCell verticalAlign="middle" align="center">
					Статус
				</HeaderCell>
				<Cell style={{ padding: "0 0" }} dataKey="status">
					{(rowData) => (
						<StyledCell
							background={
								rowData.status
									? statuses[rowData.status].color
									: "transparent"
							}
							active={rowData.active}
						>
							{statuses[rowData.status].label || rowData.status}
						</StyledCell>
					)}
				</Cell>
			</TableColumn>
		),
		workingStatus: () => (
			<TableColumn
				resizable
				sortable
				width={columnWidths.workingStatus}
				minWidth={50}
				onResize={(newWidth) =>
					handleColumnResize(newWidth, "workingStatus")
				}
			>
				<HeaderCell verticalAlign="middle" align="center">
					Смена
				</HeaderCell>
				<Cell dataKey="workingStatus">
					{(rowData) => (
						<StyledCell active={rowData.active}>
							{rowData?.workingStatus ? (
								<StatusIndicate online />
							) : (
								<StatusIndicate />
							)}
							{rowData?.schedule?.name[globalLang]}
						</StyledCell>
					)}
				</Cell>
			</TableColumn>
		),
	};

	return (
		<>
			{showExecutorModal && (
				<ExecutorModal
					onClose={closeExecutorModal}
					onSave={onSave}
					selected={selected}
				/>
			)}
			<Column maxedWidth maxedHeight>
				<Header maxedWidth justify="space-between">
					<Row gaps="4px*" align="center">
						<DragButton />
						<Button.Button
							variant="secondary"
							icon={<SVGgeneral id="addExecutor" />}
							onClick={() => setShowExecutorModal(true)}
						/>
						<StyledInputGroup sizes="auto 280px">
							<SearchIconBorders>
								<Icon
									id="search"
									size={16}
									colors={[theme.colors.disabled_text]}
								/>
							</SearchIconBorders>
							<SearchTextBox
								value={query}
								onChange={(value) => {
									setQuery(value);
									debounceSearch(value);
								}}
								placeholder="Искать по ключевым словам..."
							/>
						</StyledInputGroup>
					</Row>
					<Row sizes="auto*" gaps="12px 10px*" align="center">
						<Float.Tracker id="filters">
							<Button.Button
								variant="secondary"
								icon={<Icon id="filters" size={20} />}
								onClick={() => setOpenAdditionalFilters(true)}
							/>
							<Popover
								value={additionalFilters}
								open={openAdditionalFilters}
								onClose={() => setOpenAdditionalFilters(false)}
								onChange={(value) =>
									setAdditionalFilters(value)
								}
							/>
						</Float.Tracker>
					</Row>
				</Header>
				<Column sizes="1fr auto" maxedHeight maxedWidth>
					<div>
						<Table
							ref={tableRef}
							data={executors}
							virtualized
							headerHeight={44}
							rowHeight={44}
							sortColumn={sort.column}
							sortType={sort.type}
							fillHeight
							loading={false}
							onScroll={() => {}}
							shouldUpdateScroll={false}
							onSortColumn={(column, type) =>
								setSort({ column, type })
							}
							rowClassName={tableRowClassName}
							onRowClick={onRowSelect}
						>
							{columnIds.map((columnId) =>
								Columns[columnId]({ language }),
							)}
						</Table>
					</div>
					<TableFooter />
					<TableSettings
						value={columnIds}
						defaultValue={defaultColumnIds}
						columns={columns}
						onChange={setColumnIds}
					/>
				</Column>
			</Column>
		</>
	);
}

declare namespace ModelTable {
	interface Sort {
		column?: string;
		type?: SortType;
	}
}

export default ExecutorsWidget;
