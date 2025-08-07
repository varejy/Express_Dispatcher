import { RowShiftData } from "../../../../../../../../../redux/reducers/Archives/DriverShifts";
import { DriverShiftsData } from "./Content/ModelTable/constants";

export const driversDataMocks: RowShiftData[] = [
	{
		name: "Anton",
		surname: "Ivanon",
		callSign: "Gonschik",
		car: "audi",
		registrationNumber: "aa8888aa",
		garageNumber: "666",
		color: "red",
		carParks: "123",
		openedAt: "27.05.2023 17:00",
		userStartedShift: "27.05.2023 17:00",
		status: "online",
		stateSetDate: "27.05.2023 17:00",
		currentParking: "333",
		parkingNumber: "123",
		registrationDateOnParking: "33",
		positionLatitude: "22-22-22",
		positionLongitude: "33-33-33",
		lastCompletedOrderDate: "29.09.2023",
		rating: "3.4",
	},
];

export default driversDataMocks;
