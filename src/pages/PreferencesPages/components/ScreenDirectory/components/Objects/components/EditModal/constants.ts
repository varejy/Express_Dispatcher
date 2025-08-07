import { Option } from "uikit";

function makeCreationTypes<Value extends string>(
	creationTypes: Option<Value>[],
) {
	return creationTypes;
}

export const creationTypes = makeCreationTypes([
	{
		key: "object",
		label: "Создание объекта",
		value: "object",
	},
	{
		key: "object-group",
		label: "Создание группы объектов",
		value: "object-group",
	},
]);

export const editObject = [
	{
		key: "object",
		label: "Редактирование объекта",
		value: "object",
	},
];

export const editObjectGroup = [
	{
		key: "object-group",
		label: "Редактирование группы объектов",
		value: "object-group",
	},
];

export default {
	creationTypes,
	editObject,
	editObjectGroup,
};
