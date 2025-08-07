import createModelStore from "../../utils/createModelStore";
import Executor from "../../services/Executor";

const executors = createModelStore<Executor.Model, "executors">("executors");

export default executors;
