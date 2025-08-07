export default function getFullName(item) {
	return `${item?.surname || ""} ${item?.name || ""} ${
		item?.fatherName || ""
	}`;
}
