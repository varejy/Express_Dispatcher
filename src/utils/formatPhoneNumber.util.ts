import { parsePhoneNumber } from "awesome-phonenumber";
import _ from "lodash";

interface IPhoneFormatterOptions {
	defaultCode: string;
}

export default (
	number: string,
	options: Partial<IPhoneFormatterOptions> = {},
) => {
	const phoneString = _.isNil(number) ? "" : number.toString();
	const cleanPhoneNumber = phoneString.replace(/[^\d]/g, "");
	try {
		const result = parsePhoneNumber(cleanPhoneNumber, {
			regionCode: options.defaultCode || "UA",
		});
		return {
			valid: result.valid,
			raw: phoneString,
			formats: result.number,
			formatted: result.number?.international || phoneString,
			regionCode: result.regionCode,
			countryCode: result.countryCode,
		};
	} catch (error) {
		return {
			valid: false,
			raw: phoneString,
			formats: { input: phoneString },
			formatted: phoneString,
			regionCode: null,
			countryCode: null,
		};
	}
};
