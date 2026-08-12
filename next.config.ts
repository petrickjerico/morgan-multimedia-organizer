import type { NextConfig } from "next"
import path from "node:path"

const nextConfig: NextConfig = {
	/* config options here */
	turbopack: {
		root: path.join(__dirname),
	},
	cacheComponents: true,
}

export default nextConfig
