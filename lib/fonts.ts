import localFont from "next/font/local"
import { GeistMono } from "geist/font/mono"
import { GeistSans } from "geist/font/sans"

// Self-hosted copy of Abyssinica SIL (same font as before), so builds never
// depend on reaching Google Fonts and visitors skip an extra connection.
const abyssinica = localFont({
  src: "./font-files/abyssinica-sil-latin-400-normal.woff2",
  weight: "400",
  display: "swap",
})

export { GeistMono, GeistSans, abyssinica }
