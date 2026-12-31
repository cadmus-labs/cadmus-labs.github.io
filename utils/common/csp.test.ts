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
import { afterEach, beforeEach, describe, expect, it } from "@jest/globals";

import { createCspValues } from "@/utils/common/csp";

const ORIGINAL_ENV = process.env;

describe("createCspValues", () => {
    beforeEach(() => {
        process.env = { ...ORIGINAL_ENV, NODE_ENV: "production" };
        delete process.env.BUILD_TYPE;
    });

    afterEach(() => {
        process.env = ORIGINAL_ENV;
    });

    it("serves exactly the locked-down production policy", () => {
        expect(createCspValues()).toEqual([
            "default-src 'none'",
            "manifest-src 'self'",
            "img-src 'self' data: https://cadmus-labs.imgix.net https://www.google.lk https://www.googletagmanager.com",
            "style-src 'unsafe-inline'",
            "style-src-elem 'self' 'unsafe-inline'",
            "font-src 'self'",
            "script-src 'self' https://www.googletagmanager.com http://www.googletagmanager.com 'unsafe-inline'",
            "connect-src 'self' https://www.google-analytics.com",
        ]);
    });

    it("only loosens the script policy in a test build", () => {
        // GIVEN
        const productionValues = createCspValues();

        // WHEN
        process.env.BUILD_TYPE = "test";
        const testValues = createCspValues();

        // THEN
        expect(
            testValues.filter((value) => !productionValues.includes(value)),
        ).toEqual([expect.stringMatching(/^script-src .*'unsafe-eval'$/)]);
    });
});
