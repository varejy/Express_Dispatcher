function concatArrayBuffers(...buffers: Uint8Array[]) {
	const result = new Uint8Array(
		buffers.reduce((totalSize, buf) => totalSize + buf.byteLength, 0),
	);

	buffers.reduce((offset, buffer) => {
		result.set(buffer, offset);
		return offset + buffer.byteLength;
	}, 0);

	return result.buffer;
}

export default concatArrayBuffers;
