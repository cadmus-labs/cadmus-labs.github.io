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
import Image from "next-image-export-optimizer";
import type React from "react";

import type { ImageAsset } from "@/constants/images";
import { cn } from "@/shadcn/lib/cn";

interface PhotoProps {
    photo: ImageAsset;
    float: "left" | "right";
}

const Photo = ({ photo, float }: PhotoProps): React.ReactElement => (
    <div
        className={cn(
            "my-4 w-full md:w-[20vw]",
            float === "left" ? "float-left mr-4" : "float-right ml-4",
        )}
    >
        <Image
            {...photo}
            alt={photo.alt}
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 56.25rem) 20vw, 100vw"
            className="h-auto max-w-full"
        />
    </div>
);

export default Photo;
