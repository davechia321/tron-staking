import TronWeb from "tronweb";
import { ValidateError } from "../utils/customError";

const Api_Url = "https://api.shasta.trongrid.io";
let admin_address_enc = TronWeb.address.toHex("");
const HttpProvider = TronWeb.providers.HttpProvider;

const fullNode = new HttpProvider(Api_Url);
const solidityNode = new HttpProvider(Api_Url);
const eventServer = new HttpProvider(Api_Url);

const tronweb = new TronWeb(
	fullNode, solidityNode,
	eventServer, admin_address_enc
)

const getTrxBalance = async (address: string) => {
	try {
		// Ensure address is in the correct format
		if (!tronweb.isAddress(address)) {
			throw new ValidateError('Invalid address format');
		}

		// Fetch balance
		const balance = await tronweb.trx.getBalance(address);

		// Convert balance from Sun to TRX (1 TRX = 1,000,000 Sun)
		const trxBalance = balance / 1_000_000;

		console.log(`TRX Balance: ${trxBalance}`);
		return trxBalance;
	} catch (error) {
		console.error('Error fetching balance:', error);
		return 0;
	}
}

export { tronweb, getTrxBalance };