/* eslint-disable no-shadow */

import React, { memo } from "react";
import { Icon, InputGroup, theme } from "uikit";
import styled from "styled-components";
import SearchIconBorders from "../../../../../../components/SearchIconBorders";
import SearchTextBox from "../../../../../../components/SearchTextBox";
import ControlButtons from "../ControlButtons";
import InternalFilters from "./components/Filters";
import Root from "./components/Root";

const StyledInputGroup = styled(InputGroup.InputGroup)`
	width: 280px !important;
`;

const Header = memo<Header.Props>(
	({ onAdd, onEdit, onDelete, onCopy, search }) => (
		<Root gaps="10px*" align="center" justify="space-between" maxedWidth>
			<ControlButtons
				onAdd={onAdd}
				onEdit={onEdit}
				onDelete={onDelete}
				onCopy={onCopy}
			/>
			{search && (
				<StyledInputGroup sizes="auto 1fr">
					<SearchIconBorders>
						<Icon
							id="search2"
							size={16}
							colors={[theme.colors.disabled_text]}
						/>
					</SearchIconBorders>
					<SearchTextBox placeholder="Введите поисковой запрос..." />
				</StyledInputGroup>
			)}
		</Root>
	),
);

declare namespace Header {
	interface Props {
		onAdd: () => void;
		onEdit: () => void;
		onDelete: () => void;
		onCopy: () => void;
		onSearch: () => void;
		search: boolean;
	}

	namespace Filters {
		type Value = InternalFilters.Value;
		type Props = InternalFilters.Props;
	}
}

export default Header;
