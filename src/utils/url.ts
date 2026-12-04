export const getBaseUrl = () => {
  const environment = process.env.NODE_ENV

  const baseUrl = environment === "development" ? "http://localhost:3000" : `https://your-provided-domain.com`
  return baseUrl
}
