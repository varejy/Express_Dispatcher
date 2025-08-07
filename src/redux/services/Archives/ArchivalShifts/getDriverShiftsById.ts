import { cloneDeep } from "lodash";
import { getPRPC } from "../../../../hooks/usePRPC";
import createRPCQuery from "../../../../utils/createRPCQuery.util";
import setTransports from "../../../actions/Accounts/Transports/setTransports";

interface Props {
	id: number;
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

export interface Item {
	id: number;
	isLatest: boolean;
	openedAt: string;
	closedAt: any;
	startLunchAt: string;
	endLunchAt: any;
	lunchInterval: any;
	executor: Executor;
	openedBy: OpenedBy;
}

export interface Executor {
	id: number;
	createdAt: string;
	updatedAt: string;
	deletedAt: any;
	status: string;
	workingStatus: boolean;
	login: string;
	executorPriority: any;
	callSign: any;
	notes: any;
	active: boolean;
	passwordAutoReset: boolean;
	executorPriorityStatus: boolean;
	settings: Settings;
	additionalFields: AdditionalFields;
	person: Person;
}

export interface Settings {
	fontName: string;
	fontSize: number;
	language: string;
}

export interface AdditionalFields {
	bankCard: BankCard;
}

export interface BankCard {
	notes: string;
	number: number;
	issuedAt: string;
}

export interface Person {
	id: number;
	name: string;
	surname: string;
	fatherName: string;
	birthday: string;
	country: string;
	city: string;
	address: string;
	createdAt: string;
	updatedAt: string;
	deletedAt: any;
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
	closedAt: any;
	ipWhiteList: any[];
	createdAt: string;
	updatedAt: string;
	deletedAt: any;
	person: Person2;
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
	issuedAt: any;
	issuedBy: string;
	birthPlace: string;
	residencePlace: string;
}

export interface Person2 {
	id: number;
	name: string;
	surname: string;
	fatherName: string;
	birthday: any;
	country: any;
	city: any;
	address: any;
	createdAt: string;
	updatedAt: string;
	deletedAt: any;
}

export default function getDriverShiftsById(props?: Props) {
	return async (dispatch) => {
		const prpcow = getPRPC();

		if (!prpcow) return null;

		const data = await createRPCQuery(() =>
			prpcow?.theirsModel.executorShiftJournal.getById(props?.id),
		);

		console.log("data", data);
		if (!data) return null;

		return data;
	};
}
