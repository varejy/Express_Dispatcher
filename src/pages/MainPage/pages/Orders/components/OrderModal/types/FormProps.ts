import { UseCreateFormReturn } from "../../../../../../../hooks/useCreateForm";
import { Schema } from "../../../../../../../redux/constants/OrdersPage/order";
import { Tab } from "./Tab";

export interface OrderFormProps {
	form: UseCreateFormReturn<Schema>;
	tab: Tab;
	disabled: boolean;
}
