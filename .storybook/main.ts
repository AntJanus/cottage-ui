import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
    stories: ["../lib/**/*.mdx", "../lib/**/*.stories.@(js|jsx|mjs|ts|tsx)"],

    addons: [
        "@storybook/addon-links",
        "@storybook/addon-onboarding",
        "@storybook/addon-docs"
    ],

    framework: {
		name: "@storybook/react-vite",
		options: {},
	},

	// Storybook merges vite.config.ts, which includes the library's declaration-rollup
	// plugin. It needs a finished `dist/` and has no job in a docs build.
	viteFinal: (config) => ({
		...config,
		plugins: (config.plugins ?? []).filter(
			(plugin) => !(plugin && "name" in plugin && plugin.name === "vite:dts"),
		),
	}),
};
export default config;
