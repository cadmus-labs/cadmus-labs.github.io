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
import NextLink from "next/link";
import type React from "react";

import { cn } from "@/shadcn/lib/cn";

const Link = ({
    target,
    className,
    children,
    ...props
}: React.ComponentProps<typeof NextLink>): React.ReactElement => (
    <NextLink
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
        className={cn(
            "text-link focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            className,
        )}
        {...props}
    >
        {children}
        {target === "_blank" && (
            <span className="sr-only"> (opens in a new tab)</span>
        )}
    </NextLink>
);

export default Link;
