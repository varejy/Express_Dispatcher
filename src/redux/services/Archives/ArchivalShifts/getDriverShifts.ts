import { cloneDeep } from "lodash";
import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";

interface Props {
	limit?: number;
	offset?: number;
	query?: string;
	executorIds?: number[];
	openedByIds?: number[];
	isLatest?: boolean;
	order?: {
		openedAt?: string;
	};
}

interface requestData {
	items: Item[];
	paginations: Pagination;
}

interface Pagination {
	limit: number | null;
	offset: number;
	count: number;
}

interface Item {
	id: number;
	isLatest: boolean;
	openedAt: string;
	closedAt: string | null;
	startLunchAt: string;
	endLunchAt: string | null;
	lunchInterval: string | null;
	executor: Executor;
}

export interface Executor {
	id: number;
	createdAt: string;
	updatedAt: string;
	deletedAt: string | null;
	status: string;
	workingStatus: boolean;
	login: string;
	executorPriority: string | null;
	callSign: string | null;
	notes: string | null;
	active: boolean;
	passwordAutoReset: boolean;
	executorPriorityStatus: boolean;
	settings: Settings;
	additionalFields: AdditionalFields;
}

export interface Settings {
	fontName: string;
	fontSize: number;
	language: string;
}

export interface AdditionalFields {
	bankCard: {
		notes: string;
		number: number;
		issuedAt: string;
	};
}

export interface OpenedBy {
	id: number;
	callSign: string;
	v: number;
	login: string;
	password: string;
	notes: string;
	status: string;
	settings: Settings2;
	additionalFields: AdditionalFields2;
	closedAt: string | null;
	ipWhiteList: any[];
	createdAt: string;
	updatedAt: string;
	deletedAt: string | null;
}

export interface Settings2 {
	colors: Colors;
	hotkeys: Hotkeys;
	fontName: string;
	fontSize: number;
	language: string;
}

export interface Colors {}

export interface Hotkeys {
	tab1: string[];
	tab2: string[];
	tab3: string[];
	tab4: string[];
	tab5: string[];
	tab6: string[];
	tab7: string[];
	tab8: string[];
	tab9: string[];
	tab10: string[];
	tab11: string[];
	tab12: string[];
	addPoint: string[];
	newOrder: string[];
	copyOrder: string[];
	editOrder: string[];
	editPoint: string[];
	closeOrder: string[];
	deletePoint: string[];
	insertPoint: string[];
	searchFilterStreet: string[];
	searchFilterObjects: string[];
	searchFilterLocalObjects: string[];
}

export interface AdditionalFields2 {
	taxId: string;
	phones: any[];
	passport: Passport;
}

export interface Passport {
	number: string;
	series: string;
	issuedAt: string | null;
	issuedBy: string;
	birthPlace: string;
	residencePlace: string;
}

export default function getDriverShifts(props?: Props) {
	return async (dispatch): Promise<requestData | null> => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		const data = props
			? await createRPCQuery(() =>
					prpcow?.theirsModel.executorShiftJournal.getAll({
						limit: props?.limit,
					}),
			  )
			: await createRPCQuery(() =>
					prpcow?.theirsModel.executorShiftJournal.getAll(),
			  );

		if (!data) return null;

		return data;
	};
}
