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
const PATHS = [
    "/",
    "/solutions",
    "/solutions/website-oracle",
    "/solutions/website-oracle/terms-of-use",
];

let LIVE_SITE_ASSERTIONS = {};
if (process.env["VALIDATING_LIVE_SITE"] === "true") {
    LIVE_SITE_ASSERTIONS = {
        ...LIVE_SITE_ASSERTIONS,
        ...{
            "unsized-images": ["warn"],
            "uses-responsive-images": ["warn"],
            "errors-in-console": ["warn"],
        },
    };
}

module.exports = {
    ci: {
        collect: {
            url: PATHS.map((path) => "https://cadmus-labs.github.io" + path),
            isSinglePageApplication: true,
            numberOfRuns: 5,
            settings: {
                chromeFlags: "--ignore-certificate-errors",
            },
        },
        upload: {
            target: "filesystem",
            outputDir: "./lhci-out",
        },
        assert: {
            preset: "lighthouse:recommended",
            assertions: {
                "errors-in-console": ["warn"],
                "inspector-issues": ["warn"],
                "canonical": ["warn"],
                "csp-xss": ["warn"],
                "non-composited-animations": ["warn"],
                "offscreen-images": ["warn"],
                "unused-javascript": ["warn"],

                // Next.js bundles a shared component into each route chunk that
                // uses it. Pinned so that another duplicate fails the audit.
                "duplicated-javascript-insight": ["error", { maxLength: 1 }],

                // Next.js always ships its own polyfills in one of its chunks.
                // Pinned so that other legacy code fails the audit.
                "legacy-javascript-insight": ["error", { maxLength: 1 }],

                // A static export always loads its styles and scripts as
                // separate files, which this audit reports as a chain.
                "network-dependency-tree-insight": ["warn"],

                ...LIVE_SITE_ASSERTIONS,
            },
        },
    },
};
