import { LatLng, LatLngLiteral } from "leaflet";
import { Dispatch } from "react";
import { SliderData } from "uikit/dist/components/OrderTabs";
import { Schema } from "../../../../../../../redux/constants/OrdersPage/order";

interface IDefaultCity {
	value: string;
	coordinates: Array<number> | LatLngLiteral;
	settlement?: string | { ru: string; uk: string; en: string };
}
export interface TabState {
	services: any[];
	classes: any[];
	customerId: number | null;
	defaultCity: IDefaultCity;
	popularAddresses: any[];
	additionalNumbers: number;

	modals: {
		time: boolean;
		classes: boolean;
		services: boolean;
		editableParam?: keyof Schema | null;
	};
}

export interface Tab {
	uid: number;
	id?: number;
	data: SliderData;
	form: Schema;
	validator: Record<keyof Schema, boolean>;
	state: TabState;
	setState: Dispatch<React.SetStateAction<TabState>>;
}
