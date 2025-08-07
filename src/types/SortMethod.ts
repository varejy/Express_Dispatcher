import { SortType } from "rsuite-table";

interface TableSortMethod<Column extends string = string> {
	column: Column;
	type?: SortType;
}

export default TableSortMethod;
