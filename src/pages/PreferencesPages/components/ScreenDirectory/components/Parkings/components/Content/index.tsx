/* eslint-disable no-shadow */

import React, { Dispatch, FC, useCallback, useMemo, useState } from "react";
import { Row } from "uikit";
import { clone } from "lodash";
import List from "./components/List";
import Editor from "./components/Editor";
import Language from "../../../../../../../../services/Language";
import Sector from "../../../../../../../../services/Sector";

const Content: FC<Content.Props> = ({
	value,

	language,
	sectors,

	canCancel,
	canSave,

	onChange,

	onSave,
	onCancel,
}) => {
	const [editing, setEditing] = useState(false);

	const mapValueItemByKey = useMemo(
		() =>
			value.items.reduce((accumulator, item) => {
				accumulator[item.id] = item;

				return accumulator;
			}, {} as Record<number, Content.Item>),
		[value],
	);

	const listValue = useMemo<List.Value>(
		() =>
			value.items
				.filter((item) => !item.disabled)
				.map((item) => ({
					id: item.id,

					taxiServiceId: item.taxiServiceId,

					position: item.position,
					name: item.name,

					selected: item.selected,
					modified: item.modified,
					valid: item.valid,
					bySector: item.bySector,

					active: item.active,
				})),
		[value],
	);

	const editorValue = useMemo<Editor.Value>(
		() => ({
			items: value.items.map((item) => ({
				id: item.id,

				taxiServiceId: item.taxiServiceId,

				name: item.name,
				vertices: item.vertices,

				selected: item.selected,
				creating: item.creating,
				modified: item.modified,
				disabled: item.disabled,

				active: item.active,
			})),

			showOnlyFiltered: value.showOnlyFiltered,
		}),
		[value],
	);

	const listOnChange = useCallback(
		(listValue: List.Value) => {
			const newValue = clone(value);

			newValue.items = clone(newValue.items);

			listValue.forEach((item) => {
				const newItem = clone(mapValueItemByKey[item.id]);
				const index = newValue.items.findIndex(
					(newValueItem) => newValueItem.id === item.id,
				);

				if (newItem.selected !== item.selected) setEditing(false);

				newItem.id = item.id;

				newItem.taxiServiceId = item.taxiServiceId;

				newItem.position = item.position;
				newItem.name = item.name;

				newItem.selected = item.selected;

				newItem.active = item.active;

				newValue.items[index] = newItem;
			});

			onChange(newValue);
		},
		[mapValueItemByKey, onChange, value],
	);

	const editorOnChange = useCallback(
		(value: Editor.Value) => {
			onChange({
				items: value.items.map((item) => {
					const newItem = clone(mapValueItemByKey[item.id]);

					if (newItem.selected !== item.selected) setEditing(false);

					newItem.id = item.id;

					newItem.vertices = item.vertices;

					newItem.selected = item.selected;
					newItem.creating = item.creating;
					newItem.modified = item.modified;
					newItem.disabled = item.disabled;

					return newItem;
				}),

				showOnlyFiltered: value.showOnlyFiltered,
			});
		},
		[mapValueItemByKey, onChange],
	);

	const stopEditingDecorator = useCallback(
		(callback: () => void) => () => {
			setEditing(false);
			callback();
		},
		[],
	);

	// eslint-disable-next-line react-hooks/exhaustive-deps
	const editorOnSave = useCallback(stopEditingDecorator(onSave), [onSave]);

	// eslint-disable-next-line react-hooks/exhaustive-deps
	const editorOnCancel = useCallback(stopEditingDecorator(onCancel), [
		onCancel,
	]);

	return (
		<Row maxedWidth maxedHeight sizes="300px! 1fr">
			<List
				value={listValue}
				editing={editing}
				language={language}
				onChange={listOnChange}
				onChangeEditing={setEditing}
			/>
			<Editor
				value={editorValue}
				editing={editing}
				language={language}
				sectors={sectors}
				canCancel={canCancel}
				canSave={canSave}
				onChange={editorOnChange}
				onChangeEditing={setEditing}
				onSave={editorOnSave}
				onCancel={editorOnCancel}
			/>
		</Row>
	);
};

declare namespace Content {
	type Item = List.Item & Editor.Item;
	interface Value {
		items: Item[];

		showOnlyFiltered: boolean;
	}

	type Details = never;

	interface Props {
		value: Value;

		language: Language;
		sectors?: Sector.Model[];

		canCancel: boolean;
		canSave: boolean;

		onChange: Dispatch<Value>;

		onSave: () => void;
		onCancel: () => void;
	}
}

export default Content;
