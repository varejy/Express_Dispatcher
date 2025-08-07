import React, { Dispatch, FC, Key, useMemo, useState } from "react";
import styled from "styled-components";

import { Column } from "uikit";
import { PolygonList as PolygonsListType } from "../../type";
import { Header } from "./components/Header";
import { List } from "./components/List";

const Root = styled(Column)`
	overflow: hidden;
`;

export interface Props {
	value: PolygonsListType;
	selected: Key[];
	editing: boolean;

	onAdd: () => void;

	onChange: Dispatch<PolygonsListType>;
	onChangeSelected: Dispatch<Key[]>;
	onChangeEditing: Dispatch<boolean>;
}

export const PolygonList: FC<Props> = ({
	value,
	selected,
	editing,

	onAdd,

	onChange,
	onChangeSelected,
	onChangeEditing,
}) => {
	const [search, setSearch] = useState<string>("");
	const [hideActive, setHideActive] = useState<boolean>(false);

	const filteredValue = useMemo(
		() =>
			value.filter(
				(polygon) =>
					hideActive <= polygon.status && // same as (hideActive ? polygon.status : true) &&
					(search
						? polygon.name
								.toLowerCase()
								.includes(search.toLowerCase())
						: true),
			),
		[value, search, hideActive],
	);

	return (
		<Root gaps="2px">
			<Header
				search={search}
				hideActive={hideActive}
				onChangeSearch={setSearch}
				onChangeHideActive={setHideActive}
				onAdd={onAdd}
			/>
			<List
				value={filteredValue}
				selected={selected}
				editing={editing}
				onChange={onChange}
				onChangeSelected={onChangeSelected}
				onChangeEditing={onChangeEditing}
			/>
		</Root>
	);
};
