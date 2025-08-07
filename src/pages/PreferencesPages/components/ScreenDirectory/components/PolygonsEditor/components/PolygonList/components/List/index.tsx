import React, { Dispatch, FC, Key } from "react";
import styled from "styled-components";
import { theme, Column } from "uikit";
import { DragDropContext, Droppable } from "react-beautiful-dnd";
import { clone } from "lodash";
import { PolygonList } from "../../../../type";
import { Item } from "./components/Item";

const Root = styled.div`
	position: relative;

	width: 100%;
	height: 100%;

	overflow-y: auto;

	${theme.scrollbar}

	background: ${theme.colors.white};

	box-shadow: 0px 3px 6px rgba(0, 0, 0, 0.08);
`;

const Container = styled(Column)`
	background: ${theme.colors.button_secondary};
`;

function reorder<T extends any[]>(
	list: T,
	sourceIndex: number,
	destinationIndex: number,
): T {
	const result = clone(list);

	const [removed] = result.splice(sourceIndex, 1);

	result.splice(destinationIndex, 0, removed);

	return result;
}

export interface Props {
	value: PolygonList;
	selected: Key[];
	editing: boolean;

	onChange: Dispatch<PolygonList>;
	onChangeSelected: Dispatch<Key[]>;
	onChangeEditing: Dispatch<boolean>;
}

export const List: FC<Props> = ({
	value,
	selected,
	editing,

	onChange,
	onChangeSelected,
	onChangeEditing,
}) => (
	<DragDropContext
		onDragEnd={(result) => {
			const sourceIndex = result.source.index;
			const destinationIndex = result.destination?.index;

			if (typeof destinationIndex === "undefined") return;

			const newValue = reorder(value, sourceIndex, destinationIndex).map(
				(polygon, index) => ({
					...polygon,

					position: value.length - index,
				}),
			);

			onChange(newValue);
		}}
	>
		<Root>
			<Droppable droppableId="droppable">
				{(provided) => (
					<Container
						ref={provided.innerRef}
						{...provided.droppableProps}
						gaps="1px*"
						maxedWidth
					>
						{value.map((item, index) => (
							<Item
								key={item.id}
								id={item.id}
								index={index}
								name={item.name}
								selected={selected.includes(item.id)}
								editing={editing}
								status={item.status}
								onSelect={(ctrl) => {
									onChangeSelected(
										ctrl
											? [...selected, item.id]
											: [item.id],
									);
									onChangeEditing(false);
								}}
								onUnselect={() => {
									if (!selected.includes(item.id)) return;

									const newSelected = [...selected];

									newSelected.splice(
										newSelected.indexOf(item.id),
										1,
									);

									onChangeSelected(newSelected);
									onChangeEditing(false);
								}}
								onEdit={() => {
									onChangeSelected([item.id]);
									onChangeEditing(true);
								}}
							/>
						))}
					</Container>
				)}
			</Droppable>
		</Root>
	</DragDropContext>
);
