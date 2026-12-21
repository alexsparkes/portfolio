import { defineConfig } from "cf/config";

export default defineConfig(() => ({
	worker: {
		name: "portfolio",
		compatibilityDate: "2026-12-01",
		assets: {
			htmlHandling: "drop-trailing-slash",
			notFoundHandling: "404-page",
		},
	},
}));
