/* eslint-disable no-shadow */

import React, { Dispatch, Key, memo, useCallback } from "react";
import {
	Icon,
	InputGroup,
	MultiSelect,
	Option,
	Row,
	Select,
	theme,
} from "uikit";
import Map from "../../../../../../../../../redux/services/Map";
import SearchIconBorders from "../../../../../../../../../components/SearchIconBorders";
import SearchTextBox from "../../../../../../../../../components/SearchTextBox";
import Language from "../../../../../../../../../services/Language";
import { statuses } from "./constants";
import CompaniesAndTaxiServicesFilter from "../../../../../../../../../components/CompaniesAndTaxiServicesFilter";
import { useTypedSelector } from "../../../../../../../../../redux/store";

const Filters = memo<Filters.Props>(({ value, onChange }) => {
	const globalLang = useTypedSelector((state) => state.language.current);

	const languageOnSelect = useCallback(
		(option: Option<Map.Language>) => {
			onChange?.({
				...value,

				language: option.value,
			});
		},
		[onChange, value],
	);

	const searchTextBoxOnChange = useCallback(
		(search: string) => {
			onChange?.({
				...value,

				search,
			});
		},
		[onChange, value],
	);

	const statusesOnChange = useCallback(
		(statuses: Key[]) => {
			onChange?.({
				...value,

				statuses: statuses as Filters.Value["statuses"],
			});
		},
		[onChange, value],
	);

	return (
		<Row sizes="200px! 200px! 66px! 270px!" gaps="12px 10px*" align="center">
			<CompaniesAndTaxiServicesFilter
				companies={[1, 3, 2]}
				language={globalLang}
				taxiServices={["all"]}
				onChangeCompanies={() => ""}
				onChangeTaxiServices={() => ""}
			/>
			<Select<Map.Language>
				options={Language.constants.select.options.shortened}
				value={value.language}
				onSelect={languageOnSelect}
			/>
			<InputGroup.InputGroup sizes="auto 1fr">
				<SearchIconBorders>
					<Icon
						id="search2"
						size={16}
						colors={[theme.colors.disabled_text]}
					/>
				</SearchIconBorders>
				<SearchTextBox
					placeholder="Введите поисковый запрос..."
					value={value.search}
					onChange={searchTextBoxOnChange}
				/>
			</InputGroup.InputGroup>
		</Row>
	);
});

declare namespace Filters {
	interface Value {
		statuses: (typeof statuses)[0]["value"][];
		language: Map.Language;
		search: string;
	}

	interface Props {
		value: Value;

		onChange: Dispatch<Value>;
	}
}

export default Filters;
