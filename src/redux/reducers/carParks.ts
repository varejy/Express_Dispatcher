import createModelStore from "../../utils/createModelStore";
import CarPark from "../../services/CarPark";

const carParks = createModelStore<CarPark.Model, "carParks">("carParks");

export default carParks;
