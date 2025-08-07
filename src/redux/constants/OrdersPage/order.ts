import * as yup from "yup";
import { LatLngLiteral } from "leaflet";
import { useCreateForm } from "../../../hooks/useCreateForm";
import { Bonus } from "../../../pages/MainPage/pages/Orders/components/OrderModal/types/bonuses";
import { Scaling } from "../../../pages/MainPage/pages/Orders/components/OrderModal/types/scaling";
import { PaymentMethod } from "../../../pages/MainPage/pages/Orders/components/OrderModal/types/paymentMethods";
import { PaymentParam } from "../../../pages/MainPage/pages/Orders/components/OrderModal/types/paymentParams";
import { Service } from "../../../pages/MainPage/pages/Orders/components/OrderModal/types/services";
import { Tariff } from "../../../pages/MainPage/pages/Orders/components/OrderModal/types/tariffs";
import { TaxiClass } from "../../../pages/MainPage/pages/Orders/components/OrderModal/types/taxiClass";
import { TransportationType } from "../../../pages/MainPage/pages/Orders/components/OrderModal/types/transportationTypes";
import getValidCityName from "../../../utils/getValidCityName";
import {
	isCompressed,
	decompressRoute,
} from "../../../utils/decompressRoute.util";

export const maxAdditionalPhoneCount = 2;

export interface IOrderPoint {
	type: string;

	name: string;
	country: string;
	countryCode: string;
	street: string;
	streetType: string;
	settlement: string;
	settlementType: string;
	district: string;
	region: string;
	coordinates: LatLngLiteral;
	sector?: any;

	house: string;
	flat: string;
	entrance: string;

	// custom house name given by the user
	customHouse?: string;
	// custom street name given by the user
	customStreet?: string;
}

export interface Schema {
	id?: number;
	points: IOrderPoint[];

	createdAt: number;
	rideNumber: number;
	totalRideCount: number;
	city?: string;

	transportationType: TransportationType;
	company?: string;
	fullName?: string;

	firstAddress?: string;
	lastAddress?: string;
	createDateOrder?: string | number;
	createTimeOrder?: string | number;

	phone?: string;
	additionalPhones: string[];
	confirmationMethod?: "by_code";
	code?: string;

	clientNote?: string;
	driverNote?: string;

	scheduledTime?: number;
	paymentMethod?: PaymentMethod;
	tariff?: Tariff;
	params?: PaymentParam;
	taxiClass?: TaxiClass;
	services?: (Service | undefined)[];

	bonus?: Bonus;
	accumulativeDiscountToUse?: number;
	rideBonus?: number;
	rideBonusPercent?: number;
	hasExtraCharge?: boolean;
	extraCharge?: number;
	extraChargeScaling?: Scaling;
	hasCompensation?: boolean;
	compensationToWhom?: "client" | "service";
	compensationAmount?: number;
	compensationScaling?: Scaling;
	hasDiscount?: boolean;
	discount?: number;
	doTopUpPhone?: boolean;
	phoneTopUpAmount?: number;

	price?: number;
	outOfTown?: number;
	idleTime?: number;
	additionalCost?: number;
	hourly?: number;
	companyID?: number;
	taxiServiceId?: number;

	car?: string;
}

const schema = {
	createdAt: yup.number().required(),
	rideNumber: yup.number().positive().integer().required(),
	totalRideCount: yup.number().positive().integer().required(),
	city: yup.string(),

	transportationType: yup.string().required(),
	company: yup.string(),
	fullName: yup.string(),

	phone: yup.number().required(),
	additionalPhones: yup
		.array()
		.of(yup.string().required())
		.max(2)
		.required()
		.default([]),
	confirmationMethod: yup.string(),
	code: yup.string(),

	clientNote: yup.string(),
	driverNote: yup.string(),

	scheduledTime: yup.number().required(),
	paymentMethod: yup.string(),
	tariff: yup.string(),
	params: yup.string(),
	taxiClass: yup.string(),
	services: yup.array().of(yup.string().required()).required(),

	bonus: yup.string(),
	accumulativeDiscountToUse: yup.number(),
	rideBonus: yup.number(),
	rideBonusPercent: yup.number(),
	hasExtraCharge: yup.bool(),
	extraCharge: yup.number(),
	extraChargeScaling: yup.string(),
	hasCompensation: yup.bool(),
	compensationToWhom: yup.string(),
	compensationAmount: yup.number(),
	compensationScaling: yup.string(),
	hasDiscount: yup.bool(),
	discount: yup.number(),
	doTopUpPhone: yup.bool(),
	phoneTopUpAmount: yup.number(),
	taxiServiceId: yup.number(),

	price: yup.number(),
	outOfTown: yup.number(),
	idleTime: yup.number(),
	additionalCost: yup.number(),
	hourly: yup.number(),
	car: yup.string(),
};

export const emptySchema: Schema = {
	createdAt: 0,
	rideNumber: 1,
	outOfTown: 0,
	idleTime: 0,
	price: 0,
	additionalCost: 0,
	hourly: 0,
	totalRideCount: 0,
	scheduledTime: 0,
	transportationType: "passenger",
	additionalPhones: [],

	bonus: "bonus",
	compensationToWhom: "client",
	phone: "",

	points: [],
};

export default function createEmptyOrder(): Schema {
	return { ...emptySchema };
}

export const useOrderForm = (values: Schema | undefined) =>
	useCreateForm<Schema>({
		yupObject: schema || {},
		values,
	});

export const formatOrder = (raw): any => {
	const passengers = [...raw.passengers];
	const points = passengers.flatMap((passenger) =>
		[...passenger.passengerPoints]
			.sort((a, b) => a.position - b.position)
			.flatMap((passengerPoint, index) => ({
				...raw.additionalParameters.points[index],
				coordinates: passengerPoint.point,
				sector: raw.sectors?.find(
					(sector) =>
						sector.point.lng === passengerPoint.point.lng &&
						sector.point.lat === passengerPoint.point.lat,
				),
			})),
	);

	return {
		...raw,
		route: isCompressed(raw.route) ? decompressRoute(raw.route) : null,
		points: points.filter(Boolean),
	};
};

export const createOrderPointFromQuery = (response, lang: string) => {
	const details = response.properties.language[lang];

	return createOrderPoint({
		...details,
		house: details.number,
		type: response.type,
		coordinates: response.coordinates || response.properties.geoCentroid,
		sector: response.sector,
	});
};

export const createOrderPoint = (
	params: Partial<IOrderPoint> & { type: string; coordinates: LatLngLiteral },
): IOrderPoint => ({
	type: params.type,
	flat: params.flat || "",
	entrance: params.entrance || "",
	name: params.name || "",
	house: params.house || "",
	country: params.country || "",
	countryCode: params.countryCode || "",
	sector: params.sector,
	street: params.street || "",
	streetType: params.streetType || "",
	settlement: params.settlement || "",
	settlementType: params.settlementType || "",
	district: params.district || "",
	region: params.region || "",
	coordinates: params.coordinates,
	customStreet: params.customStreet,
	customHouse: params.customHouse,
});

interface IPersonPhone {
	number: number;
	group?: number;
}

interface IPersonEmail {
	value: string;
	group?: number;
}
export interface ICreateCustomerParams {
	readonly password?: string;
	readonly name: string;
	readonly phones: IPersonPhone[];
	readonly emails: IPersonEmail[];

	readonly surname?: string;
	readonly fatherName?: string;
	readonly birthday?: Date;
	readonly city?: string;
	readonly country?: string;
	readonly address?: string;
}

export const STRINGIFY_POINT_TYPES = {
	/**
	 * Address format. Example:
	 * "ул. Шевченко, 1"
	 * "пл. Степана Бандеры, 13"
	 * "Точка на карте"
	 */
	ADDRESS: "address",

	/**
	 * Settlement format. Example:
	 * "г. Львов"
	 * "с. Люботин (Львівська область)"
	 * "г. Борисполь (Киевская область, Бориспольский район)"
	 * "Точка на карте"
	 */
	SETTLEMENT: "settlement",

	/**
	 * District format. Example:
	 * "Львівська область"
	 */
	STREET: "street_district",
	FULL: "full",
} as const;

type StringifyPointType =
	(typeof STRINGIFY_POINT_TYPES)[keyof typeof STRINGIFY_POINT_TYPES];

const splitStrings = (separator: string, ...strings: any[]) =>
	strings
		.filter((a) => a?.trim())
		.join(separator)
		.trim();

export const stringifyPoint = (
	point: Partial<IOrderPoint>,
	type: StringifyPointType = STRINGIFY_POINT_TYPES.ADDRESS,
): string => {
	switch (type) {
		case STRINGIFY_POINT_TYPES.FULL: {
			let districtBuffer = "";
			let streetBuffer = "";
			let settlementBuffer = "";

			if (point.settlementType) {
				const prefix = `${point.settlementType[0]}.`;
				settlementBuffer += `${prefix} ${point.settlement}`;
			}

			if (point.region) {
				districtBuffer += point.region;
			}
			if (point.district) {
				districtBuffer += districtBuffer
					? `, ${point.district}`
					: point.district;
			}

			const distBrackets = districtBuffer ? `(${districtBuffer})` : "";

			if (point.street) {
				const street = splitStrings(
					" ",
					point.streetType,
					point.street,
					point.house || point.customHouse,
				);

				streetBuffer = street || "";
			}

			if (point.type === "object" || point.type === "adminLevel3") {
				const firstP = splitStrings(
					", ",
					settlementBuffer,
					point.name,
					streetBuffer,
				);

				return `${firstP} ${distBrackets}`.trim();
			}

			if (streetBuffer) {
				const parts = splitStrings(
					", ",
					settlementBuffer,
					streetBuffer,
				);
				return `${parts} ${distBrackets}`.trim();
			}

			const a = settlementBuffer
				? `${settlementBuffer} ${distBrackets}`
				: districtBuffer;

			return a || "Точка на карте";
		}

		case STRINGIFY_POINT_TYPES.SETTLEMENT: {
			let buffer = getValidCityName(
				point.settlementType,
				point.settlement,
			).trim();

			if (buffer && (point.region || point.district)) {
				buffer += ` (${splitStrings(
					", ",
					point.region,
					point.district,
				)})`;
			}

			return buffer || "Точка на карте";
		}

		case STRINGIFY_POINT_TYPES.ADDRESS:
		case STRINGIFY_POINT_TYPES.STREET: {
			let buffer = "";

			if (point.type === "localObject") {
				buffer = splitStrings(" ", point.streetType, point.street);

				if (buffer && (point.house || point.customHouse)) {
					buffer = ` (${buffer}, ${point.house})`;
				}

				return `${point.name || (point as any).title} ${buffer}`.trim();
			}

			if (point.customStreet) buffer = point.customStreet;
			else if (point.street) {
				buffer = `${point.streetType} ${point.street}`.trim();
				if (point.district) buffer += ` (${point.district})`;
			} else if (point.district) {
				return point.district;
			} else {
				return "Точка на карте";
			}

			if (type === STRINGIFY_POINT_TYPES.ADDRESS) {
				return [buffer, point.customHouse || point.house]
					.filter((a) => a)
					.join(", ");
			}

			return buffer;
		}

		default: {
			return `Unexpected stringify point type '${type}'. Please check stringifyPoint function call`;
		}
	}
};
