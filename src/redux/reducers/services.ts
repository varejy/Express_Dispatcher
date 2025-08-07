import createModelStore from "../../utils/createModelStore";
import Service from "../../services/Service";

const services = createModelStore<Service.Model, "services">("services");

export default services;
