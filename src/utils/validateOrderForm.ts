import { Schema } from "../redux/constants/OrdersPage/order";

export function initValidator(schema: Schema) {
	const validator = {};

	Object.keys(schema).forEach((key) => {
		validator[key] = true;
	});

	return validator as Record<keyof Schema, boolean>;
}

export function validateOrderForm(form: Schema) {
	const isPhoneValid = Boolean(form?.phone);
	const isPointsValid = Boolean(form?.points?.length);

	return {
		...initValidator(form),
		phone: isPhoneValid,
		points: isPointsValid,
	};
}
