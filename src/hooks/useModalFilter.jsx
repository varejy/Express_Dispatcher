import React from "react";

export default function useModelFilterHook(
	originColumns,
	reduxColumns = [],
	useChecked = true,
) {
	const nColumns = [];
	const accessorArray = originColumns.map((i) => i.accessor);
	reduxColumns
		.filter((i) => (useChecked ? i.isChecked === true : true))
		.filter((item) => accessorArray.indexOf(item.accessor) !== -1)
		.forEach((item) =>
			nColumns.push({
				...originColumns[accessorArray.indexOf(item.accessor)],
				isChecked: item.isChecked,
			}),
		);
	return nColumns;
}
