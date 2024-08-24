const env = import.meta.env

const config = {
  DEBUG: true,
  BACKEND_URL: env.VITE_BACKEND,
  FRONTEND_URL: env.VITE_FRONTEND,

  CHAIN_ID: Number(env.VITE_CHAIN_ID),
}

export { config };