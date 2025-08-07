import React from "react";
import { CheckBoxWithContent, Column, react } from "uikit";

const defaultValue: Content.Value = {
	showAll: true,
	showObjects: false,
	showStreets: false,
	showHiddenInMobileApp: false,
	hideNotActive: false,
};

const selectShowAll: Partial<Content.Value> = {
	showObjects: false,
	showStreets: false,
	showHiddenInMobileApp: false,
	hideNotActive: false,
};

const unselectShowAll: Partial<Content.Value> = {
	showObjects: true,
	showStreets: true,
	showHiddenInMobileApp: true,
	hideNotActive: true,
};

const selectNotShowAll: Partial<Content.Value> = {
	showAll: false,
};

const Content = react.inputify<Content.PropsBase, Content.Value>(
	({
		value = defaultValue,

		onChange,
	}) => (
		<Column gaps="12px*">
			<CheckBoxWithContent
				gap="10px"
				value={value?.showAll}
				onChange={(showAll) =>
					onChange({
						...value,
						showAll,
						...(showAll ? selectShowAll : unselectShowAll),
					})
				}
			>
				Отображать все
			</CheckBoxWithContent>
			<CheckBoxWithContent
				value={value?.showObjects}
				gap="10px"
				onChange={(showObjects) =>
					onChange({
						...value,
						showObjects,
						...(showObjects ? selectNotShowAll : {}),
					})
				}
			>
				Отображать объекты
			</CheckBoxWithContent>
			<CheckBoxWithContent
				value={value?.showStreets}
				gap="10px"
				onChange={(showStreets) =>
					onChange({
						...value,
						showStreets,
						...(showStreets ? selectNotShowAll : {}),
					})
				}
			>
				Отображать улицы
			</CheckBoxWithContent>
			<CheckBoxWithContent
				gap="10px"
				value={value?.showHiddenInMobileApp}
				onChange={(showHiddenInMobileApp) =>
					onChange({
						...value,
						showHiddenInMobileApp,
						...(showHiddenInMobileApp ? selectNotShowAll : {}),
					})
				}
			>
				Скрытые в клиентском приложении
			</CheckBoxWithContent>
			<CheckBoxWithContent
				gap="10px"
				value={value?.hideNotActive}
				onChange={(hideNotActive) =>
					onChange({
						...value,
						hideNotActive,
						...(hideNotActive ? selectNotShowAll : {}),
					})
				}
			>
				Скрыть не активные
			</CheckBoxWithContent>
		</Column>
	),
);

declare namespace Content {
	interface Value {
		showAll: boolean;
		showObjects: boolean;
		showStreets: boolean;
		showHiddenInMobileApp: boolean;
		hideNotActive: boolean;
	}

	export interface PropsBase {}
}

export default Content;
