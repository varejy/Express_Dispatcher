export interface responseDriverShiftsModel {
	id: number;
	isLatest: boolean;
	openedAt: string;
	closedAt: string | null;
	startLunchAt: string;
	endLunchAt: string | null;
	lunchInterval: number | null;
	executor: Executor;
	openedBy: OpenedBy;
	schedule: Schedule;
	car: Car;
}

export interface Executor {
	id: number;
	createdAt: string;
	updatedAt: string;
	deletedAt: string | null;
	status: string;
	workingStatus: boolean;
	login: string;
	executorPriority: any;
	callSign: string;
	notes: string | null;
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
	deletedAt: string | null;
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
	issuedAt: string | null;
	issuedBy: string;
	birthPlace: string;
	residencePlace: string;
}

export interface Person2 {
	id: number;
	name: string;
	surname: string;
	fatherName: string;
	birthday: string | null;
	country: string | null;
	city: string | null;
	address: string | null;
	createdAt: string;
	updatedAt: string;
	deletedAt: string | null;
}

export interface Schedule {
	id: number;
	name: Name;
	default: boolean;
	active: boolean;
	createdAt: string;
	updatedAt: string;
	deletedAt: string | null;
	additionalFields: any;
	interval: boolean;
	minInterval: number;
	maxInterval: number;
	lunchInterval: number;
	isLunchIntervalEnabled: boolean;
	opened: boolean;
	isWeek: boolean;
}

export interface Name {
	en: string;
	ru: string;
	uk: string;
}

export interface Car {
	id: number;
	createdAt: string;
	updatedAt: string;
	deletedAt: any;
	settings: Settings;
	status: boolean;
	callSign: string;
	notes: string;
	additionalFields: AdditionalFields;
	color: Color;
	model: Model;
}

export interface Color {
	id: number;
	createdAt: string;
	updatedAt: string;
	name: Name;
	value: number;
	active: boolean;
	deletedAt: any;
}

export interface Model {
	id: number;
	name: string;
	active: boolean;
	native: boolean;
	position: string;
	createdAt: string;
	updatedAt: string;
	deletedAt: any;
	brand: Brand;
}

export interface Brand {
	id: number;
	name: string;
	active: boolean;
	native: boolean;
	createdAt: string;
	updatedAt: string;
	deletedAt: any;
}
