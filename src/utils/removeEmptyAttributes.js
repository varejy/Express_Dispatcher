export default function removeEmptyAttributes(obj) {
	Object.keys(obj).forEach((key) => {
		if (Object.prototype.hasOwnProperty.call(obj, key)) {
			if (typeof obj[key] === "object") {
				removeEmptyAttributes(obj[key]); // Рекурсивный вызов для вложенных объектов
				if (Object.keys(obj[key]).length === 0) {
					delete obj[key]; // Удаление пустого вложенного объекта
				}
			} else if (
				obj[key] === null ||
				obj[key] === undefined ||
				obj[key] === ""
			) {
				delete obj[key]; // Удаление пустого атрибута
			}
		}
	});
}
