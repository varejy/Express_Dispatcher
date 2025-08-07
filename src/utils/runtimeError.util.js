export default class RuntimeError extends Error {
	status;

	constructor(message, status, name) {
		super();
		this.message = message;
		this.name = name;
		this.status = status;

		Error.captureStackTrace(this, this.constructor);
	}
}
