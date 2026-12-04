import { NextConfig } from "next"
import createNextIntlPlugin from "next-intl/plugin"

const nextConfig: NextConfig = {
  basePath: "",
  output: "standalone",
  reactStrictMode: true,
  compiler: {
    styledComponents: {
      displayName: true,
      ssr: true,
    },
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "4mb",
    },
    // forceSwcTransforms: true,
    largePageDataBytes: 200 * 100000,
  },
  // Nginx will do gzip compression. We disable
  // compression here so we can prevent buffering
  // streaming responses
  compress: false,
}

const withNextIntl = createNextIntlPlugin()
export default withNextIntl(nextConfig)
// export default nextConfig
