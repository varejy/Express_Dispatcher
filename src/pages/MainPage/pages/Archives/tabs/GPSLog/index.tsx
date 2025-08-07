/* eslint-disable no-shadow */

import React from "react";
import { Column, Row } from "uikit";
import {
	useTypedDispatch,
	useTypedSelector,
} from "../../../../../../redux/store";
import archiveGPSLog from "../../../../../../redux/reducers/Archives/GPSLog";
import GPSLogHeader from "./components/Header";
import { getExecutorLocationsHistory } from "../../../../../../redux/services/Executor/getExecutorTrack";
import PlayerControl from "./components/PlayerContol";
import GPSLogMapContainer from "./components/MapContainer";

const GPSLog = () => {
	const dispatch = useTypedDispatch();
	const { player, track } = useTypedSelector((state) => state.archiveGPSLog);

	return (
		<Column maxedWidth maxedHeight justify="stretch" align="center">
			<GPSLogHeader
				onSearch={(filters) => {
					archiveGPSLog.actions.setLoading(true);
					archiveGPSLog.actions.modifyFilters(filters);

					dispatch(getExecutorLocationsHistory({ filters }));
				}}
			/>

			<Row
				style={{
					position: "relative",
					width: "100%",
				}}
			>
				<Row
					style={{
						position: "absolute",
						width: "100%",
						zIndex: 500,
						backgroundColor: "rgba( 0, 0, 0, .3 )",
					}}
					sizes="1fr"
				>
					<PlayerControl
						position={player.position}
						onChangePosition={(pos) => {
							dispatch(
								archiveGPSLog.actions.setPlayerPosition(pos),
							);
						}}
						durationMS={track?.durationMS ?? 0}
					/>
				</Row>
			</Row>

			<GPSLogMapContainer />
		</Column>
	);
};

export default GPSLog;
