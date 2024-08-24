import { http, createConfig } from 'wagmi';
import { injected } from 'wagmi/connectors';
import { Chain, mainnet, sepolia } from 'wagmi/chains';
import { config } from './config';

const wagmiChains: any = {
	1: mainnet,
	11155111: sepolia,
}

const wagmiChain: Chain = wagmiChains[config.CHAIN_ID];

const wagmiConfig = createConfig({
	chains: [wagmiChain],
	connectors: [injected()],
	transports: {
		[sepolia.id]: http(),
	},
})

declare module 'wagmi' {
	interface Register {
		config: typeof wagmiConfig
	}
}

export { wagmiConfig, wagmiChain };