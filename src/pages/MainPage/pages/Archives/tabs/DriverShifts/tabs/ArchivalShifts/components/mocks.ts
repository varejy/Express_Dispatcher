import { DriverShiftsData } from "./Content/ModelTable/constants";

export const driversDataMocks: DriverShiftsData[] = [
	{
		callSign: "Gogo",
		car: "Audi",
		carParks: "32",
		color: "Red",
		garageNumber: "123",
		governmentNumber: "312",
		lastCompletedOrderDate: "23.06.2023",
		name: "Anton",
		rating: "4.5",
		startDate: "25.06.2023",
		surname: "Ivanov",
		userStartedShift: "18:30",
		driverStartedShift: "18:30",
		driverEndedShift: "19:20",
		endDate: "25.06.2023",
		userEndedShift: "19:20",
	},
	{
		callSign: "TuT",
		car: "Nissan",
		carParks: "11",
		color: "White",
		garageNumber: "21",
		governmentNumber: "88",
		lastCompletedOrderDate: "17.06.2023",
		name: "Yaroslav",
		rating: "4.9",
		startDate: "15.06.2023",
		surname: "Malishko",
		userStartedShift: "06:28",
		driverEndedShift: "07:20",
		driverStartedShift: "06:28",
		endDate: "15.06.2023",
		userEndedShift: "07:20",
	},
];

export default driversDataMocks;
