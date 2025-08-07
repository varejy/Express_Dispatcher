import concatArrayBuffers from "./concatArrayBuffers";

async function streamToString(
	stream: ReadableStream<Uint8Array>,
): Promise<string> {
	const reader = stream.getReader();

	const chunks: Uint8Array[] = [];

	// eslint-disable-next-line no-constant-condition
	while (true) {
		const { done, value } = await reader.read();

		if (done) break;

		chunks.push(value);
	}

	const buffer = concatArrayBuffers(...chunks);

	return Buffer.from(buffer).toString("utf-8");
}

export default streamToString;
