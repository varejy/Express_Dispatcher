function streetToString(street: streetToString.Street) {
	return street.streetType && street.street
		? `${street.streetType} ${street.street}`
		: "";
}

declare namespace streetToString {
	interface Street {
		streetType?: string;
		street?: string;
	}
}

export default streetToString;
