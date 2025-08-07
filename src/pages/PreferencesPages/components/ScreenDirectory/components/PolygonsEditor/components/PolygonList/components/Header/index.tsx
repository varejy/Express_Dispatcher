import React, { Dispatch, FC } from "react";

import styled from "styled-components";
import {
	theme,
	Button,
	CheckBoxWithContent,
	Column,
	InputBorders,
	InputGroup,
	Row,
	TextBox,
	useInternal,
} from "uikit";
import { SVGgeneral } from "../../../../../../../../../../utils/generalSprite";

const Root = styled.div`
	padding: 8px 14px 10px;

	box-shadow: 0px 3px 6px rgba(0, 0, 0, 0.08);

	z-index: 1;
`;

const Title = styled.div`
	font-family: "Lato";
	font-style: normal;
	font-weight: 700;
	font-size: 16px;
	line-height: 18px;

	user-select: none;
`;

const SearchTextBox = styled(TextBox.TextBox)`
	.${InputBorders.classes.borders} {
		padding: 4px 8px 4px 0;
	}

	.${TextBox.classes.input} {
		font-size: 13px;
		line-height: 18px;
		height: 18px;
	}
`;

const SearchIconBorders = styled(InputBorders.InputBorders)`
	.${InputBorders.classes.borders} {
		padding: 5px 6px 5px 8px;
	}
`;

const CheckBoxContent = styled.div`
	font-family: "Lato";
	font-style: normal;
	font-weight: 400;
	font-size: 13px;
	line-height: 14px;
`;

export interface Props {
	search: string;
	hideActive: boolean;

	onChangeSearch: Dispatch<string>;
	onChangeHideActive: Dispatch<boolean>;

	onAdd: () => void;
}

export const Header: FC<Props> = ({
	search,
	hideActive,

	onChangeSearch,
	onChangeHideActive,

	onAdd,
}) => {
	const [internalHideActive, setInternalHideActive] = useInternal(hideActive);

	return (
		<Root>
			<Column gaps="8px 10px" align="stretch">
				<Row gaps="10px" align="center" justify="space-between">
					<Title>Список полигонов</Title>
					<Button.Button
						icon={
							<SVGgeneral
								id="plus"
								style={{ margin: 2, fill: theme.colors.white }}
							/>
						}
						onClick={onAdd}
					/>
				</Row>
				<InputGroup.InputGroup sizes="auto 1fr">
					<SearchIconBorders>
						<SVGgeneral
							id="search"
							fill={theme.colors.disabled_text}
						/>
					</SearchIconBorders>
					<SearchTextBox
						placeholder="Поиск по полигонам..."
						value={search}
						onChange={onChangeSearch}
					/>
				</InputGroup.InputGroup>
				<CheckBoxWithContent
					value={internalHideActive}
					gap="10px"
					onChange={(value) => {
						setInternalHideActive(value);
						onChangeHideActive?.call(null, value);
					}}
				>
					<CheckBoxContent>Скрыть неактивные</CheckBoxContent>
				</CheckBoxWithContent>
			</Column>
		</Root>
	);
};
