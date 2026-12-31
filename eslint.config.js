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
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";
import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";

const eslintConfig = defineConfig([
    ...nextCoreWebVitals,
    ...nextTs,
    {
        files: ["**/*.ts", "**/*.tsx"],
        // shadcn/ui and shadcn/lib are CLI output that must not be hand-edited.
        ignores: ["shadcn/ui/**", "shadcn/lib/**"],
        extends: [tseslint.configs.strictTypeChecked],
        languageOptions: {
            parserOptions: {
                projectService: true,
                tsconfigRootDir: import.meta.dirname,
            },
        },
        rules: {
            "@typescript-eslint/explicit-function-return-type": "error",
        },
    },
    prettier,
    globalIgnores([
        "next-env.d.ts",
        "public/**",
        "node_modules/**",
        ".next/**",
        "out/**",
        "build/**",
        "coverage/**",
    ]),
]);

export default eslintConfig;
