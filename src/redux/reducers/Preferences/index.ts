import { combineReducers } from "redux";
import carsModelsReducer from "./cars.reducer";
import colorReducer from "./colors.reducer";
import classesReducer from "./classes.reducer";
import carTypes from "./carsTypes.reducer";
import services from "./services.reducer";

const preferencesReducer = combineReducers({
	carsModelsReducer: carsModelsReducer.reducer,
	colorReducer,
	classesReducer,
	carTypes,
	services,
});

export default preferencesReducer;
