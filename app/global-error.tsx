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
"use client";

import * as Sentry from "@sentry/nextjs";
import NextError from "next/error";
import type React from "react";
import { useEffect } from "react";

interface GlobalErrorProps {
    error: Error;
}

const GlobalError = ({ error }: GlobalErrorProps): React.ReactElement => {
    useEffect(() => {
        Sentry.captureException(error);
    }, [error]);

    return (
        <html lang="en">
            <body>
                <NextError statusCode={500} />
            </body>
        </html>
    );
};

export default GlobalError;
