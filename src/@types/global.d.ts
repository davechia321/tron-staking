interface TronWeb {
	defaultAddress: {
		base58: string;
		hex: string;
	};
	trx: {
		getBalance(address: string): Promise<number>;
		[key: string]: any; // Allows for other methods on trx
	};
	fromSun(value: number): string;
	[key: string]: any; // Allows for other methods on tronWeb
}

interface Window {
	tronWeb?: TronWeb;
}