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
import { afterEach, describe, expect, it, jest } from "@jest/globals";

const ORIGINAL_WEBSITE_URL = process.env.NEXT_PUBLIC_WEBSITE_URL;

const setWebsiteUrl = (websiteUrl?: string): void => {
    if (websiteUrl === undefined) {
        delete process.env.NEXT_PUBLIC_WEBSITE_URL;
    } else {
        process.env.NEXT_PUBLIC_WEBSITE_URL = websiteUrl;
    }
};

// metadata.ts reads process.env at module load, so each case needs a fresh
// module registry.
const loadMetadata = async (
    websiteUrl?: string,
): Promise<typeof import("@/constants/metadata")> => {
    jest.resetModules();
    setWebsiteUrl(websiteUrl);
    return import("@/constants/metadata");
};

afterEach(() => {
    setWebsiteUrl(ORIGINAL_WEBSITE_URL);
});

describe("WEBSITE_PUBLIC_URL", () => {
    it.each(["https://example.com", "https://example.com/"])(
        "has no trailing slash when configured as %s",
        async (websiteUrl) => {
            const { WEBSITE_PUBLIC_URL } = await loadMetadata(websiteUrl);

            expect(WEBSITE_PUBLIC_URL).toBe("https://example.com");
        },
    );

    it("falls back to the public domain", async () => {
        const { WEBSITE_PUBLIC_URL } = await loadMetadata();

        expect(WEBSITE_PUBLIC_URL).toBe("https://cadmus-labs.github.io");
    });
});
