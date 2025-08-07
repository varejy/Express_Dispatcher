import { Language } from "../assets/languages/langs";
import { DisplayOrderPoints } from "./DisplayOrderPoints";
import DistanceCalcMethod from "./DistanceCalcMethod";
import DrivingType from "./DrivingType";
import SearchType from "./SearchType";

export namespace ToggleGroups {
	export interface Filter {
		display: boolean;
		displayPickupSector: boolean;
		displayDestinationSector: boolean;
		displayRadius: boolean;
		displayOnlyOwnOrders: boolean;
		displayCost: boolean;
		displayCostPerKm: boolean;
		displayRouteLength: boolean;
		displayDistanceToPickup: boolean;
	}

	export interface Sort {
		display: boolean;
		displayAcceptDate: boolean;
		displayOwnOrders: boolean;
		displayCost: boolean;
		displayCostPerKm: boolean;
		displayRouteLength: boolean;
	}

	export interface Parking {
		display: boolean;
		displayPark: boolean;
		displayGetOutParking: boolean;
		displayGiveUpParking: boolean;
	}

	export interface Call {
		display: boolean;
		displayCallDispatcher: boolean;
		displayRequestCallback: boolean;
	}

	export interface CurrentBalance {
		display: boolean;
		displayAllowTransactionsView: boolean;
	}

	export interface Income {
		display: boolean;
		displayTotal: boolean;
		displayTotalOrders: boolean;
		displayCompleted: boolean;
		displayCash: boolean;
		displayNonCash: boolean;
		displayCard: boolean;
		displayCompensation: boolean;
		displayClientRefusal: boolean;
		displayDriverRefusal: boolean;
		displayBalanceReplenishment: boolean;
		displayCommission: boolean;
		displaySubscriptionFee: boolean;
		displayAdditionalPayment: boolean;
		displayFines: boolean;
		displayBonuses: boolean;
	}

	export interface Taximeter {
		display: boolean;
		displayOrder: boolean;
		displayOwnOrder: boolean;
	}

	export interface OwnOrder {
		display: boolean;
		displayByPoints: boolean;
		displayTotalCost: boolean;
	}

	export interface Rating {
		display: boolean;
		displayAllowHistoryView: boolean;
	}

	export interface Chat {
		display: boolean;
		displayDispatcher: boolean;
		displayExecutors: boolean;
		displayClients: boolean;
	}
}

interface BackendSettings {
	map: {
		general: {
			mapLanguage: Language;
			routeCalculationMode: DrivingType;
			defaultSearchType: SearchType[];
			minSearchQueryLength: number;
			revealRadiusMeters: number;
			searchRadiusMeters: number;
			inputRequestDelayMs: number;
			addressCacheExpirationMs: number;
			coordinateRequestIntervalMs: number;
			coordinateExpirationMs: number;
			displayLocalObjectsInClientApp: boolean;
			calculateExtraDistance: boolean;
		};
		polygon: Record<string, never>;
		localObject: Record<string, never>;
	};
	orders: {
		timeToLive: number;
	};
	executorApp: {
		general: {
			coordinateSyncTime: number;
			defaultOrdersDisplayRadius: number;
			pickupDistanceCalculationIntervalRadius: number;
			pickupDistanceCalculationMinSpeed: number;
			pickupDistanceCalculationType: DistanceCalcMethod;
		};

		// interface: {

		// general: {
		// 	displayScheduledOrderSeparately: boolean;
		// };

		orders: {
			displayLiveTab: boolean;
			separatePreliminaryOrders: boolean;
			menuItemsLayout: string[];
			freeStatus: boolean; // Статус "свободен/занят"
			danger: boolean; // Опасность

			filter: ToggleGroups.Filter;
			sort: ToggleGroups.Sort;
			parking: ToggleGroups.Parking;
			call: ToggleGroups.Call;
			currentBalance: ToggleGroups.CurrentBalance;
			income: ToggleGroups.Income;
			taximeter: ToggleGroups.Taximeter;
			ownOrder: ToggleGroups.OwnOrder;
			rating: ToggleGroups.Rating;
			chat: ToggleGroups.Chat;

			live: {
				displayDistance: boolean;
				displayCost: boolean;
				displayRouteLength: boolean;
				displayAverageCostPerKm: boolean;
				displayRideCount: boolean;
				displayVehicleClass: boolean;
				displayClientStatus: boolean;
				displayOrderPoints: DisplayOrderPoints;
				displaySectors: boolean;
				displayNotes: boolean;
				displayServices: boolean;
			};

			required: {
				displayDistance: boolean;
				displayCost: boolean;
				displayRouteLength: boolean;
				displayAverageCostPerKm: boolean;
				displayRideCount: boolean;
				displayVehicleClass: boolean;
				displayClientStatus: boolean;
				displayOrderPoints: DisplayOrderPoints;
				displaySectors: boolean;
				displayNotes: boolean;
				displayServices: boolean;
			};

			inProgress: {
				displayDistance: boolean;
				displayCost: boolean;
				displayRouteLength: boolean;
				displayAverageCostPerKm: boolean;
				displayRideCount: boolean;
				displayVehicleClass: boolean;
				displayClientStatus: boolean;
				displayOrderPoints: DisplayOrderPoints;
				displaySectors: boolean;
				displayNotes: boolean;
				displayServices: boolean;
			};

			exchangeServer: {
				displayDistance: boolean;
				displayCost: boolean;
				displayRouteLength: boolean;
				displayAverageCostPerKm: boolean;
				displayRideCount: boolean;
				displayVehicleClass: boolean;
				displayClientStatus: boolean;
				displayOrderPoints: DisplayOrderPoints;
				displaySectors: boolean;
				displayNotes: boolean;
				displayServices: boolean;
			};
		};

		map: {
			displayMap: boolean;
			displayExecutors: boolean;
			displayOrders: boolean;
		};

		// };
	};
}

export default BackendSettings;
