import React, { FC, PropsWithChildren, useMemo, useState } from "react";

import styled from "styled-components";
import { Button, Column, Icon, InputGroup, Row, theme } from "uikit";
import { useTranslation } from "react-i18next";
import Modal from "../../../../../../../../../../../../../components/ModalController/Modal";
import Footer from "../../../../Footer";
import SearchIconBorders from "../../../../../../../../../../../../../components/SearchIconBorders";
import SearchTextBox from "../../../../../../../../../../../../../components/SearchTextBox";
import BaseModal from "../../../../../../../../../../../../../components/InputModals/BaseModal";
import TransportTable from "../../../../../../../../../components/TransportTable";
import {
	useTypedDispatch,
	useTypedSelector,
} from "../../../../../../../../../../../../../redux/store";
import tableColumns, {
	defaultTableColumns,
	defaultVisibleTableColumns,
} from "../../../../../../../../../../../../../redux/reducers/TableColumns";
import TableSettings from "../../../../../../../../../../../../../components/TableSettings";

const StyledInputGroup = styled(InputGroup.InputGroup)`
	width: 280px !important;
`;

const StyledRoot = styled(Column)`
	background-color: white;
	width: 70vw;
	height: 70vh;

	.title {
		font-family: "Lato";
		font-style: normal;
		font-weight: 800;
		font-size: 20px;
		line-height: 28px;
		color: #21333f;
	}
`;
interface Props {
	save: (values) => void;
	cancel: () => void;
	selected: any[];
	setSelected: (value) => void;
}

export default function SelectModal({
	save,
	cancel,
	selected,
	setSelected,
}: Props) {
	const { t } = useTranslation();
	const [query, setQuery] = useState("");

	const dispatch = useTypedDispatch();
	const { transports } = useTypedSelector(
		(state) => state.accountsReducer.transportsReducer,
	);
	const columns = useTypedSelector(
		(state) => state.tableColumns.visible.vehicles,
	);
	const [localSelected, setLocalSelected] = useState(selected || []);

	return (
		<BaseModal title="Выберите транспорт из списка" dimmer onClose={cancel}>
			<div
				style={{
					borderRadius: "10px",
				}}
			>
				<StyledRoot>
					<Column style={{ height: "100%" }}>
						<Row
							justify="flex-end"
							gaps="8px*"
							style={{ padding: "16px" }}
						>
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
									}}
									placeholder="Искать по ключевым словам..."
								/>
							</StyledInputGroup>
							<Button.Button
								variant="secondary"
								icon={<Icon id="filters" size={20} />}
								onClick={() => {}}
							/>
						</Row>

						<TransportTable
							columns={columns}
							onEdit={(value) => console.log(value)}
							languageFilter={"ru"}
							data={transports || []}
							selected={localSelected}
							onChangeSelected={(values) =>
								setLocalSelected(values)
							}
						/>

						<TableSettings
							value={columns}
							columns={useMemo(
								() =>
									defaultTableColumns.vehicles.map(
										(column) => ({
											...column,
											label: t(column.label),
										}),
									),
								[t],
							)}
							defaultValue={defaultVisibleTableColumns.vehicles}
							onChange={(newColumns) => {
								dispatch(
									tableColumns.actions.setVisibleColumns({
										table: "vehicles",
										columns: newColumns as typeof columns,
									}),
								);
							}}
						/>
					</Column>
				</StyledRoot>
				<Footer save={() => save(localSelected)} cancel={cancel} />
			</div>
		</BaseModal>
	);
}
