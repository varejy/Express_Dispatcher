/* eslint-disable no-param-reassign */
import { CaseReducer, PayloadAction, createSlice } from "@reduxjs/toolkit";
import { LatLngLiteral } from "leaflet";
import moment from "moment";
import { GetExecutorLocationsHistoryFilters } from "../../../services/Executor/getExecutorTrack";

export interface Track {
	startTimestamp: number;
	endTimestamp: number;
	durationMS: number;
	data: TrackData;
}

export interface TrackData {
	executorCallSign: string;
	id: number;
	segments: TrackPoint[][];
}

export interface TrackPoint {
	carCallSign: string;
	carId: number;
	carNumber: string;

	executorCallSign: string;
	executorId: number;

	date: number;

	accuracy: number;
	point: LatLngLiteral;
	direction: LatLngLiteral;
	altitude: number;
	speed: number;

	taxiServiceId: number[];
}

interface State {
	loading: boolean;
	callsignExists?: boolean;
	filters: GetExecutorLocationsHistoryFilters;

	player: {
		position: number;
	};

	track?: Track;
}

const initialState: State = {
	loading: false,
	filters: {
		dateRange: {
			from: moment().startOf("day").toDate(),
			to: moment().endOf("day").toDate(),
		},
	},

	player: {
		position: 0,
	},
};

type Reducer<P> = CaseReducer<State, PayloadAction<P>>;

const setLoading: Reducer<State["loading"]> = (state, { payload }) => {
	state.loading = payload;
};

const setCallsignExists: Reducer<State["callsignExists"]> = (
	state,
	{ payload },
) => {
	state.callsignExists = payload;
};

const setPlayerPosition: Reducer<State["player"]["position"]> = (
	state,
	{ payload },
) => {
	state.player.position = payload;
};

const setRoute: Reducer<TrackData> = (state, { payload: track }) => {
	const start = track.segments.at(0)?.at(0)?.date;
	const end = track.segments.at(-1)?.at(-1)?.date;

	if (start == null || end == null) {
		state.track = {
			startTimestamp: -1,
			endTimestamp: -1,
			durationMS: -1,
			data: track,
		};
	} else {
		state.track = {
			startTimestamp: start,
			endTimestamp: end,
			durationMS: end - start,
			data: track,
		};
	}
};

const modifyFilters: Reducer<Partial<State["filters"]>> = (
	state,
	{ payload },
) => {
	state.filters = {
		...state.filters,
		...payload,
	};
};

const archiveGPSLog = createSlice({
	name: "archiveGPSLog",
	initialState,
	reducers: {
		setLoading,
		setCallsignExists,
		setPlayerPosition,
		setRoute,
		modifyFilters,
	},
});

export default archiveGPSLog;
