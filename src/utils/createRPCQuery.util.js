import RuntimeError from "./runtimeError.util";

const DEFAULT_OPTIONS = {
	silent: false,
	verbose: false,
};

const createRPCQuery = async (handler, options) => {
	const start = Date.now();
	const response = await handler();
	const delta = Date.now() - start;
	const normalizedOptions = {
		...DEFAULT_OPTIONS,
		...options,
	};

	if (response.status !== 200) {
		console.log(
			"[error]: RPC Query error:",
			response.error.message,
			handler,
		);
		if (!normalizedOptions.silent) {
			throw new RuntimeError(
				response.error.message,
				response.status,
				response.error.name,
			);
		}

		return null;
	}

	if (normalizedOptions.verbose) {
		console.log(
			"[info]: RPC Query (%s) success, execution time",
			normalizedOptions.name,
			delta,
			"ms",
		);
	}
	return response.data;
};

export default createRPCQuery;
