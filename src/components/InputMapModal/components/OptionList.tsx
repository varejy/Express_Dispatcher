/* eslint-disable no-shadow */

import React, { useCallback, useEffect, useMemo, useRef } from "react";
import styled from "styled-components";
import { theme } from "uikit";
import { Option } from "..";

const StyledOptionList = styled.div`
	width: 100%;
	display: flex;
	flex-direction: column;
	overflow-x: hidden;
	overflow-y: overlay;

	&::-webkit-scrollbar {
		width: 3px;
	}

	&::-webkit-scrollbar-thumb {
		background-color: ${`${theme.colors.primary}33`};
	}

	&::-webkit-scrollbar-track {
		background-color: transparent;
	}
`;

const StyledOptionWrapper = styled.div`
	user-select: none;
	cursor: pointer;
`;

export type OptionRender<T> = (
	option: Option<T>,
	toggleSelect: () => void,
	index: number,
) => React.ReactNode;
export type SearchFilter<T> = (option: Option<T>, query: string) => boolean;

export interface Props<T> {
	query: string;
	options: Option<T>[];
	optionRender: OptionRender<T>;
	searchFilter: SearchFilter<T>;
	onSelect: (option: Option<T>) => void;
}

export function OptionList<T extends React.Attributes>({
	query,
	options,
	optionRender,
	searchFilter,
	onSelect,
}: Props<T>) {
	const ref = useRef<HTMLDivElement | null>(
		null,
	) as React.MutableRefObject<HTMLDivElement | null>;
	const first = useRef(true);

	const scrollIntoFirstSelected = useCallback((isSelected: boolean) => {
		if (first.current && isSelected) {
			first.current = false;
			return ref;
		}

		return null;
	}, []);

	useEffect(() => {
		ref.current?.scrollIntoView();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [ref.current]);

	const filteredOptions = useMemo(() => {
		ref.current = null;

		const filteredOptions = options
			.filter((option) => searchFilter(option, query))
			.map((option, index) => (
				<StyledOptionWrapper
					ref={scrollIntoFirstSelected(option.selected)}
					key={option.value.key}
				>
					{optionRender(option, () => onSelect(option), index)}
				</StyledOptionWrapper>
			));

		return filteredOptions.length === 0 ? (
			<StyledOptionWrapper />
		) : (
			filteredOptions
		);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [options, query]);

	return <StyledOptionList>{filteredOptions}</StyledOptionList>;
}
