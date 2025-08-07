import React from "react";
import styled from "styled-components";
import { Button, Icon, InputGroup, Row, react, theme } from "uikit";
import SearchIconBorders from "../../../../../../../../components/SearchIconBorders";
import SearchTextBox from "../../../../../../../../components/SearchTextBox";
import StyledRoot from "./StyledRoot";
import Filter from "./components/Filter";
import NativeFilter from "./components/NativeFilter";

const StyledInputGroup = styled(InputGroup.InputGroup)`
	width: 280px !important;
`;

declare namespace Header {
	interface Value extends Filter.Value {
		query: string;
		native: NativeFilter.Value;
	}

	interface Props extends Filter.PropsBase, NativeFilter.Props {
		onEdit: () => void;
		onDelete: () => void;

		notSelected: boolean;
		handleOpenModal: () => void;
	}
}

const defaultValue: Header.Value = {
	query: "",
	native: "all",
	activity: "all",
};

const Header = react.inputify<Header.Props, Header.Value>(
	({
		value = defaultValue,
		onChange,

		onEdit,
		onDelete,

		notSelected,
		handleOpenModal,
	}) => (
		<StyledRoot>
			<Row gaps="10px*">
				<Button.Button
					icon={
						<Icon
							id="plus"
							size={16}
							colors={[theme.colors.white]}
						/>
					}
					onClick={() => {
						handleOpenModal();
					}}
				/>
				<Button.Button
					variant="secondary"
					icon={<Icon id="pencil" size={20} />}
					disabled={!notSelected}
					onClick={() => onEdit()}
				/>
				<Button.Button
					variant="secondary"
					icon={<Icon id="trash" size={20} />}
					disabled={!notSelected}
					onClick={() => onDelete()}
				/>
			</Row>

			<Row gaps="10px*">
				<NativeFilter
					value={value.native}
					onChange={(native) => {
						onChange({
							...value,
							native,
						});
					}}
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
						value={value.query}
						onChange={(query) => {
							onChange({
								...value,
								query,
							});
						}}
						placeholder="Искать по ключевым словам..."
					/>
				</StyledInputGroup>

				<Filter
					value={value}
					onChange={(newValue) => {
						onChange({
							...value,
							...newValue,
						});
					}}
				/>
			</Row>
		</StyledRoot>
	),
);

export default Header;
