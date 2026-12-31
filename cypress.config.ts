/*
 * Cadmus Labs - All Rights Reserved
 *
 * This source code and its associated files are the
 * confidential and proprietary information of Cadmus Labs.
 * Unauthorized reproduction, distribution, or disclosure
 * in any form, in whole or in part, is strictly prohibited
 * except as explicitly provided under a separate license
 * agreement with Cadmus Labs.
 *
 * Website: https://cadmus-labs.github.io
 *
 * © 2023 Cadmus Labs. All rights reserved.
 */
import runCoverageTask from "@cypress/code-coverage/task";
import webpackPreprocessor from "@cypress/webpack-batteries-included-preprocessor";
import { defineConfig } from "cypress";

// The preprocessor types getFullWebpackOptions() as `any`; only the rules
// list is touched here.
interface WebpackOptions {
    module: { rules: object[] };
}

export default defineConfig({
    viewportWidth: 1280,
    viewportHeight: 768,

    video: true,
    videoCompression: true,

    e2e: {
        setupNodeEvents(
            on: Cypress.PluginEvents,
            config: Cypress.PluginConfigOptions,
        ) {
            runCoverageTask(on, config);

            // Extends Cypress's own default e2e bundler with an asset rule,
            // needed to parse the image imports in constants/logos.ts.
            // getFullWebpackOptions() builds a fresh options object each
            // call - unlike `.defaultOptions`, a shared singleton this
            // package's own TypeScript wiring also mutates.
            const webpackOptions =
                webpackPreprocessor.getFullWebpackOptions() as WebpackOptions;
            webpackOptions.module.rules.push({
                test: /\.(png|svg|jpe?g|webp|gif|avif)$/i,
                type: "asset/inline",
            });
            // typescript: true calls getResolvedTypescriptVersion, which
            // only exists in @cypress/webpack-preprocessor >=7.1.0 - see the
            // "overrides" pin in pnpm-workspace.yaml for why that's forced.
            on(
                "file:preprocessor",
                webpackPreprocessor({ webpackOptions, typescript: true }),
            );

            on("before:browser:launch", (browser, launchOptions) => {
                if (browser.name === "chrome" && browser.isHeadless) {
                    launchOptions.args.push(
                        `--window-size=${String(config.viewportWidth)},${String(config.viewportHeight)}`,
                    );
                    launchOptions.args.push("--force-device-scale-factor=1");
                }
                if (browser.name === "electron" && browser.isHeadless) {
                    launchOptions.preferences.width = config.viewportWidth;
                    launchOptions.preferences.height = config.viewportHeight;
                }
                if (browser.name === "firefox" && browser.isHeadless) {
                    launchOptions.args.push(
                        `--width=${String(config.viewportWidth)}`,
                    );
                    launchOptions.args.push(
                        `--height=${String(config.viewportHeight)}`,
                    );
                }
                return launchOptions;
            });
            return config;
        },
        baseUrl: "http://localhost:3001",
        testIsolation: true,
    },

    component: {
        specPattern: "cypress/component/**/*.cy.{ts,tsx}",
        // Cypress 14+ defaults justInTimeCompile to true: each spec is
        // compiled on demand as the runner navigates to it, instead of
        // bundling every spec upfront. In run mode this has a confirmed race:
        // the runner can navigate to a spec before the dev server's internal
        // spec list has been updated for it (verified via
        // DEBUG=cypress:webpack-dev-server:* - the dev server was still
        // serving the previous spec's file list after Cypress had already
        // announced "Running: <new spec>"), so the new spec's loader finds no
        // match, loads nothing, and the spec registers 0 tests while Cypress
        // still exits 0. Nx hit and documented this same failure and ships an
        // automated migration that disables JIT for exactly this reason:
        // https://nx.dev/docs/technologies/test-tools/cypress/migrations
        // Disabling it trades a slower upfront full-suite compile for
        // eliminating the race.
        justInTimeCompile: false,
        setupNodeEvents(
            on: Cypress.PluginEvents,
            config: Cypress.PluginConfigOptions,
        ) {
            runCoverageTask(on, config);

            // Cypress only fails a run on failing tests, not on a spec that
            // registered none - so any spec whose bundle fails to load or
            // errors before a single it() runs (a syntax error, an exception
            // during module evaluation, a dev-server timing issue, etc.)
            // still exits 0. Treat 0 tests in a spec as a hard failure so
            // that whole class of bug can never pass silently.
            on("after:spec", (spec, results) => {
                if (results.stats.tests === 0) {
                    throw new Error(
                        `Spec "${spec.relative}" registered 0 tests - its ` +
                            `bundle likely failed to load.`,
                    );
                }
            });

            return config;
        },
        devServer: {
            framework: "next",
            bundler: "webpack",
        },
    },
});
