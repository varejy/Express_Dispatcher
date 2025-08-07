import Address from "../../../../../../../../../../../types/Address";
import settlementToString from "./settlementToString";
import streetToString from "./streetToString";

function addressToString(address: Partial<Address>) {
	return `${address.house}, ${streetToString(address)}, ${settlementToString(
		address,
	)}`;
}

export default addressToString;
