import React, { FC, useState } from "react";
import { Button } from "semantic-ui-react";
import { SVGgeneral } from "../../../../utils/generalSprite";
import { TableColumn } from "../../../Table/columns";
import ColumnModal from "./ColumnModal";

interface Props {
	columns: TableColumn[];
	visibleColumns: TableColumn["accessor"][];
	onChange: (columns: TableColumn["accessor"][]) => void;
}

const ColumnSetupBlock: FC<Props> = ({ columns, visibleColumns, onChange }) => {
	const [displayModal, setDisplayModal] = useState(false);

	return (
		<>
			{displayModal && (
				<ColumnModal
					columns={columns}
					visibleColumnAccessors={visibleColumns}
					onSubmit={(newVisibleColumns) => {
						onChange(newVisibleColumns);
						setDisplayModal(false);
					}}
					onCancel={() => setDisplayModal(false)}
				/>
			)}

			<Button
				labelPosition="left"
				onClick={() => {
					setDisplayModal(true);
				}}
				size="mini"
			>
				<SVGgeneral id="fluent" className="exit_btn_svg" />
				Столбцы
			</Button>
		</>
	);
};

export default ColumnSetupBlock;
