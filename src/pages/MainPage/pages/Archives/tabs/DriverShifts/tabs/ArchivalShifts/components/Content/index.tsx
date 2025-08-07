import React, { Dispatch, FC } from "react";

import Root from "./Root";
import "rsuite/dist/rsuite.min.css";
import { Language } from "../../../../../../../../../../assets/languages/langs";
import ModelTable from "./ModelTable";
import { DriverShiftsData, columns } from "./ModelTable/constants";

const Content: FC<Content.Props> = ({
	loading,
	language,
	data,
	selected,
	sort,

	onChangeSelected,
	onChangeSort,
	openShiftModal,
	onEdit,
	onLoadMore,
}) => (
	<Root sizes="1fr">
		<ModelTable
			selected={selected}
			sort={sort}
			loading={loading}
			data={data}
			language={language}
			openShiftModal={openShiftModal}
			onChangeSelected={onChangeSelected}
			onChangeSort={onChangeSort}
			onEdit={onEdit}
			onLoadMore={onLoadMore}
		/>
	</Root>
);

declare namespace Content {
	type Sort = ModelTable.Sort;

	interface Props {
		selected: number[];
		sort: Sort;

		data: DriverShiftsData[];

		loading: boolean;
		language: Language;

		onChangeSelected: Dispatch<number[]>;
		onChangeSort: Dispatch<Sort>;
		openShiftModal: () => any;
		onEdit: Dispatch<number>;
		onLoadMore: () => void;
	}
}

export default Content;
