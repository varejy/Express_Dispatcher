import React, { useState } from "react";
import ReactDOM from "react-dom";

import { Table } from "rsuite";
import { faker } from "@faker-js/faker";
import SpinnerIcon from "@rsuite/icons/legacy/Spinner";
import tableData from "./mock";

const { Column, HeaderCell, Cell } = Table;

const ModalTable = () => {
	const [a, setA] = useState();

	return (
		<Table
			isTree
			defaultExpandAllRows
			bordered
			cellBordered
			rowKey="value"
			height={400}
			data={tableData as any}
			shouldUpdateScroll={false}
			onExpandChange={(isOpen, rowData) => {
				console.log(isOpen, rowData);
			}}
		>
			<Column width={576}>
				<HeaderCell>Показатель</HeaderCell>
				<Cell dataKey="label" />
			</Column>
			<Column width={575}>
				<HeaderCell>Значение</HeaderCell>
				<Cell dataKey="data" />
			</Column>
		</Table>
	);
};

export default ModalTable;
