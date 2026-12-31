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
"use client";

import * as Sentry from "@sentry/nextjs";
import type React from "react";
import { useEffect } from "react";

import { Button } from "@/shadcn/ui";

interface ErrorProps {
    error: Error;
    reset: () => void;
}

const ErrorPage = ({ error, reset }: ErrorProps): React.ReactElement => {
    useEffect(() => {
        Sentry.captureException(error);
    }, [error]);

    return (
        <div className="flex min-h-[70vh] items-center justify-center">
            <div role="alert" className="text-center">
                <p className="my-4">Something went wrong</p>
                <Button variant="ghost" className="uppercase" onClick={reset}>
                    Try Again
                </Button>
            </div>
        </div>
    );
};

export default ErrorPage;
