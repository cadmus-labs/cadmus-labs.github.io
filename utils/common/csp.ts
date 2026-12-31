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
export const createCspValues = (): string[] => {
    const sentryDsn = process.env.NEXT_PUBLIC_SENTRY_DSN;
    const cspValues = {
        "default-src": ["'none'"],
        "manifest-src": ["'self'"],
        "img-src": [
            "'self'",
            "data:",
            "https://www.google.lk",
            "https://www.googletagmanager.com",
            "https://*.google-analytics.com",
        ],
        "style-src": ["'unsafe-inline'"],
        "style-src-elem": ["'self'", "'unsafe-inline'"],
        "font-src": ["'self'"],
        "script-src": [
            "'self'",
            "https://www.googletagmanager.com",
            "http://www.googletagmanager.com",
            "'unsafe-inline'",
        ],
        "connect-src": [
            "'self'",
            "https://*.google-analytics.com",
            "https://*.analytics.google.com",
            "https://*.googletagmanager.com",
            ...(sentryDsn ? [`https://${new URL(sentryDsn).host}`] : []),
        ],
    };

    if (
        process.env.NODE_ENV === "development" ||
        process.env.BUILD_TYPE === "test"
    ) {
        cspValues["script-src"].push("'unsafe-eval'");
    }

    return Object.entries(cspValues).map(
        ([key, values]) => `${key} ${values.join(" ")}`,
    );
};
