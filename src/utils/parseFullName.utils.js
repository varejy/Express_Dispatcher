/* eslint-disable prefer-destructuring */
export default function parseFullName(fullName) {
	const words = fullName
		.trim()
		.split(" ")
		.map((part) => part.trim());
	const result = {
		name: "",
		surname: "",
		fatherName: "",
	};
	if (words.length === 1) {
		result.name = words[0];
	} else if (words.length === 2) {
		result.name = words[1];
		result.surname = words[0];
	} else if (words.length === 3) {
		result.surname = words[0];
		result.name = words[1];
		result.fatherName = words[2];
	} else {
		result.name = words.join(" ");
	}
	return result;
}
