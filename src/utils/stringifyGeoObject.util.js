const makeBrackets = (string) => (string && `(${string})`) || "";

const compareSettlement = (a, b) => {
	const settlementA = a.toLowerCase().trim().split(" ");
	const settlementB = b.toLowerCase().trim().split(" ");
	if (!settlementA.length || !settlementB.length) return false;
	return settlementA[0].trim() === settlementB[0].trim();
};

const convertSettlement = (item, props = {}) => {
	const settlement = `${
		(item.settlementType !== "город" && item.settlementType) || ""
	} ${item.settlement}`.trim();

	const areaString = makeBrackets(item.area);
	const zoneString =
		props.category !== "adr_address" ? makeBrackets(item.zone) : "";
	return `${settlement} ${areaString} ${zoneString}`.trim();
};

const stringifyGeoObject = (fieldName, item, props = {}) => {
	if (fieldName === "area") {
		if (
			props.category === "adm_settlement" ||
			item.name === item.settlement
		)
			return convertSettlement(item, props);

		if (
			props.category === "adm_district" ||
			props.category === "hst_district"
		)
			return `${item.zone} ${item.type}`;

		if (props.category === "adm_country") return item.name;

		if (props.category === "adm_level3") {
			const area = makeBrackets(item.area);
			const zone = makeBrackets(item.zone);
			return `${item.name} ${area} ${zone}`.trim();
		}

		return `${item.area} ${makeBrackets(item.zone)}`.trim();
	}

	if (fieldName === "city") {
		return convertSettlement(item, props);
	}

	if (fieldName === "name") {
		const isSettlementEqual = compareSettlement(
			props.city,
			item.settlement,
		);
		const isCity = item.settlementType === "город";
		const zoneString = (item.zone && `(${item.zone})`) || "";
		const settlementString = !isCity
			? `${item.settlementType} ${item.settlement} / `
			: `${item.settlement} / `;

		const settlementPart = isSettlementEqual ? "" : settlementString;
		const streetAndRegionPart = `${item.street} ${item.streetType} ${zoneString}`;
		return `${settlementPart}${streetAndRegionPart}`.trim();
	}

	throw new Error("Incorrect method (stringifyGeoObject.util.js) usage");
};

const convertGeoResponse = (type, item = {}, props = {}) => {
	switch (type) {
		case "area": {
			const converted = stringifyGeoObject("area", item, props);
			return {
				country:
					props.category === "adm_country" ? converted : item.country,
				settlement:
					(props.category !== "adm_country" && converted) || "",
				address: "",
				house: "",
			};
		}

		case "point": {
			return {
				country: item.country,
				settlement: stringifyGeoObject(
					"city",
					item.settlementData || item,
				),
				address: stringifyGeoObject("name", item, {
					city: props.city,
				}),
				house: item.houseNumber,
			};
		}

		case "street": {
			const settlement = stringifyGeoObject(
				"city",
				item.settlementData || item,
			);

			return {
				country: item.country,
				settlement,
				address: stringifyGeoObject("name", item, {
					city: item.settlement,
				}),
				house: "",
			};
		}

		case "object": {
			const address = props.city
				? item.address
						.replace(`${props.city || ""}, `, "")
						.replace(`(${props.city})`, "")
						.trim()
				: item.address;

			const addressString = makeBrackets(address);
			return {
				country: item.country,
				house: "",
				settlement: stringifyGeoObject("city", item, props),
				address: `${item.object} ${addressString}`.trim(),
			};
		}

		case "localObject": {
			const address = props.city
				? item.address
						.replace(`${props.city || ""}, `, "")
						.replace(`(${props.city})`, "")
						.trim()
				: item.address;

			const addressString = makeBrackets(address);
			return {
				country: item.country,
				house: "",
				settlement: stringifyGeoObject("city", item, props),
				address: `${item.object} ${addressString}`.trim(),
			};
		}

		default:
			throw new Error(`Unexpected item type "${type}"`);
	}
};

export { stringifyGeoObject, convertGeoResponse };
