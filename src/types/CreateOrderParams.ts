import IOrderCarParams from "./OrderCarParams";
import IPassengerParams from "./PassangerParams";

interface ICreateOrderParams {
	executors: number[];
	cars: IOrderCarParams[];
	passengers: (number | IPassengerParams)[];
	orderNote?: string;
	orderDate: Date | string;
	taxiServiceId: number;
	additionalParams?: any;
}

export default ICreateOrderParams;
