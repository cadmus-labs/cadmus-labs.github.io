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
 * © 2026 Cadmus Labs. All rights reserved.
 */
const config = {
    extends: ["stylelint-config-standard", "stylelint-config-tailwindcss"],
    rules: {
        // Tailwind's @apply collides with the unrelated, dashed-ident-only @apply
        // grammar csstree gained from @csstools/css-syntax-patches-for-csstree.
        "at-rule-prelude-no-invalid": [true, { ignoreAtRules: ["apply"] }],
    },
};
export default config;
