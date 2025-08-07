/* eslint-disable no-shadow */
import React, { Dispatch, FC } from "react";
import { Pagination as PaginationBase } from "uikit";
import PageSizeSelector from "./components/PageSizeSelector";
import Root from "./components/Root";

const Pagination: FC<Pagination.Props> = ({
	total,
	page,
	pageSize,
	onChangePage,
	onChangePageSize: onChangePerPage,
}) => (
	<Root gaps="10px" align="center" justify="space-between">
		<PageSizeSelector
			total={total}
			value={pageSize}
			onChange={(pageSize) => {
				onChangePage(0);
				onChangePerPage(pageSize);
			}}
		/>
		<PaginationBase
			total={total}
			pageSize={pageSize}
			value={page}
			onChange={onChangePage}
		/>
	</Root>
);

declare namespace Pagination {
	interface Props {
		total: number;
		page: number;
		pageSize: number;

		onChangePage: Dispatch<number>;
		onChangePageSize: Dispatch<number>;
	}
}

export default Pagination;
