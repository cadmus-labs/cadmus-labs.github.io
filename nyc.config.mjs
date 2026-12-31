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
 * © 2025 Cadmus Labs. All rights reserved.
 */
import baseConfig from "@istanbuljs/nyc-config-typescript";

const config = {
    ...baseConfig,
    // nyc silently skips files that it cannot parse, and the base config does not
    // enable JSX.
    "parserPlugins": [...baseConfig.parserPlugins, "jsx"],
    "check-coverage": true,
    "all": true,
    "include": ["{components,app,constants}/**/!(*.test.*).[tj]s?(x)"],
    "exclude": [
        "**/*.test.ts",
        // Instrumentation wraps function calls and exports, but Next.js needs font
        // loaders called directly at module scope, and route segment config (like
        // `dynamic`) to be statically analyzable.
        "components/theme/fonts.ts",
        "app/{manifest,robots,sitemap}.ts",
    ],
    "reporter": ["clover", "json", "html", "text-summary"],
    "report-dir": "coverage",
};

export default config;
