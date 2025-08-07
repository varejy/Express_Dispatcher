/* eslint-disable no-param-reassign */
import { createSlice, CaseReducer, PayloadAction } from "@reduxjs/toolkit";
import DistanceCalcMethod from "../../../../../types/DistanceCalcMethod";
import {
	DataKind,
	EntryList,
	BooleanEntry,
	OrderSelectEntry,
	ToggleGroupEntry,
	EntryGroup,
} from "../../../../../types/settingEntries";

export type ExecutorAppInterfaceGeneralSelectTypes = DistanceCalcMethod;
export type ExecutorAppInterfaceGeneralMultiSelectTypes = never;

export interface BaseExecutorAppInterfaceGeneralEntries<Data extends DataKind> {
	displayLiveTab: BooleanEntry<Data>;
	separatePreliminaryOrders: BooleanEntry<Data>;

	menuItemsLayout: OrderSelectEntry<Data>;
	freeStatus: BooleanEntry<Data>;
	danger: BooleanEntry<Data>;

	filter: ToggleGroupEntry<Data>;
	sort: ToggleGroupEntry<Data>;
	parking: ToggleGroupEntry<Data>;
	call: ToggleGroupEntry<Data>;
	currentBalance: ToggleGroupEntry<Data>;
	income: ToggleGroupEntry<Data>;
	taximeter: ToggleGroupEntry<Data>;
	ownOrder: ToggleGroupEntry<Data>;
	rating: ToggleGroupEntry<Data>;
	chat: ToggleGroupEntry<Data>;
}

export type ExecutorAppInterfaceGeneralEntries<Data extends DataKind> =
	BaseExecutorAppInterfaceGeneralEntries<Data> &
		EntryList<
			Data,
			ExecutorAppInterfaceGeneralSelectTypes,
			ExecutorAppInterfaceGeneralMultiSelectTypes
		>;
export type ExecutorAppInterfaceGeneralMeta =
	ExecutorAppInterfaceGeneralEntries<"meta">;
export type ExecutorAppInterfaceGeneralState =
	ExecutorAppInterfaceGeneralEntries<"value">;
export type ExecutorAppInterfaceGeneralValue =
	ExecutorAppInterfaceGeneralEntries<any>[keyof ExecutorAppInterfaceGeneralEntries<any>];

const toggle: BooleanEntry<"meta"> = {
	type: "boolean",
	style: "toggle",
};

export const executorAppInterfaceGeneralMeta: ExecutorAppInterfaceGeneralMeta =
	{
		displayLiveTab: toggle,
		separatePreliminaryOrders: toggle,

		menuItemsLayout: {
			type: "orderselect",
			options: [
				{
					key: "main",
					label: "settings.executorApp.interface_general.menuLayoutItems.main",
					value: "main",
				},
				{
					key: "orders",
					label: "settings.executorApp.interface_general.menuLayoutItems.orders",
					value: "orders",
				},
				{
					key: "map",
					label: "settings.executorApp.interface_general.menuLayoutItems.map",
					value: "map",
				},
				{
					key: "settings",
					label: "settings.executorApp.interface_general.menuLayoutItems.settings",
					value: "settings",
				},
				{
					key: "chat",
					label: "settings.executorApp.interface_general.menuLayoutItems.chat",
					value: "chat",
				},
			],
		},
		freeStatus: toggle,
		danger: toggle,

		filter: {
			type: "togglegroup",
			labels: {
				displaySelf:
					"settings.executorApp.interface_general.toggleGroups.filter.title", // Фильтр по заказам - вкл / выкл
				display: {
					displayPickupSector:
						"settings.executorApp.interface_general.toggleGroups.filter.pickupSector", // Сектор подачи
					displayDestinationSector:
						"settings.executorApp.interface_general.toggleGroups.filter.destinationSector", // Сектор назначения
					displayRadius:
						"settings.executorApp.interface_general.toggleGroups.filter.radius", // Радиус
					displayOnlyOwnOrders:
						"settings.executorApp.interface_general.toggleGroups.filter.onlyOwnOrders", // Только свои заказы
					displayCost:
						"settings.executorApp.interface_general.toggleGroups.filter.cost", // Стоимость заказа
					displayCostPerKm:
						"settings.executorApp.interface_general.toggleGroups.filter.costPerKm", // Стоимость километра
					displayRouteLength:
						"settings.executorApp.interface_general.toggleGroups.filter.routeLength", // Длина маршрута
					displayDistanceToPickup:
						"settings.executorApp.interface_general.toggleGroups.filter.distanceToPickup", // Расстояние до подачи
				},
			},
		},

		sort: {
			type: "togglegroup",
			labels: {
				displaySelf:
					"settings.executorApp.interface_general.toggleGroups.sort.title", // Сортировка заказов - вкл / выкл
				display: {
					displayAcceptDate:
						"settings.executorApp.interface_general.toggleGroups.sort.acceptDate", // Дата/время приема
					displayOwnOrders:
						"settings.executorApp.interface_general.toggleGroups.sort.ownOrders", // Свои заказы
					displayCost:
						"settings.executorApp.interface_general.toggleGroups.sort.cost", // Стоимость заказа
					displayCostPerKm:
						"settings.executorApp.interface_general.toggleGroups.sort.costPerKm", // Стоимость километра
					displayRouteLength:
						"settings.executorApp.interface_general.toggleGroups.sort.costPerKm", // Длина маршрута
				},
			},
		},

		parking: {
			type: "togglegroup",
			labels: {
				displaySelf:
					"settings.executorApp.interface_general.toggleGroups.parking.title", // Постановка в сектор/стоянку - вкл / выкл
				display: {
					displayPark:
						"settings.executorApp.interface_general.toggleGroups.parking.park", // Стать на стоянку
					displayGetOutParking:
						"settings.executorApp.interface_general.toggleGroups.parking.getOutParking", // Сняться со стоянки
					displayGiveUpParking:
						"settings.executorApp.interface_general.toggleGroups.parking.giveUpParking", // Уступить очередь на стоянке
				},
			},
		},

		call: {
			type: "togglegroup",
			labels: {
				displaySelf:
					"settings.executorApp.interface_general.toggleGroups.call.title", // Связь
				display: {
					displayCallDispatcher:
						"settings.executorApp.interface_general.toggleGroups.call.callDispatcher", // Звонок в диспетчерскую
					displayRequestCallback:
						"settings.executorApp.interface_general.toggleGroups.call.requestCallback", // Запросить обратный звонок
				},
			},
		},

		currentBalance: {
			type: "togglegroup",
			labels: {
				displaySelf:
					"settings.executorApp.interface_general.toggleGroups.currentBalance.title", // Текущий баланс
				display: {
					displayAllowTransactionsView:
						"settings.executorApp.interface_general.toggleGroups.currentBalance.allowTransactionsView", // Разрешить просмотр транзакций
				},
			},
		},

		income: {
			type: "togglegroup",
			labels: {
				displaySelf:
					"settings.executorApp.interface_general.toggleGroups.income.title", // Доход исполнителя - вкл / выкл
				display: {
					displayTotal:
						"settings.executorApp.interface_general.toggleGroups.income.total", // Общая сумма дохода
					displayTotalOrders:
						"settings.executorApp.interface_general.toggleGroups.income.totalOrders", // Всего заказов
					displayCompleted:
						"settings.executorApp.interface_general.toggleGroups.income.completed", // Выполнено
					displayCash:
						"settings.executorApp.interface_general.toggleGroups.income.cash", // Наличные
					displayNonCash:
						"settings.executorApp.interface_general.toggleGroups.income.nonCash", // Безналичные
					displayCard:
						"settings.executorApp.interface_general.toggleGroups.income.card", // Оплата картой
					displayCompensation:
						"settings.executorApp.interface_general.toggleGroups.income.compensation", // С компенсацией
					displayClientRefusal:
						"settings.executorApp.interface_general.toggleGroups.income.clientRefusal", // Отказ клиента
					displayDriverRefusal:
						"settings.executorApp.interface_general.toggleGroups.income.driverRefusal", // Отказ водителя
					displayBalanceReplenishment:
						"settings.executorApp.interface_general.toggleGroups.income.balanceReplenishment", // Пополнение баланса
					displayCommission:
						"settings.executorApp.interface_general.toggleGroups.income.commission", // Комиссия
					displaySubscriptionFee:
						"settings.executorApp.interface_general.toggleGroups.income.subscriptionFee", // Абонентская плата
					displayAdditionalPayment:
						"settings.executorApp.interface_general.toggleGroups.income.additionalPayment", // Дополнительная оплата
					displayFines:
						"settings.executorApp.interface_general.toggleGroups.income.fines", // Штрафы
					displayBonuses:
						"settings.executorApp.interface_general.toggleGroups.income.bonuses", // Бонусы
				},
			},
		},

		taximeter: {
			type: "togglegroup",
			labels: {
				displaySelf:
					"settings.executorApp.interface_general.toggleGroups.taximeter.title", // Таксометр - вкл / выкл
				display: {
					displayOrder:
						"settings.executorApp.interface_general.toggleGroups.taximeter.order", // По заказу
					displayOwnOrder:
						"settings.executorApp.interface_general.toggleGroups.taximeter.ownOrder", // Собственный заказ
				},
			},
		},

		ownOrder: {
			type: "togglegroup",
			labels: {
				displaySelf:
					"settings.executorApp.interface_general.toggleGroups.ownOrder.title", // Собственный заказ - вкл / выкл
				display: {
					displayByPoints:
						"settings.executorApp.interface_general.toggleGroups.ownOrder.byPoints", // По точкам
					displayTotalCost:
						"settings.executorApp.interface_general.toggleGroups.ownOrder.totalCost", // Общая стоимость
				},
			},
		},

		rating: {
			type: "togglegroup",
			labels: {
				displaySelf:
					"settings.executorApp.interface_general.toggleGroups.rating.title", // Рейтинг - вкл / выкл
				display: {
					displayAllowHistoryView:
						"settings.executorApp.interface_general.toggleGroups.rating.allowHistoryView", // Разрешить просмотр истории
				},
			},
		},

		chat: {
			type: "togglegroup",
			labels: {
				displaySelf:
					"settings.executorApp.interface_general.toggleGroups.chat.title", // Чат - вкл / выкл
				display: {
					displayDispatcher:
						"settings.executorApp.interface_general.toggleGroups.chat.dispatcher", // Диспетчерская
					displayExecutors:
						"settings.executorApp.interface_general.toggleGroups.chat.executors", // Исполнители
					displayClients:
						"settings.executorApp.interface_general.toggleGroups.chat.clients", // Клиенты
				},
			},
		},
	};

const initialState: ExecutorAppInterfaceGeneralState = {
	displayLiveTab: true,
	separatePreliminaryOrders: true,
	menuItemsLayout:
		executorAppInterfaceGeneralMeta.menuItemsLayout.options.map(
			(item) => item.value,
		),
	freeStatus: true,
	danger: true,

	filter: {
		displaySelf: true, // Фильтр по заказам - вкл / выкл
		display: {
			displayPickupSector: true, // Сектор подачи
			displayDestinationSector: true, // Сектор назначения
			displayRadius: true, // Радиус
			displayOnlyOwnOrders: true, // Только свои заказы
			displayCost: true, // Стоимость заказа
			displayCostPerKm: true, // Стоимость километра
			displayRouteLength: true, // Длина маршрута
			displayDistanceToPickup: true, // Расстояние до подачи
		},
	},

	sort: {
		displaySelf: true, // Сортировка заказов - вкл / выкл
		display: {
			displayAcceptDate: true, // Дата/время приема
			displayOwnOrders: true, // Свои заказы
			displayCost: true, // Стоимость заказа
			displayCostPerKm: true, // Стоимость километра
			displayRouteLength: true, // Длина маршрута
		},
	},

	parking: {
		displaySelf: true, // Постановка в сектор/стоянку - вкл / выкл
		display: {
			displayPark: true, // Стать на стоянку
			displayGetOutParking: true, // Сняться со стоянки
			displayGiveUpParking: true, // Уступить очередь на стоянке
		},
	},

	call: {
		displaySelf: true, // Связь
		display: {
			displayCallDispatcher: true, // Звонок в диспетчерскую
			displayRequestCallback: true, // Запросить обратный звонок
		},
	},

	currentBalance: {
		displaySelf: true, // Текущий баланс
		display: {
			displayAllowTransactionsView: true, // Разрешить просмотр транзакций
		},
	},

	income: {
		displaySelf: true, // Доход исполнителя - вкл / выкл
		display: {
			displayTotal: true, // Общая сумма дохода
			displayTotalOrders: true, // Всего заказов
			displayCompleted: true, // Выполнено
			displayCash: true, // Наличные
			displayNonCash: true, // Безналичные
			displayCard: true, // Оплата картой
			displayCompensation: true, // С компенсацией
			displayClientRefusal: true, // Отказ клиента
			displayDriverRefusal: true, // Отказ водителя
			displayBalanceReplenishment: true, // Пополнение баланса
			displayCommission: true, // Комиссия
			displaySubscriptionFee: true, // Абонентская плата
			displayAdditionalPayment: true, // Дополнительная оплата
			displayFines: true, // Штрафы
			displayBonuses: true, // Бонусы
		},
	},

	taximeter: {
		displaySelf: true, // Таксометр - вкл / выкл
		display: {
			displayOrder: true, // По заказу
			displayOwnOrder: true, // Собственный заказ
		},
	},

	ownOrder: {
		displaySelf: true, // Собственный заказ - вкл / выкл
		display: {
			displayByPoints: true, // По точкам
			displayTotalCost: true, // Общая стоимость
		},
	},

	rating: {
		displaySelf: true, // Рейтинг - вкл / выкл
		display: {
			displayAllowHistoryView: true, // Разрешить просмотр истории
		},
	},

	chat: {
		displaySelf: true, // Чат - вкл / выкл
		display: {
			displayDispatcher: true, // Диспетчерская
			displayExecutors: true, // Исполнители
			displayClients: true, // Клиенты
		},
	},
} satisfies ExecutorAppInterfaceGeneralState;

export const executorAppInterfaceGeneralGroups: EntryGroup<
	BaseExecutorAppInterfaceGeneralEntries<any>
>[] = [
	{
		title: [],
		entryKeys: [
			"displayLiveTab",
			"separatePreliminaryOrders",
			"menuItemsLayout",
			"freeStatus",
			"danger",
		],
	},
	{ title: [], entryKeys: ["filter"] },
	{ title: [], entryKeys: ["sort"] },
	{ title: [], entryKeys: ["parking"] },
	{ title: [], entryKeys: ["call"] },
	{ title: [], entryKeys: ["currentBalance"] },
	{ title: [], entryKeys: ["income"] },
	{ title: [], entryKeys: ["taximeter"] },
	{ title: [], entryKeys: ["ownOrder"] },
	{ title: [], entryKeys: ["rating"] },
	{ title: [], entryKeys: ["chat"] },
];

type Reducer<P> = CaseReducer<
	ExecutorAppInterfaceGeneralState,
	PayloadAction<P>
>;

const setAll: Reducer<ExecutorAppInterfaceGeneralState> = (_, { payload }) =>
	payload;
const resetDefaults: Reducer<void> = () => initialState;

const modify: Reducer<Partial<ExecutorAppInterfaceGeneralState>> = (
	state,
	{ payload },
) => {
	Object.keys(payload).forEach((k) => {
		state[k] = payload[k];
	});
};

const executorAppInterfaceGeneral = createSlice({
	name: "executorAppInterfaceGeneral",
	initialState,
	reducers: {
		setAll,
		resetDefaults,
		modify,
	},
});

export default executorAppInterfaceGeneral;
