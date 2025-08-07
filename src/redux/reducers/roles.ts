import createModelStore from "../../utils/createModelStore";
import Role from "../../services/Role";

const roles = createModelStore<Role.Model, "roles">("roles");

export default roles;
