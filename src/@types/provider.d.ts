interface ReducerObject {
  type: string
  payload: any
}

interface InitStateObject {
  loading: boolean

  balance: number
  walletStatus: number
  walletAddress: string
}

type GlobalContextType = [
  InitStateObject,

  {
    connectWallet: () => void
    dispatch: (data: ReducerObject) => void
    sendTransaction: (to: string, amount: number) => void
  }
]