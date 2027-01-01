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
import type React from "react";

import { cn } from "@/shadcn/lib/cn";

const ContentContainer = ({
    className,
    ...props
}: React.ComponentProps<"div">): React.ReactElement => (
    <div
        className={cn("mx-auto max-w-300 px-4 sm:px-6", className)}
        {...props}
    />
);

export default ContentContainer;
