import { IOrderPoint } from "../../redux/constants/OrdersPage/order";
import getValidCityName from "../../utils/getValidCityName";

export const pointTableSchema = [
	{
		key: "id",
		accessor: "id",
		isChecked: true,
		label: "№",
		width: 50,
		resizable: true,
	},
	{
		key: "city",
		accessor: "city",
		isChecked: true,
		label: "Город",
		width: 90,
		resizable: true,
	},
	{
		key: "street",
		accessor: "street",
		isChecked: true,
		label: "Улица",
		width: 300,
		resizable: true,
	},
	{
		key: "house",
		accessor: "house",
		isChecked: true,
		label: "Дом",
		width: 85,
		resizable: true,
	},
	{
		key: "entrance",
		accessor: "entrance",
		isChecked: true,
		label: "Подъезд",
		width: 41,
		resizable: true,
	},
	{
		key: "flat",
		accessor: "flat",
		isChecked: true,
		label: "Квартира",
		width: 43,
		resizable: true,
	},
	{
		key: "polygon",
		accessor: "polygon",
		isChecked: true,
		label: "Сектор",
		flexGrow: 1,
		resizable: true,
	},
];

export const formatTableOrderPoint = (
	point: IOrderPoint & { id: number },
	lang = "ru",
) => {
	let streetBuffer = "";

	if (point.customStreet) {
		streetBuffer = point.customStreet;
	} else if (point.street) {
		streetBuffer = `${point.streetType} ${point.street}`.trim();
	}

	if (point.type === "street" && point.district) {
		streetBuffer += streetBuffer.length
			? ` (${point.district})`
			: point.district;
	}

	if (point.type === "localObject" || point.type === "object") {
		const name = point.name || (point as any).title;
		streetBuffer = name ? `${name} (${streetBuffer})` : streetBuffer;
	}

	return {
		id: point.id,
		city: getValidCityName(point.settlementType, point.settlement),
		street: streetBuffer,
		house: point.customHouse || point.house,
		entrance: point.entrance,
		flat: point.flat,
		polygon: point.sector?.name?.[lang],
		coordinates: point.coordinates,
		raw: point,
	};
};
