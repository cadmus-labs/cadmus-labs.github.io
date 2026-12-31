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

import { Spinner } from "@/shadcn/ui";

const Loading = (): React.ReactElement => (
    <div className="flex h-screen justify-center pt-[25%]">
        <Spinner
            data-testid="route-segment-loading-spinner"
            className="size-10 text-primary"
        />
    </div>
);

export default Loading;
