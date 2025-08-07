import React, { useState } from "react";
import { useDispatch } from "react-redux";
import styled from "styled-components";
import { Button, Icon, InputGroup, Row, theme } from "uikit";
import { useDebouncedCallback } from "use-debounce/lib";
import searchCarModel from "../../../../../../../../redux/services/Preferences/CarsModels/searchCarModel";
import SearchIconBorders from "../../../../../../../../components/SearchIconBorders";
import SearchTextBox from "../../../../../../../../components/SearchTextBox";
import { SVGgeneral } from "../../../../../../../../utils/generalSprite";

const StyledRoot = styled.div`
	width: 100%;
	display: flex;
	padding: 8px;
	justify-content: space-between;
	align-items: center;
`;

const StyledInputGroup = styled(InputGroup.InputGroup)`
	width: 280px !important;
`;

export default function Header({
	handleOpenModal,
	onDelete,
	onEdit,
	notSelected,
}) {
	const [query, setQuery] = useState("");

	const dispatch = useDispatch();

	const debounceSearch = useDebouncedCallback((value) => {
		dispatch(searchCarModel(value));
	}, 300);

	return (
		<StyledRoot>
			<Row gaps="40px*">
				<Row gaps="10px*">
					<Button.Button
						variant="primary"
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
					<Button.Button
						variant="secondary"
						icon={<SVGgeneral id="top-up-balance" size={20} />}
						disabled={!notSelected}
						onClick={() => {}}
					/>
					<Button.Button
						variant="secondary"
						icon={<SVGgeneral id="orders-history" size={20} />}
						disabled={!notSelected}
						onClick={() => {}}
					/>
				</Row>
				<Row gaps="10px*">
					<Button.Button
						variant="secondary"
						disabled={!notSelected}
						icon={<SVGgeneral id="transaction-history" size={20} />}
						onClick={() => {}}
					/>
					<Button.Button
						variant="secondary"
						icon={<SVGgeneral id="rate-history" size={20} />}
						disabled={!notSelected}
						onClick={() => {}}
					/>
					<Button.Button
						variant="secondary"
						icon={<SVGgeneral id="message-to-driver" size={20} />}
						disabled={!notSelected}
						onClick={() => {}}
					/>
					<Button.Button
						variant="secondary"
						icon={<SVGgeneral id="sms-to-driver" size={20} />}
						disabled={!notSelected}
						onClick={() => {}}
					/>
					<Button.Button
						variant="secondary"
						icon={<SVGgeneral id="phone-locked" size={20} />}
						disabled={!notSelected}
						onClick={() => {}}
					/>
				</Row>
			</Row>
			<Row gaps="10px*">
				<Button.Button
					variant="secondary"
					icon={<SVGgeneral id="save" size={20} />}
					disabled={!notSelected}
					onClick={() => {}}
				/>
				<Button.Button
					variant="secondary"
					icon={<SVGgeneral id="print" size={20} />}
					disabled={!notSelected}
					onClick={() => {}}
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
				<Button.Button
					variant="secondary"
					icon={<Icon id="filters" size={20} />}
					onClick={() => {}}
				/>
			</Row>
		</StyledRoot>
	);
}
