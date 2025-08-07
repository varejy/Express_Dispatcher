/* eslint-disable react/require-default-props */

import React, { useMemo } from "react";
import styled from "styled-components";
import { useInternal, theme } from "uikit";
import {
	OptionList,
	OptionRender,
	SearchFilter,
} from "./components/OptionList";

const StyledAdvancedSelect = styled.div`
	max-height: 286px;
	display: flex;
	flex-direction: column;
	flex-wrap: nowrap;
	justify-content: space-between;
	align-items: center;
	overflow: hidden;
	cursor: pointer;

	&.withBorder {
		background-color: white;
		border: 1px solid ${theme.colors.color_border_basic};
		/* border-radius: 5px; */
	}

	&:hover {
		border-color: ${theme.colors.primary};
	}
`;

export type DisplaySelected<T> = (selected: T[]) => JSX.Element;

export interface Option<T> {
	selected: boolean;
	value: T;
}

export interface Props<T> {
	// general props:
	isOpen?: boolean;
	// setTipsVisible?: (status: boolean) => void
	options?: any[];
	selectedOptions?: any[];
	query?: string;

	// options related props:
	displaySelected: DisplaySelected<T>;
	searchFilter: SearchFilter<T>;
	optionRender: OptionRender<T>;
	onSelect?: (selectedOption: T[]) => void;
}

export function InputWithTips<T extends React.Attributes>({
	// general props:
	isOpen = false,
	// setTipsVisible = () => { },
	options: externalOptions = [],
	selectedOptions = [],
	query = "",

	// option list related props:
	displaySelected,
	searchFilter,
	optionRender,
	onSelect = () => {},
}: Props<T>) {
	const wrappedOptions = useMemo(
		() =>
			externalOptions.map((option) => ({
				selected: selectedOptions.includes(option),
				value: option,
			})),
		[externalOptions, selectedOptions],
	);
	const [options, setOptions] = useInternal(wrappedOptions);

	return (
		<StyledAdvancedSelect className={isOpen ? "withBorder" : ""}>
			{isOpen && (
				<OptionList
					query={query}
					options={options}
					optionRender={optionRender}
					searchFilter={searchFilter}
					onSelect={(option) => {
						const selected = [option.value];
						onSelect(selected);
						setOptions(
							options.map((o) =>
								o.selected || o === option
									? {
											...o,
											selected: o === option,
									  }
									: o,
							),
						);
					}}
				/>
			)}
			{displaySelected(
				options.filter((o) => o.selected).map((o) => o.value),
			)}
		</StyledAdvancedSelect>
	);
}
