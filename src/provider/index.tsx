import { createContext, useContext } from "react";
import { useReducer, useMemo, useEffect } from "react";
import { TronLinkAdapter } from '@tronweb3/tronwallet-adapter-tronlink';

import { delay, tips } from '../utils';
import { getTrxBalance, tronweb } from "./tronWallet";
const walletStore = 'https://chromewebstore.google.com/detail/tronlink/ibnejdfjmmkpcnlpebklmnkoeoihofec';

const INIT_STATE: InitStateObject = {
  loading: false,

  balance: 0,
  walletAddress: "",
  walletStatus: 0, // 0: no wallet detect, 1: not connected, 2: connected
}

// create context
const GlobalContext = createContext<any>({});
const reducer = (state: InitStateObject, { type, payload }: ReducerObject) => {
  return { ...state, [type]: payload };
}

// use contexts
function useGlobalContext() {
  return useContext(GlobalContext);
}

const detectTronWalletProvider = async () => {
  await delay(100);
  if (typeof window !== 'undefined' && window?.tronWeb) {
    return window?.tronWeb;
  } else {
    console.warn('TronLink is not installed or not activated.');
    return undefined;
  }
}

const Provider = ({ children }: any) => {
  const [state, dispatch] = useReducer(reducer, INIT_STATE);

  // blockchain actions start
  const walletStatusDetect = async () => {
    let tempStatus = 0;
    let provider = await detectTronWalletProvider();
    if (provider) tempStatus = 1;

    if (state.walletStatus !== tempStatus) {
      dispatch({ type: "walletStatus", payload: tempStatus });
    }
  }
  // blockchain actions end

  // wallet section start
  useEffect(() => {
    (async () => {
      await delay(100);
      const address = await onWalletConnect();
      dispatch({ type: "walletAddress", payload: address });
    })()
  }, [])

  useEffect(() => {
    (async () => {
      if (state.walletAddress) {
        dispatch({ type: "walletStatus", payload: 2 });

        const walletBalance = await getTrxBalance(state.walletAddress);
        dispatch({ type: "balance", payload: walletBalance });
      } else {
        await walletStatusDetect();
        dispatch({ type: "balance", payload: 0 });
      }
    })()
  }, [state.walletAddress])

  const onWalletConnect = async () => {
    const tronAdapter: any = new TronLinkAdapter();
    await tronAdapter.connect();
    return tronAdapter.address;
  }

  const connectWallet = async () => {
    try {
      if (state.walletStatus === 0) {
        window.open(walletStore, "_blank");
      } else if (state.walletStatus === 2) {
        dispatch({ type: "walletAddress", payload: "" });
      } else {
        dispatch({ type: "loading", payload: true });

        const address = await onWalletConnect();

        dispatch({ type: "loading", payload: false });
        dispatch({ type: "walletAddress", payload: address });
      }
    } catch (err: any) {
      console.log(err.message)
      tips("warning", "Wallet  connect failed!");
      dispatch({ type: "loading", payload: false });
      dispatch({ type: "walletAddress", payload: "" });
    }
  }
  // wallet section end

  const sendTransaction = async (toAddress: string, amount: number) => {
    const tronAdapter: any = new TronLinkAdapter();
    const unSignedTransaction = await tronweb.transactionBuilder.sendTrx(toAddress, amount * 1_000_000, state.walletAddress);
    const signedTransaction = await tronAdapter.signTransaction(unSignedTransaction);
    await tronweb.trx.sendRawTransaction(signedTransaction);
  }

  return (
    <GlobalContext.Provider
      value={useMemo(() => [
        state, { dispatch, connectWallet, sendTransaction }
      ], [state])}
    >
      {children}
    </GlobalContext.Provider>
  )
}

export { useGlobalContext, Provider };