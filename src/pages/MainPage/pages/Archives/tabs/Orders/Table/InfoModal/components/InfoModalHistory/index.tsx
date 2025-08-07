import React, { FC } from "react";
import { Column } from "uikit";
import { History } from "../../../../../../../../../../redux/services/Order/getHistory";
import ActionDescription from "./ActionDescription";

interface Props {
	history: History[];
}

const InfoModalHistory: FC<Props> = ({ history }) => (
	<Column
		maxedWidth
		maxedHeight
		style={{
			padding: "5px",
			paddingBottom: "0",
			backgroundColor: "white",

			overflowX: "hidden",
			overflowY: "auto",
		}}
	>
		<Column style={{ backgroundColor: "white" }}>
			<Column
				gaps="5px*"
				style={{
					borderRadius: "5px",
					overflow: "hidden",
				}}
			>
				{history.map((entry) => (
					<ActionDescription key={entry.id} entry={entry} />
				))}
			</Column>
		</Column>
	</Column>
);

export default InfoModalHistory;
