/* eslint-disable @typescript-eslint/no-non-null-assertion */
/* eslint-disable no-shadow */
/* eslint-disable react/require-default-props */

// import { Table } from "semantic-ui-react";

import React, {
	FC,
	useContext,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import { useTranslation } from "react-i18next";
import styled from "styled-components";
import { Column, Flex, Grid, GridDragArea, Row, useSize, theme } from "uikit";
import TablePreviewer from "./components/PointsTablePreviewer/index";
import TableOrderModal from "./components/PointsTableOrderModal/index";
import { formatTableOrderPoint, pointTableSchema } from "./schema";
import { MenuIcon } from "../../icons/menu-vertical";
import {
	Gray,
	Primary,
} from "../../pages/MainPage/pages/Orders/components/OrderModal/components/TextMods";
import { SVGgeneral } from "../../utils/generalSprite";
import DeleteButton from "../DeleteButton/DeleteButton";
import EditButton from "../EditButton/EditButton";
import PlusBlueBtn from "../PlusBlueBtn/PlusBlueBtn";
import ArrowButton from "../ArrowButton/ArrowButton";
import { Footer } from "./Footer";

import styles from "./PointsTable.module.css";
import { IOrderPoint } from "../../redux/constants/OrdersPage/order";
import {
	useKeyBindName,
	useKeyBindSettings,
} from "../../hooks/useKeyBindSettings";
import { useTypedSelector } from "../../redux/store";

interface IDirection {
	dir: "column" | "row";
}

const Navigation = styled.div<IDirection>`
	box-shadow: 1px 1px 5px #dee0e2;
	display: flex;
	flex-direction: ${(props) => props.dir};
	gap: 3px;
	padding: 3px;
`;

const StyledTableOrder = styled.div`
	display: flex;
	flex: 1 1 0;
	flex-direction: column;
	height: 100%;
	position: relative;
	justify-content: space-between;
`;

const DragButtonRoot = styled(Flex)`
	flex-basis: 28px;

	cursor: grab;
`;

function DragButton() {
	// eslint-disable-next-line @typescript-eslint/ban-ts-comment
	// @ts-ignore
	const item = useContext(Grid.Item.ItemContext);

	return item?.indexes.length === 1 ? (
		<GridDragArea.GridDragArea indexes={item.indexes}>
			<DragButtonRoot align="center" justify="center">
				<SVGgeneral id="drag_icon" />
			</DragButtonRoot>
		</GridDragArea.GridDragArea>
	) : null;
}

interface Props {
	data: IOrderPoint[];
	activeRow?: number;
	disabled?: boolean;
	error?: boolean;
	allowVertical?: boolean;
	displayFooter?: boolean;
	onRowClick?: (index: number) => void;
	onAddBtnClick?: (...args: any[]) => void;
	onDelete?: (index) => void;
	setData?: (newArray) => void;
	onPastePointBtnClick?: (...args: any[]) => void;
	onEdit?: (...args: any[]) => void;
	onUpActivePoint?: (...args: any[]) => void;
	onDownActivePoint?: (...args: any[]) => void;
	whereCalled: "previewer" | "orderModal";
}

const PointsTable: FC<Props> = ({
	data,
	setData,
	activeRow,
	whereCalled,
	allowVertical = false,
	displayFooter = false,
	disabled = false,
	error = false,
	onRowClick = () => {},
	onAddBtnClick = () => {},
	onPastePointBtnClick = () => {},
	onDelete = () => {},
	onEdit = () => {},
	onUpActivePoint = () => {},
	onDownActivePoint = () => {},
}) => {
	const ref = useRef<HTMLDivElement | null>(null);
	const size = useSize(ref.current);
	const [vertical, setVertical] = useState(false);

	useEffect(() => {
		setVertical(allowVertical && size.width < 750);
	}, [ref, size]);

	const { t } = useTranslation();
	const I18_BASE_URL = "order_page.previewer";

	const globalLang = useTypedSelector((state) => state.language.current);

	const tableData = useMemo(
		() =>
			data.map((item, index) =>
				formatTableOrderPoint(
					{
						...item,
						id: index + 1,
					},
					globalLang,
				),
			),
		[data, globalLang],
	);

	const setDataMemorized = useMemo(
		() => (internalData) => setData?.(internalData.map((item) => item.raw)),
		[setData],
	);

	useKeyBindSettings("addPoint", (e) => {
		onAddBtnClick();
		e.preventDefault();
		e.stopPropagation();
	});

	useKeyBindSettings("insertPoint", (e) => {
		onPastePointBtnClick();
		e.preventDefault();
		e.stopPropagation();
	});

	useKeyBindSettings("editPoint", (e) => {
		onEdit();
		e.preventDefault();
		e.stopPropagation();
	});

	useKeyBindSettings("deletePoint", (e) => {
		onDelete(activeRow);
		e.preventDefault();
		e.stopPropagation();
	});

	const addPointKeybind = useKeyBindName("addPoint");
	const insertPointKeybind = useKeyBindName("insertPoint");
	const editPointKeybind = useKeyBindName("editPoint");
	const deletePointKeybind = useKeyBindName("deletePoint");

	return (
		<Flex
			ref={ref}
			wrap="nowrap"
			dir={vertical ? "column" : "row"}
			sizes="auto 1fr"
			maxedWidth
			maxedHeight
		>
			<Navigation dir={vertical ? "row" : "column"}>
				<DragButton />
				<PlusBlueBtn
					disabled={disabled}
					onClick={(...args) => !disabled && onAddBtnClick(...args)}
					title={`${t([
						`${I18_BASE_URL}.addPoint`,
						"Добавить точку",
					])} (${addPointKeybind})`}
				/>
				<EditButton
					disabled={disabled}
					onClick={(...args) =>
						!disabled && onPastePointBtnClick(...args)
					}
					icon={
						<SVGgeneral
							className={styles.buttonIcon}
							id="relocatePoint"
						/>
					}
					title={`${t([
						`${I18_BASE_URL}.pastePoint`,
						"Вставить точку",
					])} (${insertPointKeybind})`}
				/>
				<EditButton
					disabled={disabled}
					onClick={(...args) => !disabled && onEdit(...args)}
					title={`${t([
						`${I18_BASE_URL}.editPoint`,
						"Редактировать точку",
					])} (${editPointKeybind})`}
				/>
				<DeleteButton
					disabled={disabled}
					small
					title={`${t([
						`${I18_BASE_URL}.deletePoint`,
						"Удалить точку",
					])} (${deletePointKeybind})`}
					onClick={() => !disabled && onDelete(activeRow)}
				/>
				<Column>
					<ArrowButton
						disabled={disabled}
						svg="nav-item-arrow-up"
						onClick={(...args) =>
							!disabled && onUpActivePoint(...args)
						}
					/>
					<ArrowButton
						disabled={disabled}
						svg="nav-item-arrow-down"
						onClick={(...args) =>
							!disabled && onDownActivePoint(...args)
						}
					/>
				</Column>
				<div className={styles.setterActivePoint} />
			</Navigation>

			<Column sizes="1fr min-content" style={{ overflow: "hidden" }}>
				{vertical ? (
					<Column
						style={{
							overflowY: "scroll",
						}}
					>
						{tableData.map((address, index) => (
							<Row
								key={`${index + 1}`}
								style={{
									backgroundColor:
										activeRow === index
											? theme.colors.button_secondary
											: "white",
									boxShadow:
										index % 2 === 0
											? undefined
											: "0px 1px 6px rgba(33, 51, 63, 0.15)",
									paddingBlock: "10px",
								}}
								onClick={() => onRowClick(index)}
							>
								<Flex
									justify="center"
									align="center"
									style={{
										minWidth: "24px",
									}}
								>
									<MenuIcon
										fill={theme.colors.disabled_text}
									/>
								</Flex>

								<Column align="start" gaps="4px*">
									<Gray>{`${t([`point`, "Точка"])} ${
										index + 1
									}`}</Gray>
									<Primary>
										{[
											address.street,
											address.house,
											address.entrance,
											address.flat,
										]
											.filter((v) => v)
											.join(", ") ||
											t([
												`point_on_map`,
												"Точка на карте",
											])}
									</Primary>
									<Gray>
										{[address.city, address.polygon]
											.filter((v) => !!v)
											.join(", ")}
									</Gray>
								</Column>
							</Row>
						))}
					</Column>
				) : (
					<div
						className={styles.tableContainer}
						data-error={String(error)}
					>
						<StyledTableOrder>
							{whereCalled === "orderModal" ? (
								<TableOrderModal
									disabled={disabled}
									handleRowClick={(data) => {
										onRowClick(data.rowData.id - 1);
									}}
									activeClass
									headerHeight={26}
									rowHeight={40}
									defaultColumns={pointTableSchema}
									setData={setDataMemorized}
									data={tableData}
									tableLoading={false}
									activeRow={activeRow! + 1}
								/>
							) : (
								<TablePreviewer
									disabled={disabled}
									handleRowClick={(data) => {
										onRowClick(data.rowData.id - 1);
									}}
									activeClass
									headerHeight={26}
									rowHeight={40}
									defaultColumns={pointTableSchema}
									data={tableData}
									tableLoading={false}
									activeRow={activeRow! + 1}
								/>
							)}
						</StyledTableOrder>
					</div>
				)}

				{displayFooter && <Footer vertical={vertical} />}
			</Column>
		</Flex>
	);
};

export default PointsTable;
