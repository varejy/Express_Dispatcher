import React, { Dispatch, FC } from "react";

import Root from "./components/Root";
import "rsuite/dist/rsuite.min.css";
import { Language } from "../../../../../../../../assets/languages/langs";
import ModelTable from "./components/ModelTable";

const Content: FC<Content.Props> = ({
	loading,
	language,
	data,
	selected,
	sort,

	onChangeSelected,
	onChangeSort,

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

		data: (unknown & { id: number })[];

		loading: boolean;
		language: Language;

		onChangeSelected: Dispatch<number[]>;
		onChangeSort: Dispatch<Sort>;

		onEdit: Dispatch<number>;
		onLoadMore: () => void;
	}
}

export default Content;
