import React, { FC, useMemo, useState } from "react";
import {
	Button,
	CheckBoxWithContent,
	Column,
	Flex,
	Icon,
	Option,
	OrderSelect,
	Row,
	theme,
	useInternal,
} from "uikit";
import { useTranslation } from "react-i18next";
import styled from "styled-components";
import { Accessor, TableColumn } from "../../../../Table/columns";
import { BaseInputModal } from "../../../../InputModals/BaseInputModal";
import SearchBar from "./SearchBar";

const StyledRoot = styled(Column)`
	overflow: hidden;

	font-weight: 600;
	background-color: ${theme.colors.button_secondary};
`;

const StyledContent = styled(Row)`
	padding: 4px;
	gap: 4px;

	overflow: hidden;
`;

const StyledColumn = styled(Column)`
	width: 500px;
	height: 100%;

	background-color: ${theme.colors.button_secondary};
	border-radius: 7px;
	overflow: hidden;
`;

const StyledFooter = styled(Row)`
	background-color: white;
	padding-inline: 16px;
	padding-block: 8px;
	gap: 5px;
	justify-content: end;
`;

const StyledColumnHeader = styled(Column)`
	background-color: white;
	box-shadow: 0px 3px 6px rgba(0, 0, 0, 0.05);
	z-index: 1;
`;

const StyledColumnBody = styled(Column)`
	overflow: hidden overlay;
	gap: 1px;

	${theme.scrollbar}
`;

interface StyledRowProps {
	height?: string;
}

const StyledRow = styled(Row)<StyledRowProps>`
	width: 100%;
	${({ height }) => height && `height: ${height};`}
	padding-left: 12px;
	padding-right: 16px;
	background-color: white;

	flex-shrink: 0;
	align-items: center;
	overflow: hidden;
`;

const StyledOrderSelect = styled(OrderSelect)`
	background-color: ${theme.colors.button_secondary} !important;
` as typeof OrderSelect;

interface Props {
	columns: TableColumn[];
	visibleColumnAccessors: TableColumn["accessor"][];
	onSubmit: (columns: TableColumn["accessor"][]) => void;
	onCancel: () => void;
}

const ColumnModal: FC<Props> = ({
	columns,
	visibleColumnAccessors: visibleColumnAccessorsExternal,
	onSubmit,
	onCancel,
}) => {
	const { t } = useTranslation();
	const [searchQuery, setSearchQuery] = useState("");
	const [visibleColumnAccessors, setVisibleColumnAccessors] = useState(
		visibleColumnAccessorsExternal,
	);
	const [orderedVisibleColumnAccessors, setOrderedVisibleColumnAccessors] =
		useInternal(visibleColumnAccessors);

	const filteredColumns = useMemo(() => {
		const query = searchQuery.trim();
		if (!query) return columns;

		const words = query
			.toLowerCase()
			.split(/\s+/)
			.filter((v) => !!v);

		return columns.filter((c) => {
			const label = c.label.toLowerCase();
			return words.every((word) => label.indexOf(word) !== -1);
		});
	}, [columns, searchQuery]);

	const columnsLookup = useMemo(() => {
		const lookup = {};

		columns.forEach((column) => {
			lookup[column.accessor] = column;
		});

		return lookup as Record<Accessor, TableColumn>;
	}, [columns]);

	const visibleColumns = useMemo(
		() =>
			visibleColumnAccessors
				.map((accessor) => columnsLookup[accessor])
				.filter((column) => !!column),
		[columnsLookup, visibleColumnAccessors],
	);

	const visibleColumnsOptions = useMemo<Option<string>[]>(
		() =>
			visibleColumns.map((column) => ({
				key: column.key,
				label: column.label,
				value: column.accessor,
			})),
		[visibleColumns],
	);

	return (
		<BaseInputModal<Accessor[]>
			dimmer
			hideDefaultButtons
			draggable={false}
			style={{
				height: "70%",
			}}
			title={t(`table.columnModal.title`) ?? `table.columnModal.title`}
			value={visibleColumnAccessors}
			onChange={setVisibleColumnAccessors}
			onSubmit={(newVisibleColumns) => {
				onSubmit(newVisibleColumns);
			}}
			onClose={onCancel}
			content={({ value, setValue, submit, cancel }) => (
				<StyledRoot>
					<StyledContent>
						<StyledColumn>
							<StyledColumnHeader>
								<SearchBar
									value={searchQuery}
									onChange={setSearchQuery}
								/>

								<StyledRow height="40px">
									<CheckBoxWithContent
										gap="12px"
										value={value.length === columns.length}
										onChange={(selectAll) => {
											setValue(
												selectAll
													? columns.map(
															(c) => c.accessor,
													  )
													: [],
											);
										}}
									>
										<div style={{ fontWeight: 600 }}>
											{t(`select_all`)}
										</div>
									</CheckBoxWithContent>
								</StyledRow>
							</StyledColumnHeader>

							<StyledColumnBody maxedHeight>
								{filteredColumns.map((column, i) => (
									<StyledRow key={i} height="40px">
										<CheckBoxWithContent
											gap="12px"
											value={value.includes(
												column.accessor,
											)}
											onChange={(isCheck) => {
												setValue((prev) =>
													isCheck
														? [
																...prev,
																column.accessor,
														  ]
														: prev.filter(
																(c) =>
																	c !==
																	column.accessor,
														  ),
												);
											}}
										>
											<div style={{ fontWeight: 600 }}>
												{column.label}
											</div>
										</CheckBoxWithContent>
									</StyledRow>
								))}
							</StyledColumnBody>
						</StyledColumn>

						<StyledColumn>
							<StyledColumnHeader>
								<StyledRow height="48px">
									<Row
										maxedWidth
										justify="space-between"
										align="center"
									>
										<Row gaps="5px">
											{`${t(
												`table.columnModal.selectedColumns`,
											)}: `}
											<div
												style={{
													color: theme.colors.accent,
												}}
											>
												{
													orderedVisibleColumnAccessors.length
												}
											</div>
										</Row>

										<Button.Button
											text={t(`clear`) ?? "Clear"}
											variant="negative"
											transparent
											hasPaddings={false}
											onClick={() => {
												setOrderedVisibleColumnAccessors(
													[],
												);
												setValue([]);
											}}
										/>
									</Row>
								</StyledRow>
							</StyledColumnHeader>

							<StyledColumnBody maxedHeight>
								<StyledOrderSelect
									options={visibleColumnsOptions}
									value={orderedVisibleColumnAccessors} // we pass Accessor[] but it accepts string[]
									onChange={(strings) => {
										const accessors = strings as Accessor[];
										// strings is technically Accessor[] because of the value
										// therefore we just cast it to Accessor[]

										setOrderedVisibleColumnAccessors(
											accessors,
										);
										setValue(accessors);
									}}
									renderRow={(
										option,
										index,
										providedProps,
									) => (
										<StyledRow
											key={index}
											height="40px"
											{...providedProps.rootProps}
											{...providedProps.dragHandleProps}
											justify="space-between"
										>
											<div>{option.label}</div>
											<Flex
												style={{ cursor: "pointer" }}
												onClick={() => {
													setValue((prev) =>
														prev.filter(
															(c) =>
																c !==
																option.value,
														),
													);
												}}
											>
												<Icon
													id="trash2"
													size={16}
													colors={[
														theme.colors.secondary,
													]}
												/>
											</Flex>
										</StyledRow>
									)}
								/>
							</StyledColumnBody>
						</StyledColumn>
					</StyledContent>

					<StyledFooter>
						<Button.Button
							variant="secondary"
							text={t(`cancel`) ?? "Cancel"}
							onClick={cancel}
						/>

						<Button.Button
							variant="primary"
							text={t(`save`) ?? "Save"}
							onClick={submit}
						/>
					</StyledFooter>
				</StyledRoot>
			)}
		/>
	);
};

export default ColumnModal;
