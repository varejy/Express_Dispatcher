import React, { FC, Key, useRef } from "react";
import { Draggable } from "react-beautiful-dnd";
import styled from "styled-components";
import { theme, react, Row } from "uikit";
import { SVGgeneral } from "../../../../../../../../../../../../utils/generalSprite";

interface RootProps {
	selected: boolean;
}

const Root = styled(Row)<Row.Props & RootProps>`
	padding: 7px 6px;

	background: ${theme.colors.white};

	cursor: pointer;

	${({ selected }) =>
		selected
			? `
      box-shadow: 0px 2px 6px rgba(0, 0, 0, 0.15);

      z-index: 5;
    `
			: ""}
`;

interface NameProps {
	selected: boolean;
	status: boolean;
}

const Name = styled.div<NameProps>`
	font-family: "Lato";
	font-style: normal;
	font-weight: 400;
	font-size: 14px;
	line-height: 17px;

	color: ${({ selected, status }) =>
		// eslint-disable-next-line no-nested-ternary
		selected
			? theme.colors.accent
			: !status
			? theme.colors.disabled_text
			: theme.colors.primary};

	text-overflow: ellipsis;
	overflow: hidden;
	white-space: nowrap;

	user-select: none;
`;

const DraggableArea = styled.div`
	cursor: grab;
`;

export interface Props {
	id: Key;
	index: number;

	name: string;
	selected: boolean;
	editing: boolean;
	status: boolean;

	onSelect: (ctrl: boolean) => void;
	onUnselect: () => void;
	onEdit: () => void;
}

export const Item: FC<Props> = ({
	id,
	index,

	name,
	selected,
	editing,
	status,

	onSelect,
	onUnselect,
	onEdit,
}) => {
	const rootRef = useRef<HTMLDivElement | null>(null);

	return (
		<Draggable key={id} draggableId={id.toString()} index={index}>
			{(provided) => (
				<Root
					ref={(element) => {
						react.setRefValue<HTMLElement | null>(
							provided.innerRef,
							element,
						);

						rootRef.current = element;
					}}
					{...provided.draggableProps}
					align="center"
					gaps="6px"
					selected={selected}
					onClick={(event) => {
						if (selected && event.ctrlKey) {
							onUnselect();

							return;
						}

						onSelect(event.ctrlKey);
					}}
					onDoubleClick={() => {
						if (!editing) onEdit();
					}}
				>
					<DraggableArea {...provided.dragHandleProps}>
						<SVGgeneral
							id="drag_icon"
							fill={theme.colors.disabled_text}
						/>
					</DraggableArea>
					<Name selected={selected} status={status}>
						{name}
					</Name>
				</Root>
			)}
		</Draggable>
	);
};
