interface Result {
	taxiService: {
		id: string;
	};
	name: string;
	host: string;
	port: number;
	login: string;
	password: string;
	isSystemType: boolean;
	systemType: string;
	sourceAddrTon: string;
	sourceAddrNpi: string;
	destAddrTon: string;
	destAddrNpi: string;
	alphaName: string;
	isPassiveMode: boolean;
	isActiveMode: boolean;
	isPassiveModeDelay: boolean;
	passiveModeDelay: number;
	activeModeDelay: number;
	isEnquireLink: boolean;
	enquireLink: number;
	addPlus: boolean;
	isRequestsLimiter: boolean;
	maxRequests: number;
	maxRequestsTime: number;
	description: string;
	active: boolean;
	isConnectTimeout: boolean;
	connectTimeout: number;
}

export const convertToUpdateData = (providerObject: Result) => {
	const obj = {
		taxiServiceId: providerObject?.taxiService.id,
		name: providerObject?.name,
		host: providerObject?.host,
		port: providerObject?.port,
		login: providerObject?.login,
		password: providerObject?.password,
		isSystemType: providerObject?.isSystemType,
		systemType: providerObject?.systemType,
		sourceAddrTon: providerObject?.sourceAddrTon,
		sourceAddrNpi: providerObject?.sourceAddrNpi,
		destAddrTon: providerObject?.destAddrTon,
		destAddrNpi: providerObject?.destAddrNpi,
		alphaName: providerObject?.alphaName,
		isPassiveMode: providerObject?.isPassiveMode,
		isActiveMode: providerObject?.isActiveMode,
		isPassiveModeDelay: providerObject?.isPassiveModeDelay,
		passiveModeDelay: providerObject?.passiveModeDelay && providerObject.passiveModeDelay / 1000,
		activeModeDelay: providerObject?.activeModeDelay && providerObject.activeModeDelay / 1000,
		isEnquireLink: providerObject?.isEnquireLink,
		enquireLink: providerObject?.enquireLink && providerObject.enquireLink / 1000,
		addPlus: providerObject?.addPlus,
		isRequestsLimiter: providerObject?.isRequestsLimiter,
		maxRequests: providerObject?.maxRequests,
		maxRequestsTime: providerObject?.maxRequestsTime && providerObject.maxRequestsTime / 1000,
		description: providerObject?.description,
		active: providerObject?.active,
		isConnectTimeout: providerObject?.isConnectTimeout,
		connectTimeout: providerObject?.connectTimeout && providerObject.connectTimeout / 1000,
	};
	return obj;
};

export const validResponse = (message: string) => {
	if (!message.length) return "";
	const host = message.split("Cannot connect to sms provider host");
	const port = message.split("\"port\" must be");
	const loginAndPassword = message.split("Cannot connect to sms provider");
	if (host.length > 1) {
		return {
			host: true,
		};
		// eslint-disable-next-line no-else-return
	} else if (port.length > 1) {
		return {
			port: true,
		};
	} else if (loginAndPassword.length > 1) {
		return {
			login: true,
			password: true,
		};
	} else {
		console.error(message);
		return "";
	}
};
