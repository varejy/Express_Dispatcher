function stringToUInt8Array(string: string) {
	const result = new Uint8Array(string.length);

	string.split("").forEach((char, index) => {
		result.set([char.charCodeAt(0)], index);
	});

	return result;
}

export default stringToUInt8Array;
