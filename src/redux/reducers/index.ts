import { combineReducers } from "redux";

import initialReducer from "./initial.reducer";
import prpc from "./prpc";
import session from "./session";
import account from "./account";
import currentIP from "./currentIP";

// --- LOCAL OBJECTS PAGE ---
import localObjectsAndLocalGroups from "./map";
import company from "./company";
import taxiService from "./taxiService";
// ---

// --- ORDERS PAGE ---
import mapReducer from "./map.reducer";
import orderPage from "./OrdersPage";
import modalReducer from "./modal.reducer";
import carModels from "./carModels";
import carBrands from "./carBrands";
import widgets from "./widgets";
// ---

// --- SETTINGS ---
import executorAppGeneral from "./settings/executorApp/general";
import colors from "./settings/colors";
import executorAppInterfaceOrders from "./settings/executorApp/interface/orders";
import executorAppInterfaceMap from "./settings/executorApp/interface/map";
import settingState from "./settings/state";
import fonts from "./settings/fonts";
import orders from "./settings/orders";
import preorders from "./settings/preorders";
import mapSettings from "./settings/map";
import clientApp from "./settings/clientApp";
import messages from "./settings/messages";
import paymentSystems from "./settings/paymentSystems";
import keybinds from "./settings/keybinds";
import executorAppInterfaceGeneral from "./settings/executorApp/interface/general";
// ---

// --- PAGES ---
import accountsReducer from "./Accounts";
import preferencesReducer from "./Preferences";
import sectors from "./sectors";
import parkings from "./parkings";
import priceZones from "./priceZones";
import dispatchers from "./dispatcher";
import executors from "./executors";
import services from "./services";
import roles from "./roles";
import permissions from "./permissions";
import workShifts from "./workShifts";
import schedules from "./schedules";
import carParks from "./carParks";
import carClasses from "./carClasses";
import carColors from "./carColors";
import carBodyTypes from "./carBodyTypes";
import _cars from "./_cars";
import clients from "./clients";
import language from "./language";
// ---

// --- PAGES ---
import archiveOrders from "./Archives/Orders";
import archiveGPSLog from "./Archives/GPSLog";
import archiveDriverShifts from "./Archives/DriverShifts";
import archiveReports from "./Archives/Reports";
import tableColumns from "./TableColumns";
// ---

// --- SETTINGS PAGE ---
// -- MESSAGE PAGE ---
import messageProviderSms from "./SettingsPage/Message/ProviderSms";
// ---
// ---
const settings = combineReducers({
	fonts: fonts.reducer,
	keybinds: keybinds.reducer,
	colors: colors.reducer,

	orders: orders.reducer,
	preorders: preorders.reducer,
	map: mapSettings.reducer,

	executorAppGeneral: executorAppGeneral.reducer,
	executorAppInterfaceGeneral: executorAppInterfaceGeneral.reducer,
	executorAppInterfaceOrders: executorAppInterfaceOrders.reducer,
	executorAppInterfaceMap: executorAppInterfaceMap.reducer,

	clientApp: clientApp.reducer,

	messages: messages.reducer,

	paymentSystems: paymentSystems.reducer,
});

const rootReducer = combineReducers({
	initialReducer,
	prpc: prpc.reducer,
	session: session.reducer,
	account: account.reducer,
	language: language.reducer,
	currentIP: currentIP.reducer,

	map: localObjectsAndLocalGroups,

	company: company.reducer,
	taxiService: taxiService.reducer,
	sectors: sectors.reducer,
	parkings: parkings.reducer,
	priceZones: priceZones.reducer,
	dispatchers: dispatchers.reducer,
	executors: executors.reducer,
	services: services.reducer,
	roles: roles.reducer,
	permissions: permissions.reducer,
	workShifts: workShifts.reducer,
	schedules: schedules.reducer,
	_cars: _cars.reducer,
	carParks: carParks.reducer,
	carClasses: carClasses.reducer,
	carColors: carColors.reducer,
	carBodyTypes: carBodyTypes.reducer,
	clients: clients.reducer,

	tableColumns: tableColumns.reducer,
	preferencesReducer,
	accountsReducer,
	mapReducer,
	carModels: carModels.reducer,
	carBrands: carBrands.reducer,
	ordersPageReducer: orderPage.reducer,
	modal: modalReducer.reducer,
	widgets: widgets.reducer,

	settings,
	settingState: settingState.reducer,

	archiveOrders: archiveOrders.reducer,
	archiveGPSLog: archiveGPSLog.reducer,
	archiveDriverShifts: archiveDriverShifts.reducer,
	archiveReports,

	// settings page reducers
	messageProviderSms: messageProviderSms.reducer,
});

export default rootReducer;
