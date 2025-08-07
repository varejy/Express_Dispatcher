export default (fieldName, item, props) => {
	if (fieldName === "city") {
		const settlement = `${
			(item.settlementType !== "город" && item.settlementType) || ""
		} ${item.settlement}`;
		const areaString = (item.area && `(${item.area})`) || "";
		const zoneString = (item.zone && `(${item.zone})`) || "";
		return [settlement, `${areaString} ${zoneString}`];
	}

	if (fieldName === "name") {
		const isSettlementEqual = props.city
			.trim()
			.toLowerCase()
			.split(" ")
			.includes(item.settlement.toLowerCase());

		const isCity = item.settlementType === "город";
		const zoneString = (item.zone && `(${item.zone})`) || "";
		const settlementString = !isCity
			? `${item.settlementType} ${item.settlement}`
			: `${item.settlement}`;

		const settlementPart = isSettlementEqual ? "" : settlementString;
		const streetAndRegionPart = `${item.street} ${item.streetType} ${zoneString}`;

		return [streetAndRegionPart, settlementPart];
	}

	throw new Error("Incorrect method usage");
};
