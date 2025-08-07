import { Option, OrderSelect, ToggleGroup, keys } from "uikit";

export type DataKind = "value" | "meta";

export type BaseEntry<
	Data extends DataKind,
	Type extends string,
	Value,
	CustomProps extends object = Record<string, unknown>,
> = Data extends "meta" ? { type: Type } & CustomProps : Value;

export type BooleanEntry<
	Data extends DataKind,
	Value extends boolean = boolean,
> = BaseEntry<Data, "boolean", Value, { style?: "checkbox" | "toggle" }>;

export type NumberEntry<
	Data extends DataKind,
	Value extends number = number,
> = BaseEntry<Data, "number", Value, { unit?: string }>;

export type StringEntry<
	Data extends DataKind,
	Value extends string = string,
> = BaseEntry<Data, "string", Value>;

export type ColorEntry<
	Data extends DataKind,
	Value extends string = string,
> = BaseEntry<Data, "color", Value>;

export type KeybindEntry<
	Data extends DataKind,
	Value extends keys.Keybind = keys.Keybind,
> = BaseEntry<Data, "keybind", Value>;

export type SelectEntry<Data extends DataKind, Value> = BaseEntry<
	Data,
	"select",
	Value,
	{ options: Option<Value>[]; style?: "dropdown" | "radio" }
>;

export type MultiSelectEntry<
	Data extends DataKind,
	Value,
	Values extends Value[] | undefined = Value[] | undefined,
> = BaseEntry<Data, "multiselect", Values, { options: Option<Value>[] }>;

export type OrderSelectEntry<
	Data extends DataKind,
	Value extends OrderSelect.Value = OrderSelect.Value,
> = BaseEntry<
	Data,
	"orderselect",
	Value,
	{ options: OrderSelect.OwnProps<string>["options"] }
>;

export type ToggleGroupEntry<
	Data extends DataKind,
	Value extends ToggleGroup.Value = ToggleGroup.Value,
> = BaseEntry<Data, "togglegroup", Value, { labels: ToggleGroup.Labels }>;

export type SettingEntry<
	Data extends DataKind,
	SelectValue = never,
	MultiSelectValue = never,
> =
	| BooleanEntry<Data>
	| NumberEntry<Data>
	| StringEntry<Data>
	| ColorEntry<Data>
	| KeybindEntry<Data>
	| SelectEntry<Data, SelectValue>
	| MultiSelectEntry<Data, MultiSelectValue>
	| OrderSelectEntry<Data>
	| ToggleGroupEntry<Data>;

export type SettingMetaData<
	SelectValue = never,
	MultiSelectValue = never,
> = SettingEntry<"meta", SelectValue, MultiSelectValue>;

export type SettingValue<
	SelectValue = never,
	MultiSelectValue = never,
> = SettingEntry<"value", SelectValue, MultiSelectValue>;

export type EntryList<
	Data extends DataKind,
	SelectValue = never,
	MultiSelectValue = never,
> = Record<string, SettingEntry<Data, SelectValue, MultiSelectValue>>;

export interface EntryGroup<KeyofableEntries, Prefix extends string = ""> {
	title: `${Prefix}${string}`[];
	entryKeys: Exclude<keyof KeyofableEntries, number | symbol>[];
}
