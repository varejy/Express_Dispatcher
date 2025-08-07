import React, { useContext, useMemo } from "react";
import styled from "styled-components";
import {
	Budge,
	Button,
	CheckBox,
	Column,
	Flex,
	Grid,
	GridDragArea,
	Row,
	theme,
} from "uikit";
import { useTranslation } from "react-i18next";
import { Column as TableColumn } from "rsuite-table";
import { SVGgeneral } from "../../../utils/generalSprite";
import { files } from "../../../pages/MainPage/pages/Orders/style/OrderSVG";
import { useTypedSelector } from "../../../redux/store";
import HeaderCell from "./components/HeaderCell";
import Cell from "./components/Cell";
import Table from "./components/Table";
import useModelSubscribe from "../../../hooks/useModelSubscribe";
import Parking from "../../../services/Parking";

const Header = styled(Row)`
	height: 40px;
	width: 100%;
	background: #ffffff;
	z-index: 9;
	padding: 4px 12px;
	box-shadow: 0px 2px 4px #4b576126;
`;

const StyledCell = styled.div<{ active: boolean; background?: string }>`
	color: ${(props) =>
		props.active ? theme.colors.primary : "lightgray"} !important;
	background: ${(props) => props?.background || "transparent"};

	${theme.longWord}
`;

const DragButtonRoot = styled(Flex)`
	flex-basis: 18px;

	cursor: grab;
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
function ParkingsWidget(props) {
	const fullModelData = useModelSubscribe({}, Parking);
	const parkings: Parking.Model[] = useMemo(
		() => fullModelData?.cache ?? [],
		[fullModelData?.cache],
	);

	const globalLang = useTypedSelector((state) => state.language.current);
	const { t } = useTranslation();

	const tableFooter = useMemo(
		() => (
			<>
				<Column
					style={{
						borderTop: `1.5px solid ${theme.colors.button_secondary}`,
						paddingInline: "8px",
						paddingBlock: "4px",
					}}
				>
					<span className="totalRow">{`${t(
						`order_page.parkings.inParking`,
						"На секторах",
					)}: ${
						parkings.filter((item) => item.bySector).length
					}`}</span>
					<span className="totalRow">{`${t(
						`order_page.parkings.awayParking`,
						"Вне секторов",
					)}: ${
						parkings.filter((item) => !item.bySector).length
					}`}</span>
				</Column>
			</>
		),
		[parkings.length, t],
	);

	return (
		<Column maxedWidth maxedHeight>
			<Header maxedWidth justify="space-between">
				<Row gaps="4px*" align="center">
					<DragButton />
					<Button.Button icon={<SVGgeneral id="plus" />} />
					<Budge.Budge
						circle={false}
						active={false}
						style="primary"
						onClick={() => {}}
						icon={files}
						id="edit"
					/>
				</Row>
				<Row gaps="4px*">
					<Budge.Budge circle={false} icon={files} id="refresh" />
					<Budge.Budge circle={false} icon={files} id="gear" />
					<Budge.Budge circle={false} icon={files} id="filtered" />
				</Row>
			</Header>
			<Column sizes="1fr auto" maxedHeight maxedWidth>
				<Table
					data={parkings}
					virtualized
					headerHeight={44}
					rowHeight={44}
					// hea
					loading={false}
					onScroll={() => {}}
					shouldUpdateScroll={false}
					rowClassName={(rowData) => ""}
				>
					<TableColumn flexGrow={0.2}>
						<HeaderCell verticalAlign="middle" align="center">
							Парковка
						</HeaderCell>
						<Cell>
							{(rowData) => (
								<StyledCell active={rowData.active}>
									{rowData.name[globalLang]}
								</StyledCell>
							)}
						</Cell>
					</TableColumn>
					<TableColumn width={44}>
						<HeaderCell verticalAlign="middle">
							Количество водителей
						</HeaderCell>
						<Cell
							style={{
								display: "flex",
								justifyContent: "center",
							}}
						>
							{(rowData) => (
								<StyledCell active={rowData.active}>
									0
								</StyledCell>
							)}
						</Cell>
					</TableColumn>
					<TableColumn flexGrow={0.4}>
						<HeaderCell verticalAlign="middle" align="center">
							Поз. водителей
						</HeaderCell>
						<Cell verticalAlign="middle" align="center">
							{(rowData) => (
								<StyledCell
									active={rowData.active}
								></StyledCell>
							)}
						</Cell>
					</TableColumn>
				</Table>
				<div>{tableFooter}</div>
			</Column>
		</Column>
	);
}

export default ParkingsWidget;
